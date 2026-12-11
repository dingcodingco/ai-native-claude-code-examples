# 7장 협업 자동화

| 본문 절 | 파일 | 설명 |
|---|---|---|
| 7.1.1 | `prompts.md` | gh 명령과 이슈 처리 지시문 |
| 7.1.2 | `.github/PULL_REQUEST_TEMPLATE.md` | 풀 리퀘스트 템플릿 |
| 7.1.2 | `prompts.md` | 커밋·푸시·PR 생성 지시문 |
| 7.1.3 | `prompts.md` | 리뷰 코멘트 반영, 충돌 해결 |
| 7.2.1~7.2.3 | `prompts.md` | 지라 MCP로 티켓 조회·분해·인수 조건 대조 |
| 7.3.1 | `e2e/playwright.config.ts` | `baseURL`과 `webServer` 설정(발췌) |
| 7.3.1 | `prompts.md` | E2E 시나리오와 시각 회귀 지시문 |
| 7.3.2 | `prompts.md` | 윤리적 크롤러 지시문 |
| 7.3.3 | `prompts.md` | 오픈소스 기여 1·2단계 지시문 |

## 사용 방법

- `PULL_REQUEST_TEMPLATE.md`는 저장소 루트나 `.github/` 아래에 둡니다. `gh pr create`를 `--body`나 `--fill`과 함께 쓰면 템플릿 구조가 자동으로 보장되지 않으므로, 클로드에게 템플릿을 읽혀 본문을 채우게 하거나 `--template`으로 지정합니다.
- 클로드가 `gh`를 부르려면 `Bash` 권한이 필요합니다. `permissions.allow`에 `Bash(gh:*)`를 넣으면 `gh pr merge`도 함께 허용되므로, 병합 전에 확인하려면 `permissions.ask`에 `Bash(gh pr merge *)`를 추가합니다.
- 7.2의 지라 지시문은 6장에서 아틀라시안 MCP를 연결해 둔 상태를 전제합니다. 프로젝트 이름과 티켓 번호는 본인 환경에 맞게 바꿉니다.
- `e2e/playwright.config.ts`는 본문 발췌라 `defineConfig`를 가져오는 import 문이 없습니다. 기존 Playwright 설정 파일에 `use.baseURL`과 `webServer` 항목을 합쳐 씁니다.
