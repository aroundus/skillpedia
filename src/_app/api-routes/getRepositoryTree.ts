import { getRepositoryTreeNodes } from '@/shared/api';

const CACHE_SECONDS = 24 * 60 * 60;
const CACHE_CONTROL = `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=${CACHE_SECONDS}`;

interface RouteContext {
  params: Promise<{ owner: string; repo: string }>;
}

export const getRepositoryTree = async (request: Request, { params }: RouteContext) => {
  const { owner, repo } = await params;
  const treeNodes = await getRepositoryTreeNodes({ owner, repo });

  // 조회에 실패한 경우에도 빈 배열을 반환하므로, 빈 목록은 CDN에 저장하지 않습니다.
  return Response.json(treeNodes, {
    headers: { 'Cache-Control': treeNodes.length > 0 ? CACHE_CONTROL : 'no-store' },
  });
};
