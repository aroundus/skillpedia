'use client';

import { useEffect, useState } from 'react';

import type { RepositoryTreeNode } from '@/shared/api';

const treeNodesPromiseMap = new Map<string, Promise<RepositoryTreeNode[]>>();

const fetchRepositoryTreeNodes = async (repositoryPath: string): Promise<RepositoryTreeNode[]> => {
  const response = await fetch(`/api/repository-tree/${repositoryPath}`);

  if (response.ok) {
    return (await response.json()) as RepositoryTreeNode[];
  }

  throw new Error(`저장소 트리 응답 상태가 올바르지 않습니다: ${response.status}`);
};

const loadRepositoryTreeNodes = (repositoryPath: string): Promise<RepositoryTreeNode[]> => {
  const cachedTreeNodesPromise = treeNodesPromiseMap.get(repositoryPath);

  if (cachedTreeNodesPromise) {
    return cachedTreeNodesPromise;
  }

  const treeNodesPromise = fetchRepositoryTreeNodes(repositoryPath).catch((error: unknown) => {
    // 실패한 결과가 남아 다음 진입의 재시도를 막지 않도록 제거합니다.
    treeNodesPromiseMap.delete(repositoryPath);
    console.error(`저장소 트리 조회 중 오류가 발생했습니다: ${repositoryPath}`, error);

    return [];
  });

  treeNodesPromiseMap.set(repositoryPath, treeNodesPromise);

  return treeNodesPromise;
};

/**
 * 저장소 트리 조회
 *
 * @description
 * Sidebar와 SidePanel이 저장소 단위로 요청 하나를 공유합니다.
 * 조회를 마치기 전에는 null을, 조회에 실패한 경우 빈 배열을 반환합니다.
 */
export const useRepositoryTreeNodes = (owner: string, repo: string): RepositoryTreeNode[] | null => {
  const [treeNodes, setTreeNodes] = useState<RepositoryTreeNode[] | null>(null);

  useEffect(() => {
    let isActive = true;

    void loadRepositoryTreeNodes(`${owner}/${repo}`).then((loadedTreeNodes) => {
      if (isActive) {
        setTreeNodes(loadedTreeNodes);
      }
    });

    return () => {
      isActive = false;
    };
  }, [owner, repo]);

  return treeNodes;
};
