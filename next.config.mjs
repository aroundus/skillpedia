import createNextIntlPlugin from 'next-intl/plugin';

// 요청 설정 파일이 기본 경로(src/i18n)가 아니므로 경로를 지정합니다.
const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // agentRules와 agentUpgrade는 next dev가 AGENTS.md를 자동으로 생성하지 않도록 합니다.
  agentRules: false,
  cacheComponents: true,
  experimental: {
    agentUpgrade: false,
  },
  // 처음 조회하는 문서도 완성된 페이지와 404 상태 코드로 응답하도록 비활성화합니다.
  partialPrefetching: false,
  reactStrictMode: true,
  // @primer/react는 CSS 모듈을 포함해서 트랜스파일 대상에 추가합니다.
  transpilePackages: ['@primer/react'],
  sassOptions: {
    // 모든 SCSS 모듈에서 @use 'variables'로 전역 변수에 접근합니다.
    loadPaths: ['src/shared/styles'],
  },
};

export default withNextIntl(nextConfig);
