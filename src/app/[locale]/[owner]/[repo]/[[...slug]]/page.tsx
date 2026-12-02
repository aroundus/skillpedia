import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { load } from 'js-yaml';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { getRepositoryReadmeMarkdown, getRepositorySkillMarkdown } from '@/features/repository-markdown/api';
import { getRepositoryTreeNodes } from '@/features/repository-tree/api';
import { checkIsRepositoryTreePath } from '@/features/repository-tree/lib';
import { normalizeTitle } from '@/shared/lib';
import { OwnerRepoSlugPage } from '@/views/[owner]/[repo]/[[...slug]]/OwnerRepoSlugPage';
import { parseMarkdown } from '@/views/[owner]/[repo]/[[...slug]]/_lib';

interface PageProps {
  params: Promise<{ locale: string; owner: string; repo: string; slug?: string[] }>;
}

// 렌더링 결과를 하루마다 재검증해 마크다운 파싱까지 재사용합니다.
// 라우트 세그먼트 설정은 계산식을 허용하지 않으므로 24 * 60 * 60의 결과를 숫자로 작성합니다.
export const revalidate = 86400;

const getRepositories = (): string[] => {
  const filePath = join(process.cwd(), 'repositories.yaml');
  const content = process.env.REPOSITORIES ?? (existsSync(filePath) ? readFileSync(filePath, 'utf8') : '');

  if (content === '') {
    return [];
  }

  return (load(content) || []) as string[];
};

// 트리에 없는 경로가 ISR 캐시와 GitHub 데이터 캐시에 쌓이지 않도록 본문 조회 전에 판별합니다.
// 트리 조회에 실패하면 빈 배열을 반환하므로, 이 경우 모든 경로가 404가 되지 않도록 판별하지 않습니다.
const checkIsUnknownSlug = async (owner: string, repo: string, slug: string[]): Promise<boolean> => {
  if (slug.length === 0) {
    return false;
  }

  const treeNodes = await getRepositoryTreeNodes({ owner, repo });

  return treeNodes.length > 0 && !checkIsRepositoryTreePath(treeNodes, slug);
};

export function generateStaticParams() {
  return getRepositories().map((repositoryPath) => {
    const [owner, repo] = repositoryPath.split('/');

    return { owner, repo, slug: [] };
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, owner, repo, slug = [] } = await params;

  if (await checkIsUnknownSlug(owner, repo, slug)) {
    notFound();
  }

  const path = slug.join('/');
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  const [readmeResult, skillResult] = await Promise.allSettled([
    getRepositoryReadmeMarkdown({ owner, path, repo }),
    getRepositorySkillMarkdown({ owner, path, repo }),
  ]);

  const readme = readmeResult.status === 'fulfilled' ? readmeResult.value : null;
  const skill = skillResult.status === 'fulfilled' ? skillResult.value : null;
  const readmeMarkdown = readme ? parseMarkdown(readme.content) : null;
  const skillMarkdown = skill ? parseMarkdown(skill.content) : null;

  const folderName = path ? path.split('/').at(-1)! : repo;
  const title = normalizeTitle(readmeMarkdown?.frontmatter.title, skillMarkdown?.frontmatter.name ?? folderName);
  const description =
    readmeMarkdown?.frontmatter.description ?? skillMarkdown?.frontmatter.description ?? t('description');
  const metadataTitle = `${title} | ${t('title')}`;

  return {
    description,
    icons: {
      icon: [
        { media: '(prefers-color-scheme: light)', type: 'image/svg+xml', url: '/favicon-dark.svg' },
        { media: '(prefers-color-scheme: dark)', type: 'image/svg+xml', url: '/favicon-light.svg' },
      ],
    },
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
    openGraph: {
      description,
      images: [{ alt: title, height: 1280, url: '/images/hero-light.jpg', width: 2560 }],
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      siteName: t('title'),
      title: metadataTitle,
      type: 'article',
      url: `/${locale}/${owner}/${repo}${path ? `/${path}` : ''}`,
    },
    title: metadataTitle,
    twitter: {
      card: 'summary_large_image',
      description,
      images: ['/images/hero-light.jpg'],
      title: metadataTitle,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { locale, owner, repo, slug = [] } = await params;

  if (await checkIsUnknownSlug(owner, repo, slug)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <OwnerRepoSlugPage
      owner={owner}
      repo={repo}
      slug={slug}
    />
  );
}
