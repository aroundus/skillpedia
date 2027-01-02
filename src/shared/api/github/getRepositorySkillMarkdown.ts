import { cacheLife, cacheTag } from 'next/cache';

import { getRepositoryCacheTag } from './getRepositoryCacheTag';
import { getRepositoryOctokit } from './getRepositoryOctokit';

export interface GetRepositorySkillMarkdownRequest {
  owner: string;
  path: string;
  repo: string;
}

export interface GetRepositorySkillMarkdownResponse {
  content: string;
  path: string;
}

// SKILL.md는 경로 단위로만 달라지므로 캐시해 진입마다 조회가 반복되지 않도록 합니다.
export const getRepositorySkillMarkdown = async ({
  owner,
  path,
  repo,
}: GetRepositorySkillMarkdownRequest): Promise<GetRepositorySkillMarkdownResponse | null> => {
  'use cache: remote';
  cacheLife('days');
  cacheTag(getRepositoryCacheTag(owner, repo));

  const filePath = path ? `${path}/SKILL.md` : 'SKILL.md';
  const octokit = await getRepositoryOctokit(owner, repo);

  try {
    const { data } = await octokit.rest.repos.getContent({ owner, path: filePath, repo });

    if ('content' in data && typeof data.content === 'string') {
      return {
        // GitHub API가 base64로 반환하므로 UTF-8로 디코딩합니다.
        content: Buffer.from(data.content, 'base64').toString('utf8'),
        path: filePath,
      };
    }

    return null;
  } catch {
    return null;
  }
};
