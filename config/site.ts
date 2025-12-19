/**
 * 사이트 전역 설정
 */
export const siteConfig = {
  name: 'Next.js Starter Kit',
  description: 'Next.js 15 기반 웹 개발 스타터 킷',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  links: {
    github: 'https://github.com/yourusername/claude-nextjs-starterkit',
  },
};

/**
 * 사이트 설정 타입
 */
export type SiteConfig = typeof siteConfig;
