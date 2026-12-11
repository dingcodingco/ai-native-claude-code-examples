// 본문 4.2.2 발췌: 판단을 JSON으로 넘기는 정교한 방식
// 단독 실행 파일이 아닙니다. .claude/hooks/guard.js에서 입력 읽기와 감지 부분은 그대로 두고,
// 감지됐을 때의 처리(process.exit(2) 부분)만 아래 블록으로 바꿉니다.
if (secretPattern.test(content)) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: '비밀 정보로 보이는 문자열이 감지되었습니다. .env로 옮기고 코드에서는 process.env로 참조하세요.'
    }
  }));
  process.exit(0);
}
