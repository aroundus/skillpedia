import { cacheLife, cacheTag } from 'next/cache';

import { getErrorStatus } from './getErrorStatus';
import { getRepositoryCacheTag } from './getRepositoryCacheTag';
import { getRepositoryOctokit } from './getRepositoryOctokit';

/**
 * 저장소 비공개 여부 조회
 *
 * @description
 * 공개 저장소 이미지는 GitHub에서 직접 불러오고, 비공개 저장소 이미지만 중계 라우트를 거치도록 판별합니다.
 */
export const checkIsPrivateRepository = async (owner: string, repo: string): Promise<boolean> => {
  'use cache: remote';
  cacheLife('days');
  cacheTag(getRepositoryCacheTag(owner, repo));

  const octokit = await getRepositoryOctokit(owner, repo);

  try {
    const { data } = await octokit.rest.repos.get({ owner, repo });

    return data.private;
  } catch (error) {
    // 오류는 캐시에 저장하지 않으므로, 없는 저장소를 진입마다 조회하지 않도록 값을 반환합니다.
    if (getErrorStatus(error) === 404) {
      return true;
    }

    throw error;
  }
};
