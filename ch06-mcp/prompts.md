# 6장 프롬프트와 명령

## 6.1.3 등록·확인·관리

### 원격 HTTP 서버 등록(권장 표준)

```bash
claude mcp add --transport http --scope user <이름> <URL>
```

### 로컬 stdio 서버 등록(`--` 뒤에 서버를 띄우는 실행 명령)

```bash
claude mcp add --scope project <이름> -- npx -y <패키지> <인자>
```

## 6.2.1 Context7로 최신 문서 가져오기

### 원격 HTTP로 등록

API 키는 선택 사항입니다. 키가 없으면 `--header` 줄을 빼고 등록합니다.

```bash
claude mcp add --scope user --transport http context7 https://mcp.context7.com/mcp \
  --header "Authorization: Bearer <발급받은 키>"
```

### 로컬 stdio로 등록

```bash
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp --api-key <발급받은 키>
```

### 사용 예시

```text
이 프로젝트가 쓰는 결제 SDK의 최신 웹훅 검증 방식을 Context7으로 확인하고,
지금 코드가 옛 방식이면 최신 방식으로 고쳐 줘.
```

## 6.2.2 Playwright MCP로 웹 자동화

```bash
claude mcp add --scope project playwright -- npx @playwright/mcp@latest
```

```text
Playwright MCP로 로컬 개발 서버의 로그인 페이지를 열고,
테스트 계정으로 로그인한 뒤 대시보드가 뜨는지 확인해 줘.
막히면 어느 단계에서 멈췄는지 알려 줘.
```

## 6.2.3 지라·센트리 MCP로 실무 통합

### 아틀라시안(지라) 등록

```bash
claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp
```

### 센트리 등록

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
```

## 6.3.1 가장 간단한 MCP 서버 구조

```bash
uv init team-tools
cd team-tools
```

```bash
uv add "mcp[cli]"
```

## 6.3.2 자체 도구를 MCP로 노출하기

```bash
uv add httpx
```

### 서버 등록(저장소 루트에서)

```bash
cd ..
claude mcp add --scope project team-tools -- uv run --directory team-tools python team_tools_server.py
```

### 등록한 도구 불러 보기

```text
checkout-api 서비스의 현재 배포 상태를 확인해 줘.
```

## 6.3.3 MCP 디버깅과 보안 체크리스트

### 1단계: 설치와 설정 점검

```bash
claude doctor
```

### 2단계: 서버 연결 상태 확인

```bash
claude mcp list
```

### 로컬 stdio 서버를 터미널에서 직접 실행해 오류 보기

```bash
uv run --directory team-tools python team_tools_server.py
```

### project 스코프 서버 승인 선택 초기화

```bash
claude mcp reset-project-choices
```

### MCP 디버그 로그와 함께 세션 시작

```bash
claude --debug=mcp
```
