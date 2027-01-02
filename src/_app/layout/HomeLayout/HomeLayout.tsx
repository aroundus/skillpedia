import { setRequestLocale } from 'next-intl/server';

import { Fab } from '../Fab';
import { Layout } from '../Layout';

import styles from './HomeLayout.module.scss';

interface HomeLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const HomeLayout = async ({ children, params }: HomeLayoutProps) => {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Layout.Header />
      <div className={styles.container}>
        {children}
        <Layout.Footer />
      </div>
      <Fab.Container>
        <Fab.ScrollToTopButton />
      </Fab.Container>
    </>
  );
};
