// instruments.js — Survey items. All user-facing strings go through t().
// Every export is a FUNCTION so strings are resolved lazily at render time
// (page reloads on language change, so evaluation at init time is fine too).

// ── Self-Efficacy (10 items) ─────────────────────────────────────────────────
const SE_ITEMS = () => [
  t('se_item_1'), t('se_item_2'), t('se_item_3'), t('se_item_4'), t('se_item_5'),
  t('se_item_6'), t('se_item_7'), t('se_item_8'), t('se_item_9'), t('se_item_10'),
];

// ── Sales Competency MCQ (7 items) ──────────────────────────────────────────
const COMP_ITEMS = () => [
  {q:t('comp_q1_q'), opts:[t('comp_q1_o1'),t('comp_q1_o2'),t('comp_q1_o3'),t('comp_q1_o4')], ans:1},
  {q:t('comp_q2_q'), opts:[t('comp_q2_o1'),t('comp_q2_o2'),t('comp_q2_o3'),t('comp_q2_o4')], ans:2},
  {q:t('comp_q3_q'), opts:[t('comp_q3_o1'),t('comp_q3_o2'),t('comp_q3_o3'),t('comp_q3_o4')], ans:1},
  {q:t('comp_q4_q'), opts:[t('comp_q4_o1'),t('comp_q4_o2'),t('comp_q4_o3'),t('comp_q4_o4')], ans:1},
  {q:t('comp_q5_q'), opts:[t('comp_q5_o1'),t('comp_q5_o2'),t('comp_q5_o3'),t('comp_q5_o4')], ans:1},
  {q:t('comp_q6_q'), opts:[t('comp_q6_o1'),t('comp_q6_o2'),t('comp_q6_o3'),t('comp_q6_o4')], ans:2},
  {q:t('comp_q7_q'), opts:[t('comp_q7_o1'),t('comp_q7_o2'),t('comp_q7_o3'),t('comp_q7_o4')], ans:1},
];

// ── Cognitive Load (4 items, 7-point scale) ─────────────────────────────────
const CL_ITEMS = () => [
  t('cl_item_1'), t('cl_item_2'), t('cl_item_3'), t('cl_item_4'),
];

// ── Engagement (6 items with dimension labels) ───────────────────────────────
const ENG_ITEMS = () => [
  {t:t('eng_item_1'), d:t('eng_dim_behavioral')},
  {t:t('eng_item_2'), d:t('eng_dim_behavioral')},
  {t:t('eng_item_3'), d:t('eng_dim_emotional')},
  {t:t('eng_item_4'), d:t('eng_dim_emotional')},
  {t:t('eng_item_5'), d:t('eng_dim_cognitive')},
  {t:t('eng_item_6'), d:t('eng_dim_cognitive')},
];

// ── Transfer Intention (3 items) ─────────────────────────────────────────────
const TI_ITEMS = () => [
  t('ti_item_1'), t('ti_item_2'), t('ti_item_3'),
];

// ── ADAPTS-SV (5 items, 7-point agree scale) ─────────────────────────────────
// Robinson, Marshall, Moncrief & Lassk (2002), Table 4
const ADAPTS_SV_ITEMS = () => [
  t('adapts_sv_1'), // ad2
  t('adapts_sv_2'), // ad3
  t('adapts_sv_3'), // ad4
  t('adapts_sv_4'), // ad7
  t('adapts_sv_5'), // ad14
];

// ── Likert scales ────────────────────────────────────────────────────────────
// 5-point: uses existing translations strongly_disagree … strongly_agree
const L5 = () => [
  {v:1,s:"1",l:t('strongly_disagree')},
  {v:2,s:"2",l:t('disagree')},
  {v:3,s:"3",l:t('neutral')},
  {v:4,s:"4",l:t('agree')},
  {v:5,s:"5",l:t('strongly_agree')},
];

// 7-point agree: Strongly Disagree → Strongly Agree (for ADAPTS-SV)
const L7A = () => [
  {v:1,s:"1",l:t('strongly_disagree')},
  {v:2,s:"2",l:t('disagree')},
  {v:3,s:"3",l:t('slightly_disagree')},
  {v:4,s:"4",l:t('neutral')},
  {v:5,s:"5",l:t('slightly_agree')},
  {v:6,s:"6",l:t('agree')},
  {v:7,s:"7",l:t('strongly_agree')},
];

// 7-point: uses likert_very_low … likert_very_high
const L7 = () => [
  {v:1,s:"1",l:t('likert_very_low')},
  {v:2,s:"2",l:t('likert_low')},
  {v:3,s:"3",l:t('likert_somewhat_low')},
  {v:4,s:"4",l:t('likert_medium')},
  {v:5,s:"5",l:t('likert_somewhat_high')},
  {v:6,s:"6",l:t('likert_high')},
  {v:7,s:"7",l:t('likert_very_high')},
];
