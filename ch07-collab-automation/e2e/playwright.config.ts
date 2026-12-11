// 본문 7.3.1 발췌: playwright.config.ts의 baseURL과 webServer 설정
// 본문에 생략된 나머지 설정은 프로젝트의 기존 설정에 합쳐 씁니다.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
