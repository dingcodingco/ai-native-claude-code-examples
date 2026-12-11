# 2장 프롬프트와 명령

## 2.2.1 OS별 설치

### macOS, 리눅스, WSL

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

### 윈도우 파워셸

```powershell
irm https://claude.ai/install.ps1 | iex
```

### npm 전역 설치(노드 22 이상)

```bash
npm install -g @anthropic-ai/claude-code
```

### 설치 확인

```bash
claude --version
```

## 2.2.2 첫 세션 열기

```bash
cd ~/projects/my-app
claude
```

## 2.2.3 첫 협업 실습

### 첫 번째 사이클: .gitignore 만들기

```text
이 저장소에 쓸 .gitignore를 만들어 줘.
노드(Node.js) 프로젝트 기준으로 node_modules와 .env, 로그 파일을 무시하도록 해 줘.
```

### 두 번째 사이클: hello.js 개선하기

먼저 `hello.js`를 만든 뒤(이 폴더의 `hello.js`) 다음처럼 지시합니다.

```text
hello.js가 이름을 인자로 받아 인사하도록 고쳐 줘.
인자가 없으면 "World"를 기본값으로 쓰고, 함수로 분리해 줘.
```

### 계획 모드로 시작하기

```bash
claude --permission-mode plan
```

## 2.3.1 페르소나·목표·형식·제약 4요소 프레임워크

### 흔히 던지는 요청

```text
결제 코드 좀 봐 줘
```

### 4요소로 채운 요청

```text
[페르소나] 동시성 문제를 의심하는 백엔드 리뷰어로서
[목표] PaymentService의 결제 확정 경로에서 교착 상태나 경쟁 조건 가능성이 있는 지점을 찾아 줘
[형식] 발견한 지점을 위치와 이유로 나눠 표로 정리해 줘
[제약] 코드는 고치지 말고 진단만 해 줘. 확실하지 않은 건 '확인 필요'로 표시해
```
