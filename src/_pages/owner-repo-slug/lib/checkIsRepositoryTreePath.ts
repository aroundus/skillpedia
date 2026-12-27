import type { RepositoryTreeNode } from '@/shared/api';

/**
 * 저장소 트리 경로 여부 판별
 *
 * @description
 * 슬러그 세그먼트를 차례로 따라가며 트리에 같은 이름의 노드가 있는지 확인합니다.
 * 중간 폴더도 트리 노드이므로 SKILL.md가 없는 상위 폴더 경로도 참으로 판별합니다.
 *
 * @example
 * checkIsRepositoryTreePath(treeNodes, ['plugins', 'client']); // true
 * checkIsRepositoryTreePath(treeNodes, ['unknown']); // false
 */
export const checkIsRepositoryTreePath = (treeNodes: RepositoryTreeNode[], slug: string[]): boolean => {
  let currentTreeNodes: RepositoryTreeNode[] | undefined = treeNodes;

  for (const segment of slug) {
    const treeNode: RepositoryTreeNode | undefined = currentTreeNodes?.find((node) => {
      return node.name === segment;
    });

    if (!treeNode) {
      return false;
    }

    currentTreeNodes = treeNode.children;
  }

  return true;
};
