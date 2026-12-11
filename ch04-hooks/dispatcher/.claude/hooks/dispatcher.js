const fs = require('fs');

let input;
try {
  input = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch (error) {
  // 차단이 목적인 훅이므로 입력을 읽지 못하면 안전하게 막는다(fail-closed).
  console.error('훅 입력을 읽지 못해 안전을 위해 작업을 차단합니다.');
  process.exit(2);
}

const toolName = input.tool_name;
const toolInput = input.tool_input || {};
const filePath = toolInput.file_path || toolInput.path || '';

// 규칙 0: Bash 명령은 파일 경로 대신 command를 검사한다
if (toolName === 'Bash') {
  const command = toolInput.command || '';
  const dangerous = /(rm\s+-rf\s+\/|:\(\)\{|curl[^|]*\|\s*(sh|bash))/;
  if (dangerous.test(command)) {
    console.error('위험 명령 차단: 파괴적이거나 신뢰할 수 없는 셸 명령이 감지되었습니다.');
    process.exit(2);
  }
  process.exit(0);
}

// 파일 경로가 없는 그 밖의 도구는 검사하지 않는다
if (!filePath) {
  process.exit(0);
}

// 규칙 1: .env 파일은 읽기조차 금지
if (filePath.includes('.env') && (toolName === 'Read' || toolName === 'Grep')) {
  console.error('보안 규칙 위반: .env 파일은 읽을 수 없습니다.');
  process.exit(2);
}

// 규칙 2: 마이그레이션 파일은 수정 금지, 새 파일만 추가
if (filePath.includes('src/db/migrations/') && (toolName === 'Edit' || toolName === 'Write')) {
  console.error('불변성 규칙 위반: 마이그레이션 파일은 수정할 수 없습니다. 새 마이그레이션을 추가하세요.');
  process.exit(2);
}

// 규칙 3: 새 서비스 파일은 @author 주석 필수
// Edit 입력에는 content가 없으므로 새 파일을 만드는 Write만 검사합니다.
if (filePath.includes('src/services/') && toolName === 'Write') {
  const content = toolInput.content || '';
  if (!content.includes('@author')) {
    console.error('문서화 규칙 위반: 서비스 파일에는 @author 주석이 있어야 합니다.');
    process.exit(2);
  }
}

// 규칙 4: 모델 파일명은 snake_case
if (filePath.includes('src/db/models/') && toolName === 'Write') {
  const fileName = filePath.split('/').pop() || '';
  const baseName = fileName.split('.')[0];
  if (!/^[a-z]+(_[a-z]+)*$/.test(baseName)) {
    console.error(`파일명 규칙 위반: 모델 파일명은 snake_case여야 합니다. 현재: ${fileName}`);
    process.exit(2);
  }
}

// 어느 규칙에도 걸리지 않으면 작업을 허용합니다.
process.exit(0);
