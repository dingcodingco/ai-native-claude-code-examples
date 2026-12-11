# 4장 Hooks

| 본문 절 | 파일 | 설명 |
|---|---|---|
| 4.1.3 | `first-hooks/.claude/settings.json` | 최소 설정(`PreToolUse` + `guard.js`)은 4.2.3 합본의 `PreToolUse` 블록과 같습니다 |
| 4.2.1 | `first-hooks/.claude/hooks/session-start.js` | 세션 비서(`SessionStart`) |
| 4.2.1 | `prompts.md` | 훅 디렉터리 만들기 |
| 4.2.2 | `first-hooks/.claude/hooks/guard.js` | 보안 경호원(`PreToolUse`, 종료 코드 방식) |
| 4.2.2 | `snippets/guard-json-decision.js` | JSON 판단 방식으로 바꿀 블록(발췌) |
| 4.2.3 | `first-hooks/.claude/hooks/format.js` | 정리 전문가(`PostToolUse`, 프리티어) |
| 4.2.3 | `first-hooks/.claude/settings.json` | 세 훅을 합친 최종 설정 |
| 4.3.1 | `dispatcher/.claude/settings.json` | 디스패처 마스터 훅 등록 |
| 4.3.1 | `dispatcher/.claude/hooks/dispatcher.js` | 규칙 0~4를 분기하는 디스패처 |
| 4.3.2 | `snippets/mentor-rule.js` | 디스패처에 더할 멘토 규칙(발췌) |

## 사용 방법

- `first-hooks/`와 `dispatcher/`는 서로 다른 예시입니다. 둘 다 `PreToolUse`를 쓰므로 한 프로젝트에 함께 넣을 때는 `settings.json`의 `hooks` 객체 안에서 이벤트별로 합칩니다. 파일을 통째로 덮어쓰면 앞 훅이 사라집니다.
- `settings.json`의 `command` 경로와 실제 스크립트 경로가 정확히 일치해야 훅이 실행됩니다. 명령은 프로젝트 루트를 기준으로 실행된다고 가정합니다.
- `format.js`는 프로젝트에 프리티어가 설치되어 있어야 동작합니다(`npx --no-install`).
- `snippets/` 폴더의 파일은 본문 발췌이며 단독으로 실행되지 않습니다.
- 정규식 블록리스트와 문자열 경로 매칭은 완전한 차단이 아닙니다. 본문 4.3.1의 한계 설명대로 `permissions.deny` 설정과 함께 씁니다.
