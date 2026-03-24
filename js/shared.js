// ============================================================
// SHARED.JS — State, logging, i18n, navigation
// ============================================================

// ---- CONFIG ----
const LOG_URL = ""; // Set to: https://yourdomain.com/api/log.php

// ---- STATE (persists across pages via sessionStorage) ----
function loadState() {
  try { return JSON.parse(sessionStorage.getItem('rct_state')) || createState(); }
  catch { return createState(); }
}

function createState() {
  const params = new URLSearchParams(window.location.search);
  return {
    pid: "P_" + Math.random().toString(36).substr(2,8),
    group: null,
    ref_c: params.get('company') || '',
    ref_m: params.get('manager') || '',
    demo:{}, pre_se:{}, pre_comp:{}, post_se:{}, post_comp:{},
    post_cl:{}, post_eng:{}, post_ti:{},
    p1_tokens:0, p1_results:[], p2_log:[], p2_converted:0, p2_redraws:0,
    startTime: Date.now(), timestamps:{},
  };
}

function saveState() { sessionStorage.setItem('rct_state', JSON.stringify(S)); }
const S = loadState();

// ---- LOGGING ----
function log(evt, data) {
  const p = {timestamp:new Date().toISOString(), pid:S.pid, group:S.group, ref_c:S.ref_c, ref_m:S.ref_m, event:evt, ...data};
  console.log("[LOG]", evt);
  if (!LOG_URL) return;
  const send = (attempt) => {
    fetch(LOG_URL, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify(p), keepalive:true
    }).catch(() => {
      if (attempt < 3) setTimeout(() => send(attempt+1), 1000*attempt);
      else {
        const bk = JSON.parse(localStorage.getItem('rct_backup')||'[]');
        bk.push(p); localStorage.setItem('rct_backup', JSON.stringify(bk));
      }
    });
  };
  send(1);
}

// ---- NAVIGATION ----
function goTo(page) { saveState(); window.location.href = page; }

// ---- I18N ----
let LANG = localStorage.getItem('rct_lang') || 'en';

// T is loaded from translations.js
function t(key) {
  if (typeof T === 'undefined') return key;
  const entry = T[key];
  if (!entry) return key;
  return entry[LANG] || entry.en || key;
}

function setLang(lang) {
  LANG = lang;
  localStorage.setItem('rct_lang', lang);
  location.reload();
}

function langBar() {
  return `<div style="display:flex;justify-content:flex-end;gap:4px;margin-bottom:12px">
    ${['en','id','zh'].map(l =>
      `<button onclick="setLang('${l}')" style="padding:4px 12px;border-radius:8px;border:1px solid ${LANG===l?'var(--hl-text)':'rgba(255,255,255,0.15)'};background:${LANG===l?'rgba(152,76,55,0.15)':'transparent'};color:${LANG===l?'var(--hl-text)':'var(--fg-dim)'};cursor:pointer;font-size:13px;font-weight:${LANG===l?'700':'400'}">${{en:'EN',id:'ID',zh:'中文'}[l]}</button>`
    ).join('')}
  </div>`;
}

// ---- HELPERS ----
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

function progressBar(pct, label, color) {
  const c = color || 'linear-gradient(90deg,var(--secondary),var(--sec-text))';
  return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:20px">
    <span style="font-size:12px;color:var(--fg-dim);white-space:nowrap">${label}</span>
    <div style="flex:1;height:6px;background:rgba(255,255,255,0.12);border-radius:3px;overflow:hidden">
      <div style="width:${pct}%;height:100%;background:${c};border-radius:3px;transition:width 0.5s"></div>
    </div>
  </div>`;
}

function imgPath(folder, filename) {
  return `img/${folder}/${filename}`;
}
