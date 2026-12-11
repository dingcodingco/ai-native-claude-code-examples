const fs = require('fs');
const { execFileSync } = require('child_process');

const input = JSON.parse(fs.readFileSync(0, 'utf8'));
const filePath = input.tool_input?.file_path || '';

// 자바스크립트·타입스크립트·JSON 파일만 정리합니다.
if (/\.(js|ts|json)$/.test(filePath)) {
  try {
    execFileSync('npx', ['--no-install', 'prettier', '--write', filePath], { stdio: 'ignore' });
    console.log(`${filePath} 포맷 정리 완료`);
  } catch (error) {
    console.error(`포맷 정리 실패: ${error.message}`);
  }
}

process.exit(0);
