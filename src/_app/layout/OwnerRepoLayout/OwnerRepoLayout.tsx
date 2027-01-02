import { Suspense } from 'react';

import { setRequestLocale } from 'next-intl/server';

import { getProgressStepProps, ProgressStep } from '@/_pages/owner-repo-slug';
import { getRepositoryTreeNodes } from '@/shared/api';

import { Fab } from '../Fab';
import { Layout } from '../Layout';
import { Sidebar } from '../Sidebar';

import styles from './OwnerRepoLayout.module.scss';

interface OwnerRepoLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string; owner: string; repo: string }>;
}

export const OwnerRepoLayout = async ({ children, params }: OwnerRepoLayoutProps) => {
  const { locale, owner, repo } = await params;
  setRequestLocale(locale);

  const treeNodesPromise = getRepositoryTreeNodes({ owner, repo });

  return (
    <Layout
        owner={owner}
        repo={repo}
      >
        <Layout.Header
          owner={owner}
          repo={repo}
        />
        <Layout.Content>
          <div className={styles.container}>
            <div className={styles.content}>
              <Sidebar
                owner={owner}
                repo={repo}
              />

              <Suspense fallback={null}>
                <ProgressStep
                  {...getProgressStepProps({ owner, path: '', promise: treeNodesPromise, repo, step: 'tree' })}
                />
              </Suspense>

              {children}
            </div>

            <Layout.Footer />
          </div>
        </Layout.Content>
        <Fab.Container>
          <Fab.ScrollToTopButton />
        </Fab.Container>
    </Layout>
  );
};
