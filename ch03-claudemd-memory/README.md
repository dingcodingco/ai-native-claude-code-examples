# 3장 CLAUDE.md와 메모리

| 본문 절 | 파일 | 설명 |
|---|---|---|
| 3.1.1 | `prompts.md` | 이미지 컨텍스트 지시문 |
| 3.2.1 | `payment-api/CLAUDE.md` | 결제 서비스 헌법 예시 |
| 3.2.1 | `import-example/CLAUDE.md` | `@경로` 가져오기 예시 |
| 3.2.1 | `path-rules/.claude/rules/api.md` | 파일 경로에 묶은 규칙 예시 |
| 3.2.2 | `prompts.md` | `/init` |
| 3.3.2 | `payment-api/.claude/commands/add-test.md` | 단위 테스트 작성 커맨드 |
| 3.3.2 | `payment-api/.claude/commands/review-diff.md` | 변경분 리뷰 커맨드 |
| 3.3.3 | `link-api/CLAUDE.md` | 실전 랩 헌법 |
| 3.3.3 | `link-api/.claude/commands/add-endpoint.md` | 엔드포인트 추가 커맨드 |
| 3.3.3 | `prompts.md` | 실전 랩 단계별 입력 |

## 사용 방법

- 각 하위 폴더는 독립된 예시 프로젝트의 루트입니다. 본인 저장소 루트에 `CLAUDE.md`와 `.claude/` 폴더를 옮겨 쓰면 됩니다.
- `import-example/CLAUDE.md`가 가져오는 `docs/conventions.md`, `docs/deploy.md`는 본문에 내용이 없어 포함하지 않았습니다. 본인 프로젝트의 문서로 채웁니다.
- 규칙 파일 이름 `api.md`는 본문에 이름이 정해져 있지 않아 붙인 이름입니다. `.claude/rules/` 안에서 원하는 이름으로 바꿔도 됩니다.
- 새 커맨드가 인식되지 않으면 세션을 다시 시작합니다.
