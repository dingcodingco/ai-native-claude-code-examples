# 5장 서브에이전트와 하네스 엔지니어링

| 본문 절 | 파일 | 설명 |
|---|---|---|
| 5.1.2 | `blog/.claude/agents/security-reviewer.md` | 프론트매터 구조 예시 |
| 5.1.2 | `blog/.claude/agents/code-refactorer.md` | 전문가 1. 리팩토링 전문가 |
| 5.1.2 | `blog/.claude/agents/test-engineer.md` | 전문가 2. 테스트 엔지니어 |
| 5.1.2 | `blog/.claude/agents/tech-writer.md` | 전문가 3. 테크니컬 라이터 |
| 5.1.2, 5.1.3 | `prompts.md` | 서브에이전트 생성 요청, `@멘션` 호출, 자동 위임 |
| 5.2.1 | `agent-teams/.claude/settings.json` | Agent Teams 실험 기능 활성화 |
| 5.2.2, 5.2.3 | `prompts.md` | worktree 명령과 세션별 임무 |
| 5.3.1 | `prompts.md` | `/loop`, `/schedule` |
| 5.3.3 | `harness-example/architect.md` | 하네스 팀 구조 정의 |

## 사용 방법

- `blog/.claude/agents/`의 파일을 본인 프로젝트의 `.claude/agents/`에 복사합니다. 본문 코드 블록 첫 줄의 `# .claude/agents/...` 경로 표시는 파일 위치 안내이므로 실제 파일에서는 뺐습니다. 프론트매터(`---`)는 파일의 첫 줄에서 시작해야 합니다.
- `description`의 "Use proactively", "Must be used when" 표현은 위임 신호를 강하게 줄 뿐 위임을 보장하지 않습니다. 꼭 특정 에이전트를 거쳐야 하는 작업은 `@멘션`으로 직접 호출합니다.
- Agent Teams는 실험 기능이며 기본값이 비활성입니다. `agent-teams/.claude/settings.json`의 `env` 항목을 본인 `settings.json`에 합칩니다. 사양이 바뀔 수 있습니다.
- `architect.md`는 세션이 자동으로 읽는 파일이 아닙니다. `CLAUDE.md`에 "팀 구조는 @architect.md를 따른다" 같은 한 줄을 넣거나, 오케스트레이션을 시작하는 프롬프트나 커맨드에서 이 파일을 명시적으로 읽게 해야 동작합니다.
- `claude --worktree`로 만든 이름 없는 대화형 세션은 종료할 때 변경 사항과 새 커밋이 없으면 자동으로 정리됩니다. 이름 있는 세션이나 작업이 남은 경우에는 유지 또는 삭제를 묻습니다. 수동으로 만든 worktree는 직접 정리합니다.
- `/loop`는 클로드 코드 v2.1.71 이상에서 쓸 수 있고, 간격은 최소 1분, 반복 작업은 생성 후 30일 뒤 자동으로 만료됩니다.
