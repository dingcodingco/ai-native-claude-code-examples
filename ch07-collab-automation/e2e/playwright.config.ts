// 본문 7.3.1 발췌: playwright.config.ts의 baseURL과 webServer 설정
// 본문에는 import 문과 나머지 설정이 생략되어 있습니다. 프로젝트의 기존 설정에 합쳐 씁니다.
// ...
export default defineConfig({
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
