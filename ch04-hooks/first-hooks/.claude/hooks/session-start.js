const fs = require('fs');
const { execSync } = require('child_process');

try {
  // 의존성이 없을 때만 설치해 매 세션 불필요한 대기를 피합니다.
  if (!fs.existsSync('node_modules')) {
    execSync('npm install', { stdio: 'ignore' });
    console.log('의존성 설치 완료. 개발 서버는 npm run dev로 시작합니다.');
  } else {
    console.log('의존성 준비됨. 개발 서버는 npm run dev로 시작합니다.');
  }
} catch (error) {
  console.error(`세션 준비 작업 실패: ${error.message}`);
  process.exit(1);
}
