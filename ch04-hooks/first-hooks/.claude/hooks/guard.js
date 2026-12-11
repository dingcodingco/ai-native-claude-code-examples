const fs = require('fs');

let input;
try {
  input = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch (error) {
  // 차단이 목적인 훅은 입력을 읽지 못하면 안전하게 막습니다(fail-closed).
  console.error('훅 입력을 읽지 못해 안전을 위해 작업을 차단합니다.');
  process.exit(2);
}

const content = input.tool_input?.content || input.tool_input?.new_string || '';
const secretPattern = /(api[_-]?key|secret|password|token)\s*[:=]\s*['"][^'"]+['"]/i;

if (secretPattern.test(content)) {
  console.error('비밀 정보로 보이는 문자열이 감지되어 파일 쓰기를 차단했습니다. .env로 옮기고 process.env로 참조하세요.');
  process.exit(2);
}

process.exit(0);
