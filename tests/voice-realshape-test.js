// Verifies the Voice Bill mic path using a mock SpeechRecognition that
// follows the real Web Speech result shape: alternatives are accessed via
// result[i] (count in result.length). No `alternatives` property is set.
//
// Prerequisites: node, puppeteer-core, and a Chromium binary.
// Usage:
//   APP_URL=http://localhost:8123/index.html node tests/voice-realshape-test.js
//   PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium node tests/voice-realshape-test.js

const puppeteer = require('puppeteer-core');

const APP_URL = process.env.APP_URL || 'http://localhost:8123/index.html';
const EXE = process.env.PUPPETEER_EXECUTABLE_PATH
  || ['/usr/bin/chromium', '/usr/local/bin/chromium', '/usr/bin/google-chrome'].find((p) => {
    try { require('fs').accessSync(p); return true; } catch (e) { return false; }
  });

const INJECT = `(() => {
  window.__mockRecs = [];
  function makeRec() {
    const rec = {
      lang: '', interimResults: false, continuous: false, maxAlternatives: 1,
      start(){ if (rec.onstart) rec.onstart(); },
      stop(){},
      emitEvent(ri, results){
        if (rec.onresult) rec.onresult({ resultIndex: ri, results: results });
      }
    };
    window.__mockRecs.push(rec);
    return rec;
  }
  window.SpeechRecognition = function(){ return makeRec(); };
  window.webkitSpeechRecognition = window.SpeechRecognition;
  window.__realRes = function(isFinal, transcript, confidence){
    return { isFinal: isFinal, length: 1, 0: { transcript: transcript, confidence: confidence } };
  };
  window.__emit = function(ri, results){
    const r = (window.__mockRecs || [])[0];
    if (!r) return 'no rec';
    try { r.emitEvent(ri, results); return 'ok'; } catch (e) { return 'ERR ' + e.message; }
  };
})();`;

function delay(ms) { return new Promise((r) => setTimeout(r, ms)); }

(async () => {
  if (!EXE) {
    console.error('No Chromium executable found. Set PUPPETEER_EXECUTABLE_PATH.');
    process.exit(2);
  }
  const browser = await puppeteer.launch({ executablePath: EXE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const page = await browser.newPage();
  const logs = [];
  page.on('console', (m) => logs.push(`[console.${m.type()}] ${m.text()}`));
  page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
  await page.evaluateOnNewDocument(INJECT);
  await page.goto(APP_URL);
  await delay(800);

  // Voice Bill page + mic orb
  await page.evaluate(() => { const b = document.querySelector('[data-page="voice"]'); if (b) b.click(); });
  await delay(400);
  await page.evaluate(() => { const b = document.querySelector('.voice-orb'); if (b) b.click(); });
  await delay(600);

  // Emit one final result in the real shape
  const emitted = await page.evaluate(() => window.__emit(0, [
    window.__realRes(true, 'दुई किलो चिनी दुई सय बीस रुपैयाँ', 0.9)
  ]));
  console.log('emit:', emitted);
  await delay(900);

  const info = await page.evaluate(() => ({
    textarea: (document.getElementById('voiceText') || {}).value,
    lines: document.querySelectorAll('.voice-line').length,
    status: (document.querySelector('.voice-status') || {}).textContent,
  }));
  console.log(JSON.stringify(info, null, 1));

  const ok = info.textarea.includes('दुई किलो चिनी दुई सय बीस रुपैयाँ') && info.lines >= 1;
  console.log(ok ? 'PASS: live speech result was recognized' : 'FAIL: no item recognized');
  logs.forEach((l) => console.log(l));
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
