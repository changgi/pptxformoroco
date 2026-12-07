// Loi 69-99 Compagnon — 사전 진단 (Day 6 전 카일이 한번 실행)
// 실행: node 점검.js

const fs = require('fs');
const path = require('path');
const https = require('https');

const C = { red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m', cyan: '\x1b[36m', dim: '\x1b[2m', reset: '\x1b[0m', bold: '\x1b[1m' };

function ok(msg)   { console.log(`  ${C.green}✓${C.reset} ${msg}`); }
function fail(msg) { console.log(`  ${C.red}✗${C.reset} ${msg}`); }
function warn(msg) { console.log(`  ${C.yellow}⚠${C.reset} ${msg}`); }
function info(msg) { console.log(`  ${C.dim}${msg}${C.reset}`); }

let issues = 0;

async function check() {
  console.log('');
  console.log(`  ${C.bold}╔════════════════════════════════════════════════════╗${C.reset}`);
  console.log(`  ${C.bold}║      Loi 69-99 Compagnon — 사전 진단 시작          ║${C.reset}`);
  console.log(`  ${C.bold}╚════════════════════════════════════════════════════╝${C.reset}`);
  console.log('');

  // 1. Node.js 버전
  console.log(`${C.cyan}[1/5] Node.js 환경${C.reset}`);
  const nodeVer = process.versions.node;
  const major = parseInt(nodeVer.split('.')[0]);
  if (major >= 16) {
    ok(`Node.js v${nodeVer} (OK)`);
  } else {
    fail(`Node.js v${nodeVer} — v16 이상 필요`);
    info(`  → https://nodejs.org 에서 LTS 버전 설치`);
    issues++;
  }
  console.log('');

  // 2. 필수 파일
  console.log(`${C.cyan}[2/5] 필수 파일 존재 여부${C.reset}`);
  const files = ['Loi_69-99_Compagnon.html', 'server.js', '.env.example'];
  files.forEach(f => {
    if (fs.existsSync(path.join(__dirname, f))) ok(f);
    else { fail(`${f} 누락`); issues++; }
  });

  // 3. .env 파일과 API 키
  console.log('');
  console.log(`${C.cyan}[3/5] .env 파일과 API 키${C.reset}`);
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) {
    fail('.env 파일 없음');
    info('  → .env.example을 복사해 .env로 이름 변경 후 본인 API 키 입력');
    info('  → Windows 주의: 파일 확장자가 .env.txt가 되지 않도록!');
    issues++;
    console.log('');
    console.log(`${C.dim}  남은 검사는 .env 설정 후 다시 실행하세요.${C.reset}`);
    console.log('');
    return;
  }
  ok('.env 파일 존재');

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
    fail('ANTHROPIC_API_KEY 값이 비어 있음');
    issues++;
  } else if (apiKey.includes('여기에') || apiKey === 'sk-ant-여기에_본인_키_입력') {
    fail('API 키가 템플릿 값 그대로');
    info('  → 본인 실제 키로 교체 필요');
    issues++;
  } else if (!apiKey.startsWith('sk-ant-')) {
    fail(`API 키 형식 오류 — sk-ant-로 시작해야 함 (현재: "${apiKey.substring(0, 10)}...")`);
    info('  → 앞뒤 공백·따옴표·줄바꿈 확인');
    issues++;
  } else if (apiKey.length < 40) {
    fail(`API 키가 너무 짧음 (${apiKey.length}자)`);
    info('  → 복사 시 끝부분이 잘렸을 가능성');
    issues++;
  } else {
    ok(`API 키 형식 OK (${apiKey.substring(0, 12)}...${apiKey.substring(apiKey.length - 4)})`);
  }

  // 4. 인터넷 연결
  console.log('');
  console.log(`${C.cyan}[4/5] 인터넷 연결${C.reset}`);
  try {
    await checkHttps('https://www.google.com', 5000);
    ok('인터넷 연결 OK');
  } catch (e) {
    fail(`인터넷 연결 실패: ${e.message}`);
    issues++;
  }

  // 5. Anthropic API 도달 + 키 유효성
  console.log('');
  console.log(`${C.cyan}[5/5] Anthropic API 도달 + 키 유효성${C.reset}`);
  if (!apiKey || !apiKey.startsWith('sk-ant-')) {
    warn('API 키 미설정으로 검사 건너뜀');
  } else {
    try {
      const apiResult = await testApiCall(apiKey);
      if (apiResult.status === 200) {
        ok('Anthropic API 호출 성공 — 키가 유효합니다');
        info(`  응답 모델: ${apiResult.model || 'claude-sonnet-4'}`);
      } else if (apiResult.status === 401) {
        fail('API 키가 유효하지 않습니다 (401 Unauthorized)');
        info('  → https://console.anthropic.com/settings/keys 에서 키 재확인');
        issues++;
      } else if (apiResult.status === 429) {
        warn('Rate limit (429) — 키는 유효하나 사용량 한도');
      } else {
        warn(`예상치 못한 응답 (${apiResult.status}): ${apiResult.body?.substring(0, 100)}`);
      }
    } catch (e) {
      fail(`API 호출 실패: ${e.message}`);
      issues++;
    }
  }

  // 결과 요약
  console.log('');
  console.log(`  ${C.bold}─────────────────────────────────────────────────────${C.reset}`);
  if (issues === 0) {
    console.log(`  ${C.green}${C.bold}✓ 모든 검사 통과 — Day 6 시연 준비 완료!${C.reset}`);
    console.log('');
    console.log(`  다음 단계: ${C.cyan}시작.bat${C.reset} (Windows) 또는 ${C.cyan}시작.command${C.reset} (Mac) 더블클릭`);
  } else {
    console.log(`  ${C.red}${C.bold}✗ ${issues}개 문제 발견 — 위 안내에 따라 조치 후 다시 실행하세요.${C.reset}`);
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
  console.error('진단 중 오류:', e);
  process.exit(1);
});
