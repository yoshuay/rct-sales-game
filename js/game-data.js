// game-data.js — All user-facing strings go through t()
// title, text, hint, tip, desc, label are all functions: call card.title() not card.title

const P1_STAGES = [
  {id:"prospecting",  icon:"\u{1F50E}", color:"#2E86AB", label:()=>t('st_prospecting'),  desc:()=>t('st_prospecting_desc')},
  {id:"preapproach",  icon:"\u{1F4CB}", color:"#7B4FA0", label:()=>t('st_preapproach'),  desc:()=>t('st_preapproach_desc')},
  {id:"needs",        icon:"\u{1F3AF}", color:"#E8890C", label:()=>t('st_needs'),        desc:()=>t('st_needs_desc')},
  {id:"presentation", icon:"\u{1F4CA}", color:"#C73E1D", label:()=>t('st_presentation'), desc:()=>t('st_presentation_desc')},
  {id:"objections",   icon:"\u{1F6E1}", color:"#8B3A62", label:()=>t('st_objections'),   desc:()=>t('st_objections_desc')},
  {id:"closing",      icon:"\u{1F91D}", color:"#2D8544", label:()=>t('st_closing'),      desc:()=>t('st_closing_desc')},
  {id:"followup",     icon:"\u{1F4DE}", color:"#4A5899", label:()=>t('st_followup'),     desc:()=>t('st_followup_desc')},
];

const P1_CARDS = [
  {id:1,  img:imgPath("phase1","card_01.jpg"), stage:"prospecting",  title:()=>t('p1_c1_title'),  text:()=>t('p1_c1_text'),  hint:()=>t('p1_c1_hint')},
  {id:2,  img:imgPath("phase1","card_02.jpg"), stage:"preapproach",  title:()=>t('p1_c2_title'),  text:()=>t('p1_c2_text'),  hint:()=>t('p1_c2_hint')},
  {id:3,  img:imgPath("phase1","card_03.jpg"), stage:"needs",        title:()=>t('p1_c3_title'),  text:()=>t('p1_c3_text')},
  {id:4,  img:imgPath("phase1","card_04.jpg"), stage:"presentation", title:()=>t('p1_c4_title'),  text:()=>t('p1_c4_text')},
  {id:5,  img:imgPath("phase1","card_05.jpg"), stage:"presentation", title:()=>t('p1_c5_title'),  text:()=>t('p1_c5_text')},
  {id:6,  img:imgPath("phase1","card_06.jpg"), stage:"objections",   title:()=>t('p1_c6_title'),  text:()=>t('p1_c6_text')},
  {id:7,  img:imgPath("phase1","card_07.jpg"), stage:"objections",   title:()=>t('p1_c7_title'),  text:()=>t('p1_c7_text')},
  {id:8,  img:imgPath("phase1","card_08.jpg"), stage:"closing",      title:()=>t('p1_c8_title'),  text:()=>t('p1_c8_text')},
  {id:9,  img:imgPath("phase1","card_09.jpg"), stage:"closing",      title:()=>t('p1_c9_title'),  text:()=>t('p1_c9_text')},
  {id:10, img:imgPath("phase1","card_10.jpg"), stage:"followup",     title:()=>t('p1_c10_title'), text:()=>t('p1_c10_text')},
];

function p1Explanation(stageId) { return t('expl_' + stageId); }

const P2_STAGE_COLORS = {needs:"#E8890C",presentation:"#C73E1D",objections:"#8B3A62",closing:"#2D8544",followup:"#4A5899"};
const P2_MATCH_BONUS = 2;

const P2_EVENTS = [
  {id:"e1",  img:imgPath("phase2","event_01.jpg"), stage:"objections",   cp:4, title:()=>t('e1_title'),  text:()=>t('e1_text')},
  {id:"e2",  img:imgPath("phase2","event_02.jpg"), stage:"presentation", cp:3, title:()=>t('e2_title'),  text:()=>t('e2_text')},
  {id:"e3",  img:imgPath("phase2","event_03.jpg"), stage:"followup",     cp:2, title:()=>t('e3_title'),  text:()=>t('e3_text')},
  {id:"e4",  img:imgPath("phase2","event_04.jpg"), stage:"objections",   cp:5, title:()=>t('e4_title'),  text:()=>t('e4_text')},
  {id:"e5",  img:imgPath("phase2","event_05.jpg"), stage:"presentation", cp:3, title:()=>t('e5_title'),  text:()=>t('e5_text')},
  {id:"e6",  img:imgPath("phase2","event_06.jpg"), stage:"closing",      cp:4, title:()=>t('e6_title'),  text:()=>t('e6_text')},
  {id:"e7",  img:imgPath("phase2","event_07.jpg"), stage:"needs",        cp:2, title:()=>t('e7_title'),  text:()=>t('e7_text')},
  {id:"e8",  img:imgPath("phase2","event_08.jpg"), stage:"objections",   cp:4, title:()=>t('e8_title'),  text:()=>t('e8_text')},
  {id:"e9",  img:imgPath("phase2","event_09.jpg"), stage:"closing",      cp:3, title:()=>t('e9_title'),  text:()=>t('e9_text')},
  {id:"e10", img:imgPath("phase2","event_10.jpg"), stage:"needs",        cp:2, title:()=>t('e10_title'), text:()=>t('e10_text')},
];

const P2_ACTIONS = [
  {id:"a1",  img:imgPath("phase2","action_01.jpg"), stage:"objections",   power:4, title:()=>t('a1_title'),  text:()=>t('a1_text'),  tip:()=>t('a1_tip')},
  {id:"a2",  img:imgPath("phase2","action_02.jpg"), stage:"objections",   power:3, title:()=>t('a2_title'),  text:()=>t('a2_text'),  tip:()=>t('a2_tip')},
  {id:"a3",  img:imgPath("phase2","action_03.jpg"), stage:"presentation", power:5, title:()=>t('a3_title'),  text:()=>t('a3_text'),  tip:()=>t('a3_tip')},
  {id:"a4",  img:imgPath("phase2","action_04.jpg"), stage:"needs",        power:4, title:()=>t('a4_title'),  text:()=>t('a4_text'),  tip:()=>t('a4_tip')},
  {id:"a5",  img:imgPath("phase2","action_05.jpg"), stage:"closing",      power:5, title:()=>t('a5_title'),  text:()=>t('a5_text'),  tip:()=>t('a5_tip')},
  {id:"a6",  img:imgPath("phase2","action_06.jpg"), stage:"followup",     power:4, title:()=>t('a6_title'),  text:()=>t('a6_text'),  tip:()=>t('a6_tip')},
  {id:"a7",  img:imgPath("phase2","action_07.jpg"), stage:"objections",   power:5, title:()=>t('a7_title'),  text:()=>t('a7_text'),  tip:()=>t('a7_tip')},
  {id:"a8",  img:imgPath("phase2","action_08.jpg"), stage:"presentation", power:4, title:()=>t('a8_title'),  text:()=>t('a8_text'),  tip:()=>t('a8_tip')},
  {id:"a9",  img:imgPath("phase2","action_09.jpg"), stage:"closing",      power:4, title:()=>t('a9_title'),  text:()=>t('a9_text'),  tip:()=>t('a9_tip')},
  {id:"a10", img:imgPath("phase2","action_10.jpg"), stage:"needs",        power:3, title:()=>t('a10_title'), text:()=>t('a10_text'), tip:()=>t('a10_tip')},
  {id:"a11", img:imgPath("phase2","action_11.jpg"), stage:"closing",      power:3, title:()=>t('a11_title'), text:()=>t('a11_text'), tip:()=>t('a11_tip')},
  {id:"a12", img:imgPath("phase2","action_12.jpg"), stage:"objections",   power:4, title:()=>t('a12_title'), text:()=>t('a12_text'), tip:()=>t('a12_tip')},
  {id:"a13", img:imgPath("phase2","action_13.jpg"), stage:"followup",     power:3, title:()=>t('a13_title'), text:()=>t('a13_text'), tip:()=>t('a13_tip')},
  {id:"a14", img:imgPath("phase2","action_14.jpg"), stage:"needs",        power:3, title:()=>t('a14_title'), text:()=>t('a14_text'), tip:()=>t('a14_tip')},
  {id:"a15", img:imgPath("phase2","action_15.jpg"), stage:"presentation", power:4, title:()=>t('a15_title'), text:()=>t('a15_text'), tip:()=>t('a15_tip')},
];

const P1_MENTOR = [
  ()=>t('mentor_1'), ()=>t('mentor_2'), ()=>t('mentor_3'), ()=>t('mentor_4'), ()=>t('mentor_5'),
];
