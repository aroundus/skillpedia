import type { RepositoryTreeNode } from '@/shared/api';
import { normalizeTitle } from '@/shared/lib';

export interface TreeNavRow {
  depth: number;
  href: string;
  isExpanded: boolean;
  label: string;
  type: 'document' | 'folder' | 'group';
}

interface CreateTreeNavRowsParams {
  basePath: string;
  openHrefs: Set<string>;
  treeNodes: RepositoryTreeNode[];
}

/**
 * 하위 폴더가 하나만 이어지는 구간을 한 항목으로 합치는 함수
 *
 * @description
 * 자식이 하나뿐이고 그 자식도 폴더인 동안 따라 내려가며, 합친 경로를 라벨로 만들고 문서 항목을 담은 끝 폴더를 반환합니다.
 * 의미 없는 중첩을 줄여 목록 깊이를 얕게 유지합니다.
 *
 * @example
 * // plugins > client > skills 아래에 문서가 있는 구조
 * collapseSingleChildFolders(pluginsNode);
 * // { folder: skillsNode, label: 'plugins/client/skills' }
 */
const collapseSingleChildFolders = (node: RepositoryTreeNode): { folder: RepositoryTreeNode; label: string } => {
  const names = [node.name];
  let folder = node;

  while (folder.children && folder.children.length === 1 && (folder.children[0].children?.length ?? 0) > 0) {
    folder = folder.children[0];
    names.push(folder.name);
  }

  return { folder, label: names.join('/') };
};

/**
 * 트리를 화면에 노출하는 순서의 행 목록으로 변환하는 함수
 *
 * @description
 * 루트 폴더는 항상 펼친 group 행으로, 중간 폴더는 folder 행으로, 리프 노드는 document 행으로 만듭니다.
 * 접힌 폴더의 하위 행은 포함하지 않습니다.
 */
export const createTreeNavRows = ({ basePath, openHrefs, treeNodes }: CreateTreeNavRowsParams): TreeNavRow[] => {
  const rows: TreeNavRow[] = [];

  const appendRow = (node: RepositoryTreeNode, parentPath: string, depth: number, isRoot: boolean) => {
    const hasChildren = (node.children?.length ?? 0) > 0;

    if (hasChildren) {
      const { folder, label } = collapseSingleChildFolders(node);
      const href = `${parentPath}/${label}`;
      const isExpanded = isRoot || openHrefs.has(href);

      rows.push({ depth, href, isExpanded, label, type: isRoot ? 'group' : 'folder' });

      if (isExpanded) {
        folder.children?.forEach((child) => {
          appendRow(child, href, isRoot ? depth : depth + 1, false);
        });
      }

      return;
    }

    rows.push({
      depth,
      href: `${parentPath}/${node.name}`,
      isExpanded: false,
      label: normalizeTitle(undefined, node.name),
      type: 'document',
    });
  };

  treeNodes.forEach((treeNode) => {
    appendRow(treeNode, basePath, 0, true);
  });

  return rows;
};
