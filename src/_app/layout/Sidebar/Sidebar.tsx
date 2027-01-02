'use client';

import { Heading } from '@primer/react-brand';
import { useTranslations } from 'next-intl';

import { repositoryTracker } from '@/features/event-tracker';

import { TreeNavList, useRepositoryTreeNodes } from '../TreeNavList';

import { SidebarSkeleton } from './SidebarSkeleton';

import styles from './Sidebar.module.scss';

interface SidebarProps {
  owner: string;
  repo: string;
}

const NAV_LANDMARK_LABEL_ID = 'sidebar-nav-label';

export const Sidebar = ({ owner, repo }: SidebarProps) => {
  const t = useTranslations('Layout.Sidebar');
  const treeNodes = useRepositoryTreeNodes(owner, repo);

  if (treeNodes === null) {
    return <SidebarSkeleton />;
  }

  return (
    <aside
      aria-label={t('ariaLabel', { owner, repo })}
      className={styles.container}
    >
      <div className={styles.inner}>
        <Heading
          as="h2"
          className={styles.title}
          id={NAV_LANDMARK_LABEL_ID}
          size="subhead-large"
        >
          {owner}/{repo}
        </Heading>

        <TreeNavList
          ariaLabelledBy={NAV_LANDMARK_LABEL_ID}
          owner={owner}
          repo={repo}
          treeNodes={treeNodes}
          onNavigate={(href) => {
            repositoryTracker.trackingSidebarDocumentLinkClick(`${owner}/${repo}`, href);
          }}
        />
      </div>
    </aside>
  );
};
