# 6장 MCP

| 본문 절 | 파일 | 설명 |
|---|---|---|
| 6.1.3 | `context7-project/.mcp.json` | project 스코프 `.mcp.json`과 환경 변수 확장 |
| 6.1.3, 6.2 | `prompts.md` | `claude mcp add` 등록 명령과 사용 예시 |
| 6.2.3 | `mcp-permissions/.claude/settings.json` | MCP 도구 허용·차단 권한 |
| 6.3.1 | `team-tools-project/team-tools/simple_server.py` | 계산기 MCP 서버 |
| 6.3.2 | `team-tools-project/team-tools/team_tools_server.py` | 배포 상태 조회 MCP 서버 |
| 6.3.2 | `snippets/get_deploy_status_stub.py` | 사내 API가 없을 때 쓰는 고정 문자열 버전(발췌) |
| 6.3.2 | `team-tools-project/.mcp.json` | 등록 결과와 토큰 환경 변수 주입 |
| 6.3.3 | `snippets/mcp-args-absolute-path.jsonc` | 절대 경로를 환경 변수로 넘기는 `args`(발췌) |
| 6.3.3 | `prompts.md` | 진단 명령 |

## 사용 방법

- `team-tools-project/`는 팀 저장소 루트를 가정합니다. `team-tools/` 아래 `pyproject.toml`은 `uv init team-tools`가 만드는 파일이라 넣지 않았습니다. `prompts.md` 6.3.1~6.3.2의 `uv` 명령으로 직접 만듭니다.
- 파이썬 MCP SDK v2 기준 코드(`from mcp.server import MCPServer`)입니다. v1을 쓴다면 서버 클래스 이름이 `FastMCP`입니다.
- `team_tools_server.py`의 `https://deploy.internal.example.com` 주소는 자리 표시입니다. 팀의 실제 조회 API로 바꾸거나, 없으면 `snippets/get_deploy_status_stub.py` 형태로 먼저 흐름을 확인합니다.
- `CONTEXT7_API_KEY`, `DEPLOY_API_TOKEN`, `TEAM_TOOLS_DIR`는 셸이나 시크릿 관리 도구에서 설정합니다. 값을 `.mcp.json`이나 등록 명령에 직접 적지 않습니다. project 스코프 `.mcp.json`은 커밋되는 파일입니다.
- 변수를 설정하지 않으면 `claude mcp list`에 경고가 표시되고, 확장되지 않은 문자열이 서버에 그대로 전달됩니다.
- `mcp-permissions`의 도구 이름은 예시입니다. 일부 서버는 `executeWrite`, `executeDestructive` 같은 범용 실행 도구로 여러 기능을 실행하므로, `/mcp`에서 실제 도구 목록을 확인하고 범용 실행 도구도 `deny`에 추가합니다.
- project 스코프 서버는 저장소에서 `claude`를 대화형으로 실행해 승인합니다. 신뢰하지 않은 폴더에서는 커밋된 승인 설정이 적용되지 않습니다.
