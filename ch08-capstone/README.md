# 8장 캡스톤 프로젝트: 구독과 알림

| 본문 절 | 파일 | 설명 |
|---|---|---|
| 8.1.1, 8.1.2 | `prompts.md` | PRD 작성과 지라 백로그 생성 지시문 |
| 8.1.3 | `compose.yaml` | web·api·db 컨테이너 구성 뼈대 |
| 8.1.3 | `prompts.md` | 컨테이너화 지시문과 `docker compose` 명령 |
| 8.2.1 | `prompts.md` | worktree 세션과 API 세션 임무 |
| 8.2.2 | `deploy/ecs_api.tf` | 타깃 그룹과 ECS 서비스 리소스 블록(발췌) |
| 8.2.2 | `prompts.md` | 테라폼 작성 지시문과 `terraform` 명령 |
| 8.2.3 | `.github/workflows/claude.yml` | `@claude` 멘션에 반응하는 claude-code-action 워크플로 |
| 8.2.3 | `.coderabbit.yaml` | 코드래빗 리뷰 설정 |
| 8.2.3 | `prompts.md` | 배포 워크플로 지시문, `/install-github-app` |
| 8.3.1 | `prompts.md` | 센트리 장애 추적 지시문 |
| 8.3.2 | `.env.example` | 랭퓨즈 환경 변수 자리 표시 |
| 8.3.2, 8.3.3 | `prompts.md` | 랭퓨즈 연동, 회고 지시문 |

## 사용 방법

- 이 폴더는 본문의 블로그 저장소 루트를 가정합니다. `apps/web`, `apps/api` 소스, `.env`, `deploy.yml`은 본문에 코드가 실리지 않아 포함하지 않았습니다.
- `compose.yaml`의 `${DB_PASSWORD}`와 `api`의 `env_file`은 저장소 루트의 `.env`에서 읽습니다. 실제 비밀번호는 `.env`에만 두고 커밋하지 않습니다.
- `deploy/ecs_api.tf`는 대표 리소스 두 개만 담은 발췌입니다. 단독으로 `terraform plan`이 통과하지 않습니다.
- `claude.yml`의 파일 이름은 본문에 정해져 있지 않아 붙인 이름입니다. `.github/workflows/` 아래라면 다른 이름이어도 됩니다. API 키는 저장소나 조직 시크릿 `ANTHROPIC_API_KEY`로 등록하고 워크플로에 직접 적지 않습니다.
- 개인 Pro/Max 구독으로 쓰려면 `claude setup-token`으로 발급한 토큰을 시크릿 `CLAUDE_CODE_OAUTH_TOKEN`으로 등록하고, 워크플로의 `anthropic_api_key` 줄을 `claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}`으로 바꿉니다. 이 토큰은 발급자 개인의 구독에 묶이므로 팀 공유에는 맞지 않습니다.
- 공개 저장소에서는 포크에서 온 풀 리퀘스트 실행에 시크릿이 전달되지 않습니다.
- `.env.example`의 `pk-lf-...`, `sk-lf-...`는 자리 표시입니다. `.env`로 복사한 뒤 본인 키로 바꿉니다.
