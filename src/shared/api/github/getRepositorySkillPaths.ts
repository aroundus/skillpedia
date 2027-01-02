import { cacheLife, cacheTag } from 'next/cache';

import { getErrorStatus } from './getErrorStatus';
import { getRepositoryCacheTag } from './getRepositoryCacheTag';
import { getRepositoryOctokit } from './getRepositoryOctokit';

// SKILL.md 파일 여부를 판별합니다. 파일명 앞이 문자열 시작 또는 /인 경우입니다.
const checkIsSkillFile = (path: string) => {
  return /(^|\/)SKILL\.md$/.test(path);
};

/**
 * 저장소의 SKILL.md 경로 목록 조회
 *
 * @description
 * 재귀 트리 응답은 저장소에 따라 수 MB에 달하므로, 필요한 SKILL.md 경로만 추려 캐시합니다.
 * 저장소 메타데이터와 사이드바 트리가 같은 결과를 공유해 트리 조회를 한 번으로 줄입니다.
 */
export const getRepositorySkillPaths = async (owner: string, repo: string): Promise<string[]> => {
  'use cache: remote';
  cacheLife('days');
  cacheTag(getRepositoryCacheTag(owner, repo));

  const octokit = await getRepositoryOctokit(owner, repo);

  try {
    const { data } = await octokit.rest.git.getTree({
      owner,
      recursive: '1',
      repo,
      tree_sha: 'HEAD',
    });

    return data.tree
      // node.type (blob: 파일, commit: 서브모듈 참조, tree: 폴더)
      .filter((node) => {
        return node.type === 'blob' && checkIsSkillFile(node.path ?? '');
      })
      .map((node) => {
        return node.path!;
      });
  } catch (error) {
    // 오류는 캐시에 저장하지 않으므로, 없는 저장소를 진입마다 조회하지 않도록 값을 반환합니다.
    if (getErrorStatus(error) === 404) {
      return [];
    }

    throw error;
  }
};
