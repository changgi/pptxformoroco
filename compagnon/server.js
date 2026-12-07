// Loi 69-99 Compagnon - Local proxy server
// Node.js 16+ required. No npm install needed (standard library only).
// Run: node server.js
// Then open http://localhost:3939 in browser

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// Force UTF-8 output on Windows cmd (best-effort)
if (process.platform === 'win32') {
  try { require('child_process').execSync('chcp 65001 > nul', { stdio: 'ignore' }); } catch(e) {}
}

// ============================================================
// 설정 로드
// ============================================================
function loadEnv() {
  // 1. 환경변수 우선
  if (process.env.ANTHROPIC_API_KEY) {
    return process.env.ANTHROPIC_API_KEY.trim();
  }
  // 2. .env 파일에서 로드
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      // 따옴표 제거
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key === 'ANTHROPIC_API_KEY') return val.trim();
    }
  }
  return null;
}

function validateApiKey(key) {
  if (!key) return { ok: false, reason: 'missing' };
  if (key === 'sk-ant-여기에_본인_키_입력' || key.includes('여기에')) {
    return { ok: false, reason: 'placeholder' };
  }
  if (!key.startsWith('sk-ant-')) {
    return { ok: false, reason: 'format' };
  }
  if (key.length < 40) {
    return { ok: false, reason: 'too_short' };
  }
  return { ok: true };
}

const API_KEY = loadEnv();
const PORT = process.env.PORT || 3939;
const HTML_FILE = path.join(__dirname, 'Loi_69-99_Compagnon.html');

const validation = validateApiKey(API_KEY);
if (!validation.ok) {
  console.error('');
  console.error('\x1b[31m  ============================================================\x1b[0m');
  console.error('\x1b[31m       [ERROR] API key configuration / API 키 설정 오류\x1b[0m');
  console.error('\x1b[31m  ============================================================\x1b[0m');
  console.error('');

  if (validation.reason === 'missing') {
    console.error('  .env file not found or key is empty.');
    console.error('  .env 파일이 없거나 API 키가 비어 있습니다.');
    console.error('');
    console.error('  Solution / 해결 방법:');
    console.error('    1. Copy .env.example -> .env');
    console.error('       (.env.example 파일을 복사해 .env로 이름 변경)');
    console.error('    2. Windows: avoid .env.txt extension!');
    console.error('       (Windows 사용자: 파일 확장자가 .env.txt 가 되지 않도록 주의)');
    console.error('    3. Open .env in notepad, add your API key');
    console.error('       (메모장으로 열어 본인 API 키 입력)');
  } else if (validation.reason === 'placeholder') {
    console.error('  API key is still the template value.');
    console.error('  API 키가 템플릿 값 그대로입니다.');
    console.error('  Replace with your actual key / 본인 실제 키로 교체하세요.');
  } else if (validation.reason === 'format') {
    console.error('  API key must start with sk-ant-');
    console.error('  API 키는 sk-ant- 로 시작해야 합니다.');
    console.error(`  Current first 10 chars: "${API_KEY.substring(0, 10)}..."`);
    console.error('  Check for leading/trailing whitespace, quotes, or line breaks.');
    console.error('  앞뒤 공백, 따옴표, 줄바꿈을 확인하세요.');
  } else if (validation.reason === 'too_short') {
    console.error('  API key too short.');
    console.error('  API 키가 너무 짧습니다.');
    console.error(`  Current length: ${API_KEY.length} (normal: ~100)`);
    console.error('  Key may have been truncated when copied.');
    console.error('  복사할 때 끝부분이 잘렸을 가능성이 있습니다.');
  }

  console.error('');
  console.error('  Get API key: \x1b[36mhttps://console.anthropic.com/settings/keys\x1b[0m');
  console.error('');
  process.exit(1);
}

if (!fs.existsSync(HTML_FILE)) {
  console.error(`\x1b[31m[ERROR] HTML file not found: ${HTML_FILE}\x1b[0m`);
  console.error(`        HTML 파일을 찾을 수 없습니다.`);
  console.error('        Loi_69-99_Compagnon.html must be in the same folder.');
  console.error('        같은 폴더에 Loi_69-99_Compagnon.html 이 있어야 합니다.');
  process.exit(1);
}

// ============================================================
// Anthropic API로 프록시
// ============================================================
function proxyToAnthropic(body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);

    const req = https.request({
      hostname: 'api.anthropic.com',
      port: 443,
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Length': Buffer.byteLength(data),
      },
    }, (res) => {
      let chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const responseBody = Buffer.concat(chunks).toString('utf8');
        resolve({ status: res.statusCode, body: responseBody });
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

// ============================================================
// HTTP 서버
// ============================================================
const server = http.createServer(async (req, res) => {
  // 같은 출처(로컬 페이지)만 쓴다 — CORS 를 열면 아무 웹사이트나 이 포트로
  // 사용자의 API 크레딧을 쓰게 만들 수 있다.
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');

  if (req.method === 'OPTIONS') {
    res.writeHead(405, { 'Allow': 'GET, POST' });
    res.end();
    return;
  }

  // 정적 HTML 제공
  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    fs.readFile(HTML_FILE, (err, content) => {
      if (err) {
        res.writeHead(500);
        res.end('Erreur de lecture du fichier HTML');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(content);
    });
    return;
  }

  // API 프록시
  if (req.method === 'POST' && req.url === '/api/chat') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body);
        console.log(`[${new Date().toLocaleTimeString()}] Request received / 질문 수신 (${parsed.messages?.length || 0} msgs)`);

        const result = await proxyToAnthropic(parsed);

        res.writeHead(result.status, { 'Content-Type': 'application/json' });
        res.end(result.body);

        if (result.status === 200) {
          console.log(`[${new Date().toLocaleTimeString()}] Response sent / 응답 전송 완료`);
        } else {
          console.log(`[${new Date().toLocaleTimeString()}] API error / API 오류 ${result.status}`);
        }
      } catch (err) {
        console.error('서버 오류:', err.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log('');
  console.log('  ============================================================');
  console.log('         Loi 69-99 Compagnon - Server running');
  console.log('         (서버 실행 중)');
  console.log('  ============================================================');
  console.log('');
  console.log(`  Open in browser / 브라우저에서 접속:`);
  console.log(`     \x1b[36m\x1b[1mhttp://localhost:${PORT}\x1b[0m`);
  console.log('');
  console.log('  API key: 설정됨 (값은 출력하지 않습니다)');
  console.log(`  HTML:    ${HTML_FILE}`);
  console.log('');
  console.log('  Stop / 종료: Ctrl+C');
  console.log('  ------------------------------------------------------------');
  console.log('');
});
