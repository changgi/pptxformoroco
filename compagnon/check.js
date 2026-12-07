// Loi 69-99 Compagnon - Pre-flight diagnostic / 사전 진단
// Run / 실행: node check.js

const fs = require('fs');
const path = require('path');
const https = require('https');

// Force UTF-8 output on Windows cmd (best-effort)
if (process.platform === 'win32') {
  try { require('child_process').execSync('chcp 65001 > nul', { stdio: 'ignore' }); } catch(e) {}
}

const C = { red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m', cyan: '\x1b[36m', dim: '\x1b[2m', reset: '\x1b[0m', bold: '\x1b[1m' };

function ok(msg)   { console.log(`  ${C.green}[OK]${C.reset}   ${msg}`); }
function fail(msg) { console.log(`  ${C.red}[FAIL]${C.reset} ${msg}`); }
function warn(msg) { console.log(`  ${C.yellow}[WARN]${C.reset} ${msg}`); }
function info(msg) { console.log(`  ${C.dim}        ${msg}${C.reset}`); }

let issues = 0;

async function check() {
  console.log('');
  console.log(`  ${C.bold}============================================================${C.reset}`);
  console.log(`  ${C.bold}     Loi 69-99 Compagnon - Pre-flight Diagnostic${C.reset}`);
  console.log(`  ${C.bold}     (사전 진단)${C.reset}`);
  console.log(`  ${C.bold}============================================================${C.reset}`);
  console.log('');

  // 1. Node.js version
  console.log(`${C.cyan}[1/5] Node.js version / Node.js 버전${C.reset}`);
  const nodeVer = process.versions.node;
  const major = parseInt(nodeVer.split('.')[0]);
  if (major >= 16) {
    ok(`Node.js v${nodeVer}`);
  } else {
    fail(`Node.js v${nodeVer} - need v16+ / v16 이상 필요`);
    info(`Install LTS from https://nodejs.org`);
    issues++;
  }
  console.log('');

  // 2. Required files
  console.log(`${C.cyan}[2/5] Required files / 필수 파일${C.reset}`);
  const files = ['Loi_69-99_Compagnon.html', 'server.js', '.env.example'];
  files.forEach(f => {
    if (fs.existsSync(path.join(__dirname, f))) ok(f);
    else { fail(`${f} missing / 누락`); issues++; }
  });

  // 3. .env file and API key
  console.log('');
  console.log(`${C.cyan}[3/5] .env file and API key / .env 파일과 API 키${C.reset}`);
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) {
    fail('.env file not found / .env 파일 없음');
    info('Copy .env.example to .env, then add your API key');
    info('Windows: make sure file is .env (not .env.txt)');
    issues++;
    console.log('');
    console.log(`${C.dim}  Configure .env and run again. / .env 설정 후 다시 실행하세요.${C.reset}`);
    console.log('');
    return;
  }
  ok('.env file exists / .env 파일 존재');

  let apiKey = null;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (k === 'ANTHROPIC_API_KEY') apiKey = v.trim();
  }

  if (!apiKey) {
    fail('ANTHROPIC_API_KEY value is empty / API 키 값 비어 있음');
    issues++;
  } else if (apiKey.includes('your_key_here') || apiKey.includes('여기에') || apiKey === 'sk-ant-your_key_here') {
    fail('API key is still the template value / API 키가 템플릿 값 그대로');
    info('Replace with your actual key from https://console.anthropic.com/settings/keys');
    issues++;
  } else if (!apiKey.startsWith('sk-ant-')) {
    fail(`API key format error - must start with sk-ant- / API 키 형식 오류`);
    info(`Current value starts with: "${apiKey.substring(0, 10)}..."`);
    info('Check for leading/trailing whitespace, quotes, or line breaks');
    issues++;
  } else if (apiKey.length < 40) {
    fail(`API key too short (${apiKey.length} chars) / API 키가 너무 짧음`);
    info('Key may have been truncated when copied');
    issues++;
  } else {
    ok(`API key format OK (${apiKey.substring(0, 12)}...${apiKey.substring(apiKey.length - 4)})`);
  }

  // 4. Internet connection
  console.log('');
  console.log(`${C.cyan}[4/5] Internet connection / 인터넷 연결${C.reset}`);
  try {
    await checkHttps('https://www.google.com', 5000);
    ok('Internet OK / 인터넷 연결 OK');
  } catch (e) {
    fail(`Internet failed / 인터넷 연결 실패: ${e.message}`);
    issues++;
  }

  // 5. Anthropic API reachability + key validity
  console.log('');
  console.log(`${C.cyan}[5/5] Anthropic API + key validity / API 키 유효성${C.reset}`);
  if (!apiKey || !apiKey.startsWith('sk-ant-')) {
    warn('Skipped - API key not set / API 키 미설정으로 검사 건너뜀');
  } else {
    try {
      const apiResult = await testApiCall(apiKey);
      if (apiResult.status === 200) {
        ok('Anthropic API call succeeded - key is valid / API 호출 성공, 키 유효');
        info(`Response model: ${apiResult.model || 'claude-sonnet-4'}`);
      } else if (apiResult.status === 401) {
        fail('API key invalid (401 Unauthorized) / API 키 무효');
        info('Re-check at https://console.anthropic.com/settings/keys');
        issues++;
      } else if (apiResult.status === 429) {
        warn('Rate limit (429) - key valid but quota / 사용량 한도');
      } else {
        warn(`Unexpected status (${apiResult.status})`);
      }
    } catch (e) {
      fail(`API call failed / API 호출 실패: ${e.message}`);
      issues++;
    }
  }

  // Result summary
  console.log('');
  console.log(`  ${C.bold}------------------------------------------------------------${C.reset}`);
  if (issues === 0) {
    console.log(`  ${C.green}${C.bold}[OK] All checks passed - ready for Day 6!${C.reset}`);
    console.log(`  ${C.green}      모든 검사 통과 - Day 6 시연 준비 완료${C.reset}`);
    console.log('');
    console.log(`  Next: double-click ${C.cyan}START.bat${C.reset} (Windows) or ${C.cyan}START.command${C.reset} (Mac)`);
  } else {
    console.log(`  ${C.red}${C.bold}[FAIL] ${issues} issue(s) found - fix and re-run${C.reset}`);
    console.log(`  ${C.red}       ${issues}개 문제 발견 - 조치 후 다시 실행${C.reset}`);
  }
  console.log('');
}

function checkHttps(url, timeout) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { timeout }, (res) => {
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
  });
}

function testApiCall(apiKey) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 20,
      messages: [{ role: 'user', content: 'ping' }]
    });
    const req = https.request({
      hostname: 'api.anthropic.com',
      port: 443,
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'Content-Length': Buffer.byteLength(body),
      },
      timeout: 15000,
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        let parsed = null;
        try { parsed = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, body: data, model: parsed?.model });
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
    req.write(body);
    req.end();
  });
}

check().catch(e => {
  console.error('Diagnostic error / 진단 오류:', e);
  process.exit(1);
});
