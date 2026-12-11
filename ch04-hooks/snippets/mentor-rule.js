// 본문 4.3.2 발췌: 아키텍트 멘토 규칙
// 단독 실행 파일이 아닙니다. dispatcher/.claude/hooks/dispatcher.js에 더하는 규칙 블록이며,
// toolName, filePath 변수는 dispatcher.js 앞부분에서 정의된 것을 씁니다.
// 멘토 규칙: 라우터 수정 시 관련 파일을 먼저 읽도록 안내
if (filePath.includes('/routes/') && (toolName === 'Edit' || toolName === 'Write')) {
  const fileName = filePath.split('/').pop() || '';
  const entity = fileName.replace(/Routes?\.(js|ts)$/i, '');

  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      additionalContext: `라우터 수정 전에 관련 파일을 먼저 확인하세요: src/models/${entity}.js, src/services/${entity}Service.js. 기존 계층 구조와의 일관성을 확인한 뒤 계획을 세우세요.`
    }
  }));
  process.exit(0);
}
