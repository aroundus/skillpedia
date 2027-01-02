// 저장소 단위로 캐시를 무효화할 수 있도록 태그를 만듭니다.
export const getRepositoryCacheTag = (owner: string, repo: string): string => {
  return `repository:${owner}/${repo}`;
};
