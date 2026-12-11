# 5장 프롬프트와 명령

## 5.1.2 Custom Subagents 정의

### 클로드 코드에게 서브에이전트 정의 파일을 만들어 달라고 요청하기

```text
Clean Code 원칙에 따른 React 컴포넌트 리팩토링 전문가 서브에이전트를 만들어 줘.
이름은 code-refactorer, 모델은 sonnet, 도구는 Read·Write·Bash로.
문서화나 테스트 작성은 하지 않도록 시스템 프롬프트에 명시해 줘.
```

### 세 서브에이전트에 한 번에 맡기기

```text
Use code-refactorer, test-engineer, tech-writer sub agents to handle @AuthorProfile.tsx
```

### 메인 컨텍스트 토큰 사용량 확인

```text
/context
```

## 5.1.3 `@멘션` 호출과 명시적·자동 위임

### 방식 1. 명시적 호출: `@멘션`

```text
@agent-security-reviewer 이 PR 보안 검토해줘
```

```text
@agent-test-engineer @AuthorProfile.tsx 단위 테스트 만들어줘
```

```text
@"tech-writer (agent)" AuthorProfile 컴포넌트 문서 작성해줘
```

### 영어 문장 안에 에이전트 이름을 적어 호출하기

```text
Use the code-refactorer sub agent to refactor @src/components/AuthorProfile.tsx
```

```text
Use the test-engineer sub agent to create comprehensive unit tests for
@src/components/AuthorProfile.tsx
```

```text
Use the tech-writer sub agent to create documentation for
@src/components/AuthorProfile.tsx and save it to @docs/components/AuthorProfile.md
```

### 방식 2. 자동 위임: description 기반 라우팅

```text
refactor @src/components/AuthorProfile.tsx
& create comprehensive unit tests for @src/components/AuthorProfile.tsx
& create documentation for @src/components/AuthorProfile.tsx
and save it to @docs/components/AuthorProfile.md
```

## 5.2.2 git worktree로 병렬 세션 굴리기

### 수동으로 worktree 만들기

```bash
git worktree add ../blog-hotfix -b hotfix/author-image
```

### 클로드 코드로 worktree 생성과 세션 진입을 함께 하기

```bash
claude --worktree author-image
```

### 수동으로 만든 worktree 정리하기

```bash
git worktree remove ../blog-hotfix
```

## 5.2.3 신규 기능·버그 수정·리서치를 동시에 굴리는 미션 컨트롤

### 1단계: 작업 공간 나누기(터미널 탭을 나눠 각각 실행)

```bash
claude --worktree author-image
```

```bash
claude --worktree db-research
```

### 2단계: 세션별 임무

메인 세션:

```text
게시물 카드에 '좋아요' 버튼을 추가해 줘. 낙관적 업데이트로
즉시 반영하고, 서버 실패 시 롤백하도록.
```

author-image 세션:

```text
작가 프로필 이미지가 깨지는 원인을 찾아 고쳐 줘. 재현부터
하고, 원인과 수정 내용을 한 줄로 보고해 줘.
```

db-research 세션:

```text
Prisma 마이그레이션과 무중단 배포를 함께 쓸 때의 안전한
절차를 조사해서 후보 3개를 장단점과 함께 정리해 줘.
```

## 5.3.1 클라우드 예약 작업 · `/loop` · Channels

### `/loop`: 5분 고정 간격으로 반복

```text
/loop 5m 테스트를 돌리고 실패하면 원인을 찾아 고쳐 줘
```

### `/loop`: 간격을 모델에게 맡기기

```text
/loop 새로 올라온 PR이 있으면 우리 컨벤션 기준으로 리뷰해 줘
```

### 클라우드 예약 작업 만들기

```text
/schedule
```
