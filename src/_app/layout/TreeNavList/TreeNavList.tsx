'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { ChevronDownIcon, ChevronUpIcon } from '@primer/octicons-react';
import { ActionList, NavList } from '@primer/react';
import { Text } from '@primer/react-brand';
import { useVirtualizer } from '@tanstack/react-virtual';
import classNames from 'classnames';

import type { RepositoryTreeNode } from '@/shared/api';
import { Link, usePathname } from '@/shared/i18n';
import { findScrollContainer } from '@/shared/lib';

import { createTreeNavRows } from './createTreeNavRows';
import type { TreeNavRow } from './createTreeNavRows';

import styles from './TreeNavList.module.scss';

interface TreeNavListProps {
  owner: string;
  repo: string;
  treeNodes: RepositoryTreeNode[];
  ariaLabel?: string;
  ariaLabelledBy?: string;
  onNavigate?: (href: string) => void;
}

interface ScrollArea {
  element: HTMLElement;
  /** 스크롤 영역의 시작 지점부터 목록까지의 거리(px) */
  margin: number;
}

/** 측정하기 전에 사용하는 한 줄 항목의 높이(px) */
const ESTIMATED_ROW_HEIGHT = 36;

/** 빠르게 스크롤할 때 빈 영역을 노출하지 않도록 화면 밖에 미리 렌더링하는 행 개수 */
const OVERSCAN_COUNT = 10;

const addAncestorHrefs = (hrefs: Set<string>, pathname: string): Set<string> => {
  const nextHrefs = new Set(hrefs);

  pathname.split('/').forEach((_, index, segments) => {
    nextHrefs.add(segments.slice(0, index + 1).join('/'));
  });

  return nextHrefs;
};

/**
 * 저장소 문서 목록
 *
 * @description
 * 트리를 행 목록으로 바꾼 뒤, 스크롤 영역에 보이는 행만 렌더링합니다.
 * 렌더링하지 않는 행의 높이는 안쪽 여백으로 채웁니다.
 */
export const TreeNavList = ({ owner, repo, treeNodes, ariaLabel, ariaLabelledBy, onNavigate }: TreeNavListProps) => {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [scrollArea, setScrollArea] = useState<ScrollArea | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [openHrefs, setOpenHrefs] = useState<Set<string>>(() => {
    return addAncestorHrefs(new Set(), pathname);
  });

  // 이동한 문서의 행을 만들 수 있도록 상위 폴더를 펼칩니다.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpenHrefs(addAncestorHrefs(openHrefs, pathname));
  }

  const rows = useMemo(() => {
    return createTreeNavRows({ basePath: `/${owner}/${repo}`, openHrefs, treeNodes });
  }, [openHrefs, owner, repo, treeNodes]);

  const virtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => {
      return ESTIMATED_ROW_HEIGHT;
    },
    getItemKey: (index) => {
      return rows[index].href;
    },
    getScrollElement: () => {
      return scrollArea?.element ?? null;
    },
    overscan: OVERSCAN_COUNT,
    scrollMargin: scrollArea?.margin ?? 0,
  });

  const isScrollAreaReady = scrollArea !== null;
  const virtualRows = virtualizer.getVirtualItems();
  const startOffset = virtualRows.length > 0 ? virtualRows[0].start - virtualizer.options.scrollMargin : 0;
  const endOffset =
    virtualRows.length > 0 ? virtualRows[virtualRows.length - 1].end - virtualizer.options.scrollMargin : 0;

  // NavList는 li에 ref를 전달하지 않으므로, 안쪽 요소에서 li를 찾아 높이를 측정합니다.
  const measureRow = (element: HTMLElement | null, index: number) => {
    const rowElement = element?.closest('li');

    if (rowElement) {
      rowElement.dataset.index = String(index);
      virtualizer.measureElement(rowElement);
    }
  };

  const handleFolderToggle = (folderHref: string) => {
    setOpenHrefs((prevOpenHrefs) => {
      const nextOpenHrefs = new Set(prevOpenHrefs);

      if (nextOpenHrefs.has(folderHref)) {
        nextOpenHrefs.delete(folderHref);
      } else {
        nextOpenHrefs.add(folderHref);
      }

      return nextOpenHrefs;
    });
  };

  useEffect(() => {
    const nav = navRef.current;
    const element = nav && findScrollContainer(nav);

    if (element) {
      const margin = nav.getBoundingClientRect().top - element.getBoundingClientRect().top + element.scrollTop;

      setScrollArea((prevScrollArea) => {
        const isSame = prevScrollArea?.element === element && prevScrollArea.margin === margin;

        return isSame ? prevScrollArea : { element, margin };
      });
    }
    // 폴더를 펼치면 내용이 넘치는 요소가 달라질 수 있어 다시 찾습니다.
  }, [rows]);

  useEffect(() => {
    const activeIndex = rows.findIndex((row) => {
      return row.type === 'document' && row.href === pathname;
    });

    if (!isScrollAreaReady || activeIndex === -1) {
      return;
    }

    const { range } = virtualizer;
    const isVisible = range !== null && range.startIndex < activeIndex && activeIndex < range.endIndex;

    if (isVisible) {
      return;
    }

    virtualizer.scrollToIndex(activeIndex, { align: 'center' });
    // 폴더를 펼치거나 접을 때는 스크롤하지 않도록 rows를 의존성에서 제외합니다.
  }, [isScrollAreaReady, pathname]);

  const renderRow = (row: TreeNavRow, index: number) => {
    const rowRef = (element: HTMLElement | null) => {
      measureRow(element, index);
    };
    const style = { '--subitem-depth': row.depth } as React.CSSProperties;

    if (row.type === 'group') {
      return (
        <ActionList.Group
          className={classNames(styles.group, { [styles.hasDivider]: index > 0 })}
          key={row.href}
        >
          <ActionList.GroupHeading as="h3">
            <span ref={rowRef}>{row.label}</span>
          </ActionList.GroupHeading>
        </ActionList.Group>
      );
    }

    if (row.type === 'folder') {
      return (
        <NavList.Item
          aria-expanded={row.isExpanded}
          as="button"
          key={row.href}
          ref={rowRef}
          style={style}
          type="button"
          onClick={() => {
            handleFolderToggle(row.href);
          }}
        >
          <Text variant="muted">{row.label}</Text>

          <NavList.TrailingVisual>{row.isExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}</NavList.TrailingVisual>
        </NavList.Item>
      );
    }

    return (
      <NavList.Item
        aria-current={pathname === row.href ? 'page' : undefined}
        as={Link}
        href={row.href}
        key={row.href}
        prefetch={false}
        ref={rowRef}
        style={style}
        onClick={() => {
          onNavigate?.(row.href);
        }}
      >
        <Text>{row.label}</Text>
      </NavList.Item>
    );
  };

  return (
    <NavList
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={styles.container}
      ref={navRef}
      style={{ paddingBottom: virtualizer.getTotalSize() - endOffset, paddingTop: startOffset }}
    >
      {virtualRows.map(({ index }) => {
        return renderRow(rows[index], index);
      })}
    </NavList>
  );
};
