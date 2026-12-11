# 부록 명령 모음

## 부록 A. 내장 슬래시 커맨드: 인자를 받는 커맨드

```text
/model sonnet
```

```text
/compact 결정 사항과 남은 작업만 남겨 줘
```

## 부록 A. 자주 쓰는 조합

### 큰 변경은 계획 모드로 시작

```bash
claude --permission-mode plan
```

### worktree 세션으로 별도 작업 분리

```bash
claude -w subscribe-api
```

### MCP 연결이 이상할 때(필터는 등호로 붙여 적음)

```bash
claude --debug=mcp
```

### 스크립트나 CI에서 비대화형 실행

```bash
claude -p "변경된 파일을 요약해 줘" --output-format json
```

### 커스터마이징을 끈 상태로 재현 여부 확인

```bash
claude --safe-mode
```

## 부록 B. 추천 MCP 설치 가이드

### Context7

```bash
claude mcp add --scope user --transport http context7 https://mcp.context7.com/mcp \
  --header "Authorization: Bearer <발급받은 키>"
```

### 노션 MCP

```bash
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

### Playwright MCP

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

### 아틀라시안 MCP

```bash
claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp
```

### 센트리 MCP

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
```

### 데이터독 MCP(US1 기준, EU 사이트는 https://mcp.datadoghq.eu/v1/mcp)

```bash
claude mcp add --transport http datadog https://mcp.datadoghq.com/v1/mcp
```

### 수파베이스 MCP

```bash
claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp"
```

### Postgres MCP Pro

```bash
pipx install postgres-mcp
claude mcp add postgres -e DATABASE_URI=postgresql://<사용자>:<비밀번호>@localhost:5432/<데이터베이스> -- postgres-mcp --access-mode=restricted
```
