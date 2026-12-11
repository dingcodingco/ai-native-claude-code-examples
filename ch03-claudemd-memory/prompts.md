# 3장 프롬프트와 명령

## 3.1.1 세 가지 컨텍스트 유형: 이미지 컨텍스트

스택 트레이스가 담긴 터미널 화면을 붙여 넣은 뒤 지시합니다.

```text
이 스택 트레이스에서 우리 코드가 처음 등장하는 프레임을 찾아
근본 원인 후보를 짚어 줘. 프레임워크 내부 프레임은 제외하고.
```

## 3.2.2 /init으로 초안 생성하기

```text
/init
```

## 3.3.2 도메인 커맨드 설계

`payment-api/.claude/commands/add-test.md`를 둔 뒤 세션에서 부릅니다.

```text
/add-test src/payment/PaymentService.java
```

## 3.3.3 실전 랩: 프로젝트에 CLAUDE.md와 커맨드 세팅하기

### 1단계: 헌법 초안 만들기

```text
/init
```

### 2단계: 헌법 손질하기(금지 사항 후보 제안 받기)

```text
이 프로젝트를 분석해서 자주 틀릴 만한 지점을 금지 사항 후보로 제안해 줘
```

### 4단계: 커맨드 검증하기

`link-api/.claude/commands/add-endpoint.md`를 둔 뒤 실행합니다.

```text
/add-endpoint POST /links
```
