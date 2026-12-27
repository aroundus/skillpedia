import { Fab } from '../Fab';
import { Layout } from '../Layout';

import styles from './HomeLayout.module.scss';

interface HomeLayoutProps {
  children: React.ReactNode;
}

export const HomeLayout = ({ children }: HomeLayoutProps) => {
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
