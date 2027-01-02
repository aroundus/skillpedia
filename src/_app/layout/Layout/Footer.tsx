import { cacheLife } from 'next/cache';

import { getTranslations } from 'next-intl/server';

import { SymbolMark } from './SymbolMark';

import styles from './Footer.module.scss';

const getCurrentYear = async () => {
  'use cache';
  cacheLife('days');

  return new Date().getFullYear();
};

export const Footer = async () => {
  const t = await getTranslations('Layout.Footer');
  const currentYear = await getCurrentYear();

  return (
    <footer className={styles.container}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <a
            className={styles.logo}
            href="https://github.com/aroundus/skillpedia"
            rel="noreferrer"
            target="_blank"
          >
            <SymbolMark size={32} />
            <span className={styles.title}>Skillpedia</span>
          </a>

          <p className={styles.footnote}>
            {t.rich('footnote', {
              code: (chunks) => {
                return <code>{chunks}</code>;
              },
              strong: (chunks) => {
                return <strong>{chunks}</strong>;
              },
            })}
          </p>
        </div>

        <div className={styles.bottom}>
          <small className={styles.copyright}>{t('copyright', { year: currentYear })}</small>
        </div>
      </div>
    </footer>
  );
};
