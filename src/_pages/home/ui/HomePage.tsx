import type { RepositoryMetadata } from '@/shared/api';

import { FaqSection } from './FaqSection';
import { HeroSection } from './HeroSection';
import { PrivateRepositorySection } from './PrivateRepositorySection';
import { RepositorySection } from './RepositorySection';

interface HomePageProps {
  repositoryMetadataList: RepositoryMetadata[];
}

export const HomePage = ({ repositoryMetadataList }: HomePageProps) => {
  const topRepositoryMetadata = repositoryMetadataList.find((repositoryMetadata) => {
    return repositoryMetadata.rank === 1;
  });
  const topRepositoryUrl = topRepositoryMetadata
    ? `https://github.com/${topRepositoryMetadata.owner}/${topRepositoryMetadata.repo}`
    : undefined;

  return (
    <>
      <HeroSection topRepositoryUrl={topRepositoryUrl} />
      <RepositorySection repositoryMetadataList={repositoryMetadataList} />
      <FaqSection />
      <PrivateRepositorySection />
    </>
  );
};
