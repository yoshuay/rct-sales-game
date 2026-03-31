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
    demo:{}, pre_se:{}, pre_adapts:{}, post_se:{}, post_adapts:{},
    post_cl:{}, post_eng:{}, post_ti:{},
    // game group data
    p1_tokens:0, p1_results:[], p2_log:[], p2_converted:0, p2_redraws:0,
    // control group data (parallel structure for balanced comparison)
    ctrl_quiz_results:[], ctrl_scn_results:[],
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
  if (typeof render === 'function') render(); else location.reload();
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

// ---- ADAPTS-SV SCORING (Robinson, Marshall, Moncrief & Lassk, 2002) ----
// 5-item single-factor adaptive selling scale (Table 4).
// Items rated 1–7 (Strongly Disagree → Strongly Agree).
// Normalised score = (mean − 1) / 6 × 100  →  0–100.

function computeADAPTS_SV(state) {
  function score(adapts) {
    if (!adapts) return null;
    const vals = Object.values(adapts).filter(v => typeof v === 'number' && v >= 1 && v <= 7);
    if (!vals.length) return null;
    const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
    return Math.round((mean - 1) / 6 * 100);
  }
  const preScore  = score(state.pre_adapts);
  const postScore = score(state.post_adapts);
  const gain = (preScore !== null && postScore !== null) ? postScore - preScore : null;
  return { preScore, postScore, gain };
}

// ── Sales Self-Efficacy (10 items, L5, pre/post + stage breakdown) ───────────
// Pre keys: se_1..se_10  |  Post keys: pose_1..pose_10
// Items pair up to sales stages: 1-2=prospecting, 3-4=needs, 5-6=presentation,
//                                7-8=objections, 9-10=closing
function computeSE(state) {
  function score(se, prefix) {
    if (!se) return null;
    const vals = Object.entries(se)
      .filter(([k, v]) => k.startsWith(prefix) && typeof v === 'number' && v >= 1 && v <= 5)
      .map(([, v]) => v);
    if (!vals.length) return null;
    const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
    return Math.round((mean - 1) / 4 * 100);
  }
  const stageKeys = {
    prospecting:  ['pose_1','pose_2'],
    needs:        ['pose_3','pose_4'],
    presentation: ['pose_5','pose_6'],
    objections:   ['pose_7','pose_8'],
    closing:      ['pose_9','pose_10'],
  };
  function stageScore(se, keys) {
    if (!se) return null;
    const vals = keys.map(k => se[k]).filter(v => typeof v === 'number' && v >= 1 && v <= 5);
    if (!vals.length) return null;
    return Math.round((vals.reduce((s, v) => s + v, 0) / vals.length - 1) / 4 * 100);
  }
  const preScore  = score(state.pre_se, 'se_');
  const postScore = score(state.post_se, 'pose_');
  const gain = (preScore !== null && postScore !== null) ? postScore - preScore : null;
  const stages = {};
  Object.entries(stageKeys).forEach(([stg, keys]) => { stages[stg] = stageScore(state.post_se, keys); });
  return { preScore, postScore, gain, stages };
}
