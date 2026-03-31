// translations.js — Complete dictionary. Edit via Translation Workbench (translation-workbench.html).
// USAGE: t(key) looks up T[key][LANG]. Falls back to .en when id/zh is "".
// Rendering code must call card.title() not card.title (functions, resolved at render time).

const T = {
  // ============================================================
  // UI: CONSENT
  // ============================================================
  consent_title:     {en:"Improve Your Sales Game",id:"Tingkatkan Kemampuan Penjualan Anda",zh:"提升您的銷售能力"},
  consent_subtitle:  {en:"A Research Study on Digital Game-Based Sales Training",id:"Penelitian tentang Pelatihan Penjualan Berbasis Permainan Digital",zh:"數位遊戲化銷售培訓研究"},
  consent_about:     {en:"About This Study",id:"Tentang Penelitian Ini",zh:"關於本研究"},
  consent_about_text:{en:"You are invited to participate in research examining the effectiveness of digital game-based learning for sales training. Conducted as part of a Master\u2019s thesis at National Taiwan Normal University.",id:"Anda diundang untuk berpartisipasi dalam penelitian yang mengkaji efektivitas pembelajaran berbasis permainan digital untuk pelatihan penjualan. Dilaksanakan sebagai bagian dari tesis Magister di National Taiwan Normal University.",zh:"誠邀您參與本研究，探討數位遊戲化學習對銷售培訓之成效。本研究係國立台灣師範大學碩士論文之一部分。"},
  what_you_do:       {en:"What You Will Do",id:"Yang Akan Anda Lakukan",zh:"您將進行的內容"},
  consent_steps:     {en:"1. Brief questionnaire (~5 min)\n2. Sales training module (~20-30 min)\n3. Post-training questionnaire (~5 min)",id:"1. Kuesioner singkat (~5 menit)\n2. Modul pelatihan penjualan (~20-30 menit)\n3. Kuesioner pasca pelatihan (~5 menit)",zh:"1. 簡短問卷（約5分鐘）\n2. 銷售培訓模組（約20-30分鐘）\n3. 培訓後問卷（約5分鐘）"},
  your_rights:       {en:"Your Rights",id:"Hak-Hak Anda",zh:"您的權利"},
  consent_rights:    {en:"Participation is voluntary. You may withdraw at any time. All data is anonymized. You must be 18+ to participate.",id:"Partisipasi bersifat sukarela. Anda dapat mengundurkan diri kapan saja. Semua data dianonimkan. Anda harus berusia 18 tahun ke atas untuk berpartisipasi.",zh:"參與純屬自願，您可隨時退出。所有資料均經匿名處理。參與者須年滿18歲。"},
  consent_btn:       {en:"I Consent \u2014 Begin Study",id:"Saya Setuju \u2014 Mulai Studi",zh:"我同意 \u2014 開始研究"},

  // ============================================================
  // UI: DEMOGRAPHICS
  // ============================================================
  about_you:      {en:"About You",id:"Tentang Anda",zh:"關於您"},
  age_group:      {en:"Age Group",id:"Kelompok Usia",zh:"年齡層"},
  gender:         {en:"Gender",id:"Jenis Kelamin",zh:"性別"},
  male:           {en:"Male",id:"Laki-laki",zh:"男性"},
  female:         {en:"Female",id:"Perempuan",zh:"女性"},
  other_gender:   {en:"Other / Prefer not to say",id:"Lainnya / Tidak ingin menyebutkan",zh:"其他 / 不願透露"},
  education:      {en:"Highest Education",id:"Pendidikan Tertinggi",zh:"最高學歷"},
  high_school:    {en:"High School",id:"SMA/Sederajat",zh:"高中/同等學力"},
  vocational:     {en:"Vocational / Associate",id:"Vokasional / Diploma",zh:"職業學校 / 副學士"},
  bachelors:      {en:"Bachelor's",id:"Sarjana (S1)",zh:"學士"},
  masters_plus:   {en:"Master's or higher",id:"Magister atau lebih tinggi",zh:"碩士或以上"},
  sales_exp:      {en:"Years of Sales Experience",id:"Pengalaman Penjualan (Tahun)",zh:"銷售年資"},
  novice:         {en:"0-1 year (Novice)",id:"0-1 tahun (Pemula)",zh:"0-1年（新手）"},
  exp_1_3:        {en:"1-3 years",id:"1-3 tahun",zh:"1-3年"},
  exp_3_5:        {en:"3-5 years",id:"3-5 tahun",zh:"3-5年"},
  exp_5_plus:     {en:"5+ years",id:"Lebih dari 5 tahun",zh:"5年以上"},
  industry:       {en:"Current Industry",id:"Industri Saat Ini",zh:"目前產業"},
  game_freq:      {en:"How often do you play digital games?",id:"Seberapa sering Anda bermain game digital?",zh:"您多常玩數位遊戲？"},
  never:          {en:"Never",id:"Tidak pernah",zh:"從不"},
  monthly:        {en:"Monthly",id:"Bulanan",zh:"每月"},
  weekly:         {en:"Weekly",id:"Mingguan",zh:"每週"},
  daily:          {en:"Daily",id:"Harian",zh:"每天"},
  select_ph:      {en:"Select...",id:"Pilih...",zh:"請選擇..."},

  // ============================================================
  // UI: BUTTONS & PROMPTS
  // ============================================================
  continue_btn:       {en:"Continue",id:"Lanjutkan",zh:"繼續"},
  complete_all:       {en:"Please complete all fields.",id:"Harap lengkapi semua bidang.",zh:"請填寫所有欄位。"},
  answer_all:         {en:"Please answer all questions.",id:"Harap jawab semua pertanyaan.",zh:"請回答所有問題。"},
  back:               {en:"\u2190 Back",id:"\u2190 Kembali",zh:"\u2190 返回"},
  finish:             {en:"Finish \u2192",id:"Selesai \u2192",zh:"完成 \u2192"},
  next:               {en:"Next",id:"Berikutnya",zh:"下一個"},
  skip:               {en:"Skip",id:"Lewati",zh:"跳過"},
  submit_finish:      {en:"Submit & Finish",id:"Kirim & Selesai",zh:"提交並完成"},
  continue_training:  {en:"Continue to Training",id:"Lanjutkan ke Pelatihan",zh:"繼續接受培訓"},
  continue_posttest:  {en:"Continue to Post-test \u2192",id:"Lanjutkan ke Pasca-Tes \u2192",zh:"繼續進行後測 \u2192"},
  play_again:         {en:"\u{1F504} Play Again",id:"\u{1F504} Main Lagi",zh:"\u{1F504} 再玩一次"},
  next_arrow:         {en:"Next \u2192",id:"Berikutnya \u2192",zh:"下一個 \u2192"},
  start_section:      {en:"Start \u2192",id:"Mulai \u2192",zh:"開始 \u2192"},
  correct_stage:      {en:"Correct Stage",id:"Tahap yang Benar",zh:"正確階段"},
  pretest_label:      {en:"Pre-test",id:"Pra-tes",zh:"前測"},
  posttest_label:     {en:"Post-test",id:"Pasca-tes",zh:"後測"},
  section_demo:       {en:"Section 1 of 6: Demographics",id:"Bagian 1 dari 6: Demografi",zh:"第1部分（共6部分）：個人資料"},
  question_fmt:       {en:"Question {n} of {t}",id:"Pertanyaan {n} dari {t}",zh:"第 {n} / {t} 題"},
  rate_agreement:     {en:"Rate your agreement:",id:"Beri nilai persetujuan Anda:",zh:"請評估您的同意程度："},
  skip_warn:          {en:"\u26a0\ufe0f Please answer this question before continuing.",id:"\u26a0\ufe0f Harap jawab pertanyaan ini sebelum melanjutkan.",zh:"\u26a0\ufe0f 請先回答此題再繼續。"},
  ind_tech:           {en:"Technology / SaaS",id:"Teknologi / SaaS",zh:"科技 / SaaS"},
  ind_retail:         {en:"Retail",id:"Ritel",zh:"零售"},
  ind_services:       {en:"Professional Services",id:"Layanan Profesional",zh:"專業服務"},
  ind_realestate:     {en:"Real Estate",id:"Properti",zh:"房地產"},
  ind_edu:            {en:"Education",id:"Pendidikan",zh:"教育"},
  ind_other:          {en:"Other",id:"Lainnya",zh:"其他"},

  // ============================================================
  // UI: SURVEY HEADERS
  // ============================================================
  strongly_disagree: {en:"Strongly Disagree",id:"Sangat Tidak Setuju",zh:"非常不同意"},
  disagree:          {en:"Disagree",id:"Tidak Setuju",zh:"不同意"},
  neutral:           {en:"Neutral",id:"Netral",zh:"中立"},
  agree:             {en:"Agree",id:"Setuju",zh:"同意"},
  strongly_agree:    {en:"Strongly Agree",id:"Sangat Setuju",zh:"非常同意"},
  statement:         {en:"Statement",id:"Pernyataan",zh:"陳述"},

  // ============================================================
  // SURVEY: SELF-EFFICACY
  // ============================================================
  se_title:      {en:"Sales Self-Efficacy",id:"Efikasi Diri Penjualan",zh:"銷售自我效能"},
  se_pre_sub:    {en:"Rate your confidence right now.",id:"Nilai keyakinan Anda saat ini.",zh:"請評估您目前的信心程度。"},
  se_post_title: {en:"Sales Self-Efficacy (Post-Training)",id:"Efikasi Diri Penjualan (Pasca Pelatihan)",zh:"銷售自我效能（培訓後）"},
  se_post_sub:   {en:"Now that you have completed training, rate your confidence again.",id:"Setelah menyelesaikan pelatihan, nilai kembali keyakinan Anda.",zh:"完成培訓後，請再次評估您的信心程度。"},

  // ============================================================
  // SURVEY: COGNITIVE LOAD
  // ============================================================
  cl_title:    {en:"Training Experience",id:"Pengalaman Pelatihan",zh:"培訓體驗"},
  cl_subtitle: {en:"Rate your experience during the training (1=Very Low, 7=Very High).",id:"Nilai pengalaman Anda selama pelatihan (1=Sangat Rendah, 7=Sangat Tinggi).",zh:"請評估您在培訓過程中的體驗（1=非常低，7=非常高）。"},

  // ============================================================
  // SURVEY: ENGAGEMENT
  // ============================================================
  eng_title:    {en:"Engagement",id:"Keterlibatan",zh:"參與度"},
  eng_subtitle: {en:"Rate your agreement with these statements.",id:"Nilai tingkat kesetujuan Anda terhadap pernyataan berikut.",zh:"請評估您對以下陳述的同意程度。"},

  // ============================================================
  // SURVEY: TRANSFER
  // ============================================================
  ti_title: {en:"Intention to Apply",id:"Niat Penerapan",zh:"應用意圖"},

  // ============================================================
  // SURVEY: COMPETENCY
  // ============================================================
  comp_title:      {en:"Sales Competency",id:"Kompetensi Penjualan",zh:"銷售能力"},
  comp_post_title: {en:"Sales Competency (Post)",id:"Kompetensi Penjualan (Pasca)",zh:"銷售能力（後測）"},

  // ============================================================
  // INTERVENTION INTRO
  // ============================================================
  game_training:    {en:"Card Game Training",id:"Pelatihan Permainan Kartu",zh:"卡牌遊戲培訓"},
  slide_training:   {en:"Sales Training Module",id:"Modul Pelatihan Penjualan",zh:"銷售培訓模組"},
  game_intro_text:  {en:"Learn the sales process through an interactive card game across two phases!",id:"Pelajari proses penjualan melalui permainan kartu interaktif dalam dua fase!",zh:"透過雙階段互動卡牌遊戲，學習銷售流程！"},
  slide_intro_text: {en:"Learn the sales process through a series of training slides.",id:"Pelajari proses penjualan melalui serangkaian slide pelatihan.",zh:"透過一系列培訓幻燈片，學習銷售流程。"},
  start_game:       {en:"Start the Game",id:"Mulai Permainan",zh:"開始遊戲"},
  begin_training:   {en:"Begin Training",id:"Mulai Pelatihan",zh:"開始培訓"},

  // ============================================================
  // THANK YOU
  // ============================================================
  thank_you:      {en:"Thank You!",id:"Terima Kasih!",zh:"謝謝您！"},
  thank_text:     {en:"Your responses have been recorded.",id:"Jawaban Anda telah direkam.",zh:"您的回答已成功記錄。"},
  participant_id: {en:"Your Participant ID",id:"ID Peserta Anda",zh:"您的參與者編號"},
  save_id:        {en:"Save this if you wish to contact the researcher.",id:"Simpan ini jika Anda ingin menghubungi peneliti.",zh:"如需聯絡研究人員，請保存此編號。"},
  total_time:     {en:"Total time:",id:"Total waktu:",zh:"總用時："},
  minutes:        {en:"minutes",id:"menit",zh:"分鐘"},
  complete:       {en:"Complete!",id:"Selesai!",zh:"完成！"},
  report_btn:       {en:"Review Your Results", id:"Tinjau Hasil Anda", zh:"檢視您的結果"},
  share_btn:        {en:"Share personally", id:"Bagikan secara pribadi", zh:"個人分享"},
  manager_btn:      {en:"Share to my team (as manager)", id:"Bagikan ke tim saya (sebagai manajer)", zh:"（以主管身分）分享給團隊"},
  report_title:     {en:"Your Training Report", id:"Laporan Pelatihan Anda", zh:"您的培訓報告"},
  report_game:      {en:"In this activity you learned about stages of the sales process through 10 study cases, learned 7 definitions, and applied 10 sales strategies.", id:"Dalam kegiatan ini Anda belajar tentang tahap-tahap proses penjualan melalui 10 studi kasus, mempelajari 7 definisi, dan menerapkan 10 strategi.", zh:"在本次活動中，您透過10個案例研究學習了銷售流程的各個階段，掌握了7個定義，並應用了10種銷售策略。"},
  report_control:   {en:"In this activity you learned about stages of the sales process through 5 study cases, learned 7 definitions, and applied 5 sales strategies.", id:"Dalam kegiatan ini Anda belajar tentang tahap-tahap proses penjualan melalui 5 studi kasus, mempelajari 7 definisi, dan menerapkan 5 strategi.", zh:"在本次活動中，您透過5個案例研究學習了銷售流程的各個階段，掌握了7個定義，並應用了5種銷售策略。"},
  report_growth:    {en:"Your performance in sales knowledge increased by", id:"Kinerja Anda dalam pengetahuan penjualan meningkat sebesar", zh:"您的銷售知識表現提升了"},
  report_p1:        {en:"You classified sales stages accurately", id:"Anda mengklasifikasikan tahapan penjualan dengan akurat", zh:"您準確分類銷售階段的比例為"},
  report_p2:        {en:"You applied proper strategies in each exact stage", id:"Anda menerapkan strategi yang tepat pada setiap tahap", zh:"您在每個階段應用適當策略的比例為"},
  print_btn:        {en:"Save as PDF", id:"Simpan sebagai PDF", zh:"儲存為 PDF"},
  of_the_time:      {en:"of the time.", id:"dari total waktu.", zh:"。"},
  share_personal_txt:{en:"Know someone who will enjoy this activity? Share it with them below. (Just sharing, no tracking involved).", id:"Tahu seseorang yang akan menikmati kegiatan ini? Bagikan di bawah. (Hanya berbagi, tanpa pelacakan).", zh:"認識會喜歡這個活動的人嗎？在下方分享給他們。（純屬分享，不含追蹤功能）。"},
  share_mgr_txt:    {en:"Team performance will be processed and sent. Enter your details to get a personalized tracking link.", id:"Kinerja tim akan diproses dan dikirim. Masukkan detail Anda untuk mendapatkan tautan khusus.", zh:"團隊表現將被處理並發送。輸入您的詳細資訊以獲取專屬追蹤連結。"},
  lbl_company:      {en:"Company / Organisation", id:"Perusahaan / Organisasi", zh:"公司 / 機構"},
  lbl_email:        {en:"Your email address", id:"Alamat email Anda", zh:"您的電子郵件地址"},
  btn_generate:     {en:"Generate Tracking Link", id:"Buat Tautan Pelacakan", zh:"生成追蹤連結"},
  thank_contrib:    {en:"Thank you for your contribution!", id:"Terima kasih atas kontribusi Anda!", zh:"感謝您的貢獻！"},
  next_action:      {en:"Next, do you want to...", id:"Selanjutnya, apakah Anda ingin...", zh:"接下來，您想要…"},
  link_generated_msg:{en:"Link generated! Your tracking code has been attached.", id:"Tautan dibuat! Kode pelacakan Anda telah dilampirkan.", zh:"連結已生成！您的追蹤碼已附加。"},
  scan_qr:          {en:"Scan QR Code", id:"Pindai Kode QR", zh:"掃描 QR 碼"},
  scan_track_qr:    {en:"Scan Trackable QR", id:"Pindai QR Pelacakan", zh:"掃描可追蹤的 QR 碼"},
  share_title:      {en:"Are you a Sales Manager?",id:"Apakah Anda seorang Manajer Penjualan?",zh:"您是銷售主管嗎？"},
  part_email:       {en:"Your Email (Required for Team Assessment)", id:"Email Anda (Wajib untuk Penilaian Tim)", zh:"您的電子郵件（團隊評估必填）"},
  part_email_ph:    {en:"participant@email.com", id:"peserta@email.com", zh:"participant@email.com"},

  // ============================================================
  // FUNNEL STAGE LABELS & DESCRIPTIONS
  // ============================================================
  st_prospecting:       {en:"Prospecting",id:"Prospecting",zh:"開發潛客"},
  st_prospecting_desc:  {en:"Finding potential customers",id:"Menemukan calon pelanggan potensial",zh:"尋找潛在客戶"},
  st_preapproach:       {en:"Pre-approach",id:"Pra-Pendekatan",zh:"接觸前準備"},
  st_preapproach_desc:  {en:"Researching before contact",id:"Riset sebelum kontak pertama",zh:"聯繫前的調查研究"},
  st_needs:             {en:"Needs Analysis",id:"Analisis Kebutuhan",zh:"需求分析"},
  st_needs_desc:        {en:"Discovering pain points",id:"Menemukan titik masalah pelanggan",zh:"發掘客戶痛點"},
  st_presentation:      {en:"Presentation",id:"Presentasi",zh:"產品展示"},
  st_presentation_desc: {en:"Showing your solution",id:"Menunjukkan solusi Anda",zh:"展示您的解決方案"},
  st_objections:        {en:"Objections",id:"Penanganan Keberatan",zh:"處理異議"},
  st_objections_desc:   {en:"Handling concerns",id:"Menangani kekhawatiran pelanggan",zh:"回應客戶顧慮"},
  st_closing:           {en:"Closing",id:"Penutupan",zh:"成交"},
  st_closing_desc:      {en:"Securing agreement",id:"Mengamankan kesepakatan",zh:"達成協議"},
  st_followup:          {en:"Follow-up",id:"Tindak Lanjut",zh:"售後跟進"},
  st_followup_desc:     {en:"Maintaining relationship",id:"Menjaga hubungan pelanggan",zh:"維繫客戶關係"},

  // ============================================================
  // PHASE 1 EXPLANATIONS
  // ============================================================
  expl_prospecting:  {en:"Initial outreach \u2014 finding and contacting potential customers.",id:"Penjangkauan awal \u2014 menemukan dan menghubungi calon pelanggan potensial.",zh:"初步接觸——尋找並聯繫潛在客戶。"},
  expl_preapproach:  {en:"Researching the prospect before making contact.",id:"Meneliti prospek sebelum melakukan kontak.",zh:"在接觸前對潛在客戶進行調查研究。"},
  expl_needs:        {en:"Asking questions to discover pain points and goals.",id:"Mengajukan pertanyaan untuk mengungkap titik masalah dan tujuan pelanggan.",zh:"透過提問了解客戶的痛點與目標。"},
  expl_presentation: {en:"Showing how your solution addresses identified needs.",id:"Menunjukkan bagaimana solusi Anda mengatasi kebutuhan yang teridentifikasi.",zh:"展示您的解決方案如何滿足客戶的具體需求。"},
  expl_objections:   {en:"Addressing customer concerns constructively.",id:"Menangani kekhawatiran pelanggan secara konstruktif.",zh:"以建設性的方式回應客戶的顧慮。"},
  expl_closing:      {en:"Asking for the commitment and finalizing the deal.",id:"Meminta komitmen dan menyelesaikan transaksi.",zh:"請求承諾並完成交易。"},
  expl_followup:     {en:"Maintaining the relationship after the sale.",id:"Menjaga hubungan setelah penjualan.",zh:"在成交後持續維繫客戶關係。"},

  // ============================================================
  // PHASE 1 TUTORIAL
  // ============================================================
  p1_tut1_title: {en:"Welcome, Sales Trainee!",id:"Selamat Datang, Trainee Penjualan!",zh:"歡迎，銷售學員！"},
  p1_tut1_text:  {en:"Your manager prepared scenario cards from real sales situations. Sort each into the correct Sales Funnel stage.",id:"Manajer Anda menyiapkan kartu skenario dari situasi penjualan nyata. Masukkan setiap kartu ke tahap Corong Penjualan yang tepat.",zh:"您的主管準備了來自真實銷售情境的案例卡片。請將每張卡片放入正確的銷售漏斗階段。"},
  p1_tut2_title: {en:"How to Play",id:"Cara Bermain",zh:"遊戲說明"},
  p1_tut2_text:  {en:"1. Draw a card from the deck\n2. Read the scenario\n3. Select the correct funnel stage\n4. Earn a Lead Token for each correct answer!",id:"1. Ambil kartu dari tumpukan\n2. Baca skenario\n3. Pilih tahap corong yang tepat\n4. Dapatkan Lead Token untuk setiap jawaban benar!",zh:"1. 從牌堆抽一張牌\n2. 閱讀情境說明\n3. 選擇正確的漏斗階段\n4. 每答對一題可獲得一枚潛客代幣！"},
  p1_tut3_title: {en:"The Sales Funnel",id:"Corong Penjualan",zh:"銷售漏斗"},
  p1_tut3_text:  {en:"7 stages from Prospecting (top) to Follow-up (bottom). Each card belongs to exactly one stage. Good luck!",id:"7 tahap dari Prospecting (atas) hingga Tindak Lanjut (bawah). Setiap kartu termasuk dalam satu tahap. Semoga berhasil!",zh:"從開發潛客（頂部）到售後跟進（底部）共7個階段。每張卡片對應一個唯一階段。祝您好運！"},
  lets_play:     {en:"Let\u2019s Play!",id:"Ayo Bermain!",zh:"開始吧！"},

  // ============================================================
  // PHASE 1 UI
  // ============================================================
  draw:            {en:"DRAW",id:"AMBIL",zh:"抽牌"},
  left:            {en:"left",id:"tersisa",zh:"剩餘"},
  lead_tokens:     {en:"LEAD TOKENS",id:"LEAD TOKEN",zh:"潛客代幣"},
  sales_funnel:    {en:"SALES FUNNEL",id:"CORONG PENJUALAN",zh:"銷售漏斗"},
  draw_to_begin:   {en:"Draw a card to begin",id:"Ambil kartu untuk mulai",zh:"抽一張牌開始"},
  select_stage:    {en:"Select the correct stage",id:"Pilih tahap yang tepat",zh:"選擇正確的階段"},
  drag_or_tap:     {en:"Drag card or tap stage to assign",id:"Geser kartu atau ketuk tahap untuk menilai",zh:"拖曳卡片或點擊階段進行分類"},
  place_card:      {en:"Place Card \u2192",id:"Tempatkan Kartu \u2192",zh:"放置卡片 \u2192"},
  lead_token_plus: {en:"+1 Lead Token!",id:"+1 Lead Token!",zh:"+1 潛客代幣！"},
  not_quite:       {en:"Not quite",id:"Kurang tepat",zh:"不太對"},
  next_card:       {en:"Next Card \u2192",id:"Kartu Berikutnya \u2192",zh:"下一張卡片 \u2192"},
  see_results:     {en:"See Results \u2192",id:"Lihat Hasil \u2192",zh:"查看結果 \u2192"},
  p1_complete:     {en:"Phase 1 Complete!",id:"Fase 1 Selesai!",zh:"第一階段完成！"},
  results:         {en:"Results",id:"Hasil",zh:"結果"},
  hint_label:      {en:"Hint:",id:"Petunjuk:",zh:"提示："},

  // ============================================================
  // PHASE 1 CARDS (10 cards)
  // ============================================================
  p1_c1_title: {en:"A Sudden Call",id:"Panggilan Mendadak",zh:"突如其來的電話"},
  p1_c1_text:  {en:"You find local businesses and begin cold calling: \u2018Hi, we help businesses like yours streamline their workflow. Available for a brief chat?\u2019",id:"Anda menemukan bisnis lokal dan mulai melakukan cold call: \u2018Hai, kami membantu bisnis seperti Anda memperlancar alur kerja. Apakah Anda tersedia untuk obrolan singkat?\u2019",zh:"您找到本地企業並開始進行陌生電話：「您好，我們協助像您這樣的企業優化工作流程。是否方便短暫交流？」"},
  p1_c1_hint:  {en:"First outreach \u2014 finding new potential customers.",id:"Penjangkauan pertama \u2014 menemukan calon pelanggan baru.",zh:"初步接觸——尋找新的潛在客戶。"},
  p1_c2_title: {en:"The Deep Dive",id:"Riset Mendalam",zh:"深入調查"},
  p1_c2_text:  {en:"\u201CI need to research the company \u2014 look up their page, study press releases, read reviews.\u201D",id:"\u201CSaya perlu meneliti perusahaan \u2014 melihat halaman mereka, mempelajari siaran pers, membaca ulasan.\u201D",zh:"「我需要研究這家公司——瀏覽他們的網站、研讀新聞稿、閱讀評論。」"},
  p1_c2_hint:  {en:"Preparing before making contact.",id:"Persiapan sebelum melakukan kontak.",zh:"在接觸前做好準備。"},
  p1_c3_title: {en:"Is this your problem?",id:"Apakah Ini Masalah Anda?",zh:"這是您的問題嗎？"},
  p1_c3_text:  {en:"You ask: \u2018Many companies in your industry struggle with CRM. Is that a challenge you\u2019re facing?\u2019",id:"Anda bertanya: \u2018Banyak perusahaan di industri Anda mengalami kesulitan dengan CRM. Apakah itu tantangan yang Anda hadapi?\u2019",zh:"您問道：「許多同業都在CRM方面遇到困難，這是您正在面對的挑戰嗎？」"},
  p1_c4_title: {en:"We have this...and this...",id:"Kami Punya Ini...dan Ini...",zh:"我們有這個……還有這個……"},
  p1_c4_text:  {en:"\u201COur software has ML algorithms, 256-bit encryption, API support...\u201D \u2014 \u201CUh, I\u2019m totally lost.\u201D",id:"\u201CPerangkat lunak kami memiliki algoritma ML, enkripsi 256-bit, dukungan API...\u201D \u2014 \u201CEh, saya benar-benar bingung.\u201D",zh:"「我們的軟體具備機器學習演算法、256位元加密、API支援……」——「呃，我完全聽不懂。」"},
  p1_c5_title: {en:"This is how it can help...",id:"Begini Cara Ini Bisa Membantu...",zh:"這是如何幫助您的……"},
  p1_c5_text:  {en:"After explaining a key feature: \u2018Does that sound helpful in your current workflow?\u2019",id:"Setelah menjelaskan fitur utama: \u2018Apakah itu terdengar membantu dalam alur kerja Anda saat ini?\u2019",zh:"在解釋一項關鍵功能後：「這對您目前的工作流程有幫助嗎？」"},
  p1_c6_title: {en:"Lukewarm Reception",id:"Sambutan Dingin",zh:"冷淡的反應"},
  p1_c6_text:  {en:"You\u2019ve finished your presentation, but the prospect just nods and avoids eye contact.",id:"Anda telah menyelesaikan presentasi, tetapi prospek hanya mengangguk dan menghindari kontak mata.",zh:"您已完成產品展示，但潛在客戶只是點頭，並避免與您對視。"},
  p1_c7_title: {en:"But I...",id:"Tapi Saya...",zh:"但是我……"},
  p1_c7_text:  {en:"\u2014 \u201CYour software is too expensive.\u201D\n\u201CI understand. Clients see full ROI within six months. Want a case study?\u201D",id:"\u2014 \u201CPerangkat lunak Anda terlalu mahal.\u201D\n\u201CSaya mengerti. Klien melihat ROI penuh dalam enam bulan. Mau melihat studi kasus?\u201D",zh:"——「您的軟體太貴了。」\n「我理解。客戶通常在六個月內就能看到完整的投資回報。想看案例研究嗎？」"},
  p1_c8_title: {en:"Looking Good?",id:"Kelihatannya Bagus?",zh:"看起來怎麼樣？"},
  p1_c8_text:  {en:"After addressing an implementation concern: \u2018Does that timeline fit your rollout plans?\u2019",id:"Setelah menangani kekhawatiran implementasi: \u2018Apakah jadwal itu sesuai dengan rencana peluncuran Anda?\u2019",zh:"在處理了一個實施顧慮後：「這個時程與您的部署計劃相符嗎？」"},
  p1_c9_title: {en:"Let\u2019s sign this...",id:"Mari Tanda Tangani...",zh:"我們來簽署……"},
  p1_c9_text:  {en:"\u2018Great! I\u2019ll just need your signature here to finalize the agreement.\u2019",id:"\u2018Bagus! Saya hanya perlu tanda tangan Anda di sini untuk menyelesaikan perjanjian.\u2019",zh:"「太好了！我只需要您在這裡簽名來完成協議。」"},
  p1_c10_title:{en:"How are you doing?",id:"Bagaimana Kabar Anda?",zh:"您最近怎麼樣？"},
  p1_c10_text: {en:"A week later: \u2018How is the team adapting? Any questions or additional training?\u2019",id:"Seminggu kemudian: \u2018Bagaimana tim beradaptasi? Ada pertanyaan atau pelatihan tambahan?\u2019",zh:"一週後：「團隊適應得如何？有任何問題或需要額外培訓嗎？」"},

  // ============================================================
  // PHASE 1 MENTOR MESSAGES
  // ============================================================
  mentor_1: {en:"Welcome! Sort these sales scenarios into the funnel. Draw your first card!",id:"Selamat datang! Urutkan skenario penjualan ini ke dalam corong. Ambil kartu pertama Anda!",zh:"歡迎！請將這些銷售情境分類到漏斗中。抽出您的第一張牌！"},
  mentor_2: {en:"Think about WHEN in the sales cycle this happens.",id:"Pikirkan KAPAN hal ini terjadi dalam siklus penjualan.",zh:"思考一下這件事在銷售週期中的「時間點」。"},
  mentor_3: {en:"The funnel goes from finding customers at top to keeping them at bottom.",id:"Corong bergerak dari menemukan pelanggan di atas hingga mempertahankan mereka di bawah.",zh:"漏斗從頂部的開發客戶，延伸至底部的留住客戶。"},
  mentor_4: {en:"Focus on what the salesperson is DOING \u2014 that reveals the stage.",id:"Fokus pada apa yang dilakukan penjual \u2014 itu mengungkap tahapannya.",zh:"專注於銷售人員正在「做什麼」——這能揭示所在的階段。"},
  mentor_5: {en:"Almost done! Finish strong!",id:"Hampir selesai! Selesaikan dengan kuat!",zh:"快完成了！堅持到底！"},

  // ============================================================
  // PHASE 2 UI
  // ============================================================
  p2_title:           {en:"Phase 2: Sales Roleplay",id:"Fase 2: Simulasi Penjualan",zh:"第二階段：銷售角色扮演"},
  p2_subtitle:        {en:"Your leads are in the funnel. Now convert them.",id:"Prospek Anda ada di corong. Sekarang konversikan mereka.",zh:"您的潛在客戶已進入漏斗。現在將他們轉化為成交。"},
  p2_rule1:           {en:"Event Cards (customer challenges) appear with Challenge Points (CP).",id:"Kartu Event (tantangan pelanggan) muncul dengan Poin Tantangan (CP).",zh:"事件卡（客戶挑戰）帶有挑戰點數（CP）出現。"},
  p2_rule2:           {en:"Your hand has Action Cards (sales tactics) with Power.",id:"Tangan Anda berisi Kartu Aksi (taktik penjualan) dengan Daya.",zh:"您的手牌包含帶有能量值的行動卡（銷售戰術）。"},
  p2_rule3:           {en:"Play an action card against an event. Power > CP = lead converted!",id:"Mainkan kartu aksi melawan sebuah event. Daya > CP = prospek berhasil dikonversi!",zh:"打出行動卡對抗事件卡。能量 > CP = 潛客成功轉化！"},
  p2_rule4:           {en:"Strategy bonus: matching tactic type to challenge gives +2 Power.",id:"Bonus strategi: mencocokkan jenis taktik dengan tantangan memberikan +2 Daya.",zh:"策略加成：將戰術類型與挑戰配對，可獲得 +2 能量。"},
  start_roleplay:     {en:"Start Roleplay",id:"Mulai Simulasi",zh:"開始角色扮演"},
  customer_challenges:{en:"Customer Challenges",id:"Tantangan Pelanggan",zh:"客戶挑戰"},
  your_hand:          {en:"Your Hand",id:"Kartu Anda",zh:"您的手牌"},
  select_action:      {en:"Select an action card from your hand",id:"Pilih kartu aksi dari tangan Anda",zh:"從手牌中選擇一張行動卡"},
  select_target:      {en:"Now select a challenge to play against",id:"Sekarang pilih tantangan yang ingin Anda hadapi",zh:"現在選擇一個要對抗的挑戰"},
  play_card:          {en:"Play Card",id:"Mainkan Kartu",zh:"打出卡片"},
  lead_converted:     {en:"Lead Converted!",id:"Prospek Berhasil Dikonversi!",zh:"潛客成功轉化！"},
  not_enough:         {en:"Not Enough Power",id:"Daya Tidak Cukup",zh:"能量不足"},
  strategy_match:     {en:"Strategy Match Bonus!",id:"Bonus Kecocokan Strategi!",zh:"策略配對加成！"},
  no_winning_move:    {en:"No Winning Move",id:"Tidak Ada Gerakan Menang",zh:"沒有制勝的出牌"},
  no_move_text:       {en:"None of your cards can beat the current challenges. Redraw your hand.",id:"Tidak ada kartu Anda yang bisa mengalahkan tantangan saat ini. Ambil ulang tangan Anda.",zh:"您手中沒有任何卡片能夠擊敗當前的挑戰。請重新抽牌。"},
  redraw_hand:        {en:"Redraw Hand",id:"Ambil Ulang Tangan",zh:"重新抽牌"},
  converted:          {en:"Converted",id:"Berhasil Dikonversi",zh:"已轉化"},
  failed:             {en:"Failed",id:"Gagal",zh:"失敗"},
  match_bonus:        {en:"Match Bonus",id:"Bonus Kecocokan",zh:"配對加成"},
  redraws:            {en:"Redraws",id:"Ambil Ulang",zh:"重抽次數"},
  p2_complete:        {en:"Phase 2 Complete!",id:"Fase 2 Selesai!",zh:"第二階段完成！"},
  play_by_play:       {en:"Play-by-Play",id:"Detail Permainan",zh:"逐場回顧"},
  phase2_btn:         {en:"Phase 2: Sales Roleplay \u2192",id:"Fase 2: Simulasi Penjualan \u2192",zh:"第二階段：銷售角色扮演 \u2192"},

  // ============================================================
  // PHASE 2 EVENT CARDS (10)
  // ============================================================
  e1_title:  {en:"Budget Freeze",id:"Pembekuan Anggaran",zh:"預算凍結"},
  e1_text:   {en:"You're at the final stages of the deal, but the CFO just announced a company-wide freeze on all new software spending until Q3. Your champion is apologetic but says their hands are tied.",id:"Anda berada di tahap akhir kesepakatan, tetapi CFO mengumumkan pembekuan pengeluaran perangkat lunak baru hingga Q3. Champion internal Anda meminta maaf tetapi mengatakan mereka tidak bisa berbuat apa-apa.",zh:"交易已進入最後階段，但財務長剛宣布全公司凍結所有新軟體支出直至第三季。您的內部支持者感到抱歉，但也無能為力。"},
  e2_title:  {en:"Tech Confusion",id:"Kebingungan Teknis",zh:"技術困惑"},
  e2_text:   {en:"During the technical deep dive, the CTO abruptly interrupts. 'Wait, our entire backend is built on legacy Oracle databases. I don't see how your cloud solution integrates without rewriting our entire architecture.'",id:"Selama sesi teknis mendalam, CTO tiba-tiba menyela. 'Tunggu, seluruh backend kami dibangun di atas database Oracle lama. Saya tidak melihat bagaimana solusi cloud Anda terintegrasi tanpa menulis ulang seluruh arsitektur kami.'",zh:"在深度技術研討會中，技術長突然打斷：「等等，我們的後端全建構在舊版Oracle資料庫上。我看不出你們的雲端解決方案要如何整合，難道要我們重寫整個架構？」"},
  e3_title:  {en:"Ghosted After Demo",id:"Dihantui Setelah Demo",zh:"展示後遭到冷遇"},
  e3_text:   {en:"Last week's demo went flawlessly. The team was nodding and asking great questions. But since then, you've sent two follow-up emails with the pricing proposal, and you've received complete radio silence.",id:"Demo minggu lalu berjalan sempurna. Tim mereka mengangguk dan banyak bertanya. Namun sejak itu, Anda telah mengirimkan dua email tindak lanjut beserta proposal harga, tetapi sama sekali tidak ada balasan.",zh:"上週的產品展示非常順利。團隊不斷點頭並提出很好的問題。但從那之後，您寄了兩封附上報價單的跟進信，卻如石沉大海，毫無音訊。"},
  e4_title:  {en:"Competitor Threat",id:"Ancaman Pesaing",zh:"競爭對手威脅"},
  e4_text:   {en:"The procurement manager pushes back: 'Look, we're evaluating [Competitor X] alongside you. Their platform does 80% of what yours does, but they are 30% cheaper. Why should we pay the premium?'",id:"Manajer pengadaan menolak: 'Dengar, kami juga mengevaluasi pesaing. Platform mereka mencakup 80% fitur Anda, tetapi 30% lebih murah. Mengapa kami harus membayar lebih mahal untuk penawaran Anda?'",zh:"採購經理施壓：「聽著，我們同時在評估競爭對手。他們的平台具備你們80%的功能，但價格便宜了30%。我們為什麼要為你們支付溢價？」"},
  e5_title:  {en:"Feature Gap",id:"Kesenjangan Fitur",zh:"功能缺口"},
  e5_text:   {en:"While showing the dashboard, the VP of Sales frowns. 'Wait... does this handle multi-currency invoicing automatically? Half our clients are in Europe. If it doesn't do that, this is a complete dealbreaker.'",id:"Saat menunjukkan dasbor, VP of Sales mengerutkan kening. 'Tunggu... apakah ini menangani penagihan multi-mata uang secara otomatis? Setengah klien kami ada di Eropa. Jika fitur ini tidak ada, kita batal.'",zh:"在展示儀表板時，業務副總皺起眉頭：「等等……這能自動處理多幣別發票嗎？我們一半的客戶在歐洲。如果沒有這個內建功能，這筆交易就免談了。」"},
  e6_title:  {en:"Stakeholder Block",id:"Hambatan Pemangku Kepentingan",zh:"利害關係人阻礙"},
  e6_text:   {en:"Your internal champion loves the product and wants to move forward. However, the VP of Finance is blocking the signature, demanding extensive due diligence and questioning the overall business impact.",id:"Champion internal menyukai produk Anda. Namun, VP Keuangan memblokir penandatanganan, meminta due diligence ekstensif dan mempertanyakan dampak bisnis secara keseluruhan dari pembelian tersebut.",zh:"您的內部支持者很喜歡這個產品並希望推進。然而，財務副總卻拒絕簽字，要求進行廣泛的盡職調查，並質疑這項採購對整體業務的影響。"},
  e7_title:  {en:"Needs Unclear",id:"Kebutuhan Tidak Jelas",zh:"需求不明確"},
  e7_text:   {en:"The prospect is clearly frustrated with their workflow. 'We just need something better than these chaotic spreadsheets,' they say, but they struggle to articulate exactly what specific metrics they are trying to improve.",id:"Prospek jelas frustrasi dengan alur kerja mereka. 'Kami butuh sesuatu yang lebih baik daripada spreadsheet kacau ini,' tetapi mereka kesulitan menjelaskan metrik atau hasil spesifik apa yang ingin mereka capai.",zh:"潛在客戶對目前的工作流程感到沮喪。「我們就是需要一個比這些混亂的試算表更好的工具，」但他們說不清楚到底想改善哪些具體的指標或結果。"},
  e8_title:  {en:"Price Pushback",id:"Penolakan Harga",zh:"價格抗拒"},
  e8_text:   {en:"The buyer leans back in their chair. '$50k a year is completely out of the question for this department. Our maximum budget allocation is $30k. If you can meet that number, we can sign today.'",id:"Pembeli bersandar di kursi mereka. '$50k per tahun benar-benar tidak mungkin. Anggaran maksimal kami adalah $30k. Jika Anda bisa memenuhi angka tersebut, kami bisa tanda tangan hari ini. Jika tidak, batal.'",zh:"買方靠向椅背：「$5萬一年的價格對這個部門來說根本不可能。我們最高的預算上限是$3萬。如果你能達到這個數字，我們今天就簽。否則只能作罷。」"},
  e9_title:  {en:"Stalled Deal",id:"Transaksi Macet",zh:"停滯的交易"},
  e9_text:   {en:"You sent the final contract over three weeks ago. Every time you ask for an update, the legal team says it is still 'under review in the queue.' You're risking the deal slipping into the next quarter.",id:"Anda mengirimkan kontrak akhir tiga minggu lalu. Setiap kali ditanya, tim hukum mengatakan masih 'dalam antrean peninjauan'. Anda berisiko kehilangan kesepakatan ini untuk kuartal fiskal berikutnya.",zh:"您三週前就已寄出最終合約。每次您詢問進度時，法務團隊都說還在「排隊審查中」。這筆交易面臨延遲到下個季度的風險。"},
  e10_title: {en:"Wrong Persona",id:"Persona Salah",zh:"對象不對"},
  e10_text:  {en:"Twenty minutes into your discovery call, you ask about the team's purchasing timeline. The prospect nervously laughs, 'Oh, I'm just an intern assigned to gather basic market research. I don't make decisions.'",id:"Dua puluh menit dalam sesi discovery, Anda bertanya tentang jadwal pembelian. Prospek tertawa gugup, 'Oh, saya hanya pegawai magang untuk mengumpulkan riset pasar dasar. Saya tidak membuat keputusan.'",zh:"在需求探索會議進行了20分鐘後，您詢問採購時程。對方尷尬地笑了笑：「喔，我只是一名被指派來做基礎市場研究的實習生，其實我沒有任何決策權。」"},

  // ============================================================
  // PHASE 2 ACTION CARDS (15: title, text, tip each)
  // ============================================================
  a1_title:  {en:"ROI Calculator",id:"Kalkulator ROI",zh:"投資回報計算器"},
  a1_text:   {en:"Share a customized cost-benefit analysis proving a 6-month payback period to justify the initial software expenditure.",id:"Bagikan analisis biaya-manfaat khusus yang membuktikan periode pengembalian modal 6 bulan untuk menjustifikasi pengeluaran perangkat lunak.",zh:"分享客製化的成本效益分析，證明能在6個月內回收成本，以合理化初期的軟體支出。"},
  a1_tip:    {en:"Best against budget objections.",id:"Terbaik untuk keberatan anggaran.",zh:"最適合應對預算異議。"},
  a2_title:  {en:"Case Study",id:"Studi Kasus",zh:"案例研究"},
  a2_text:   {en:"Present a detailed success story highlighting how you helped a direct competitor overcome the exact same operational bottlenecks.",id:"Sajikan kisah sukses terperinci yang menyoroti bagaimana Anda membantu pesaing langsung mengatasi kendala operasional yang persis sama.",zh:"提供一份詳細的成功案例，強調您如何協助他們的直接競爭對手克服完全相同的營運瓶頸。"},
  a2_tip:    {en:"Builds trust against skepticism.",id:"Membangun kepercayaan terhadap skeptisisme.",zh:"有效建立信任，化解懷疑。"},
  a3_title:  {en:"Live Demo",id:"Demo Langsung",zh:"現場演示"},
  a3_text:   {en:"Launch a hands-on, live sandbox environment customized to completely mirror the client's specific daily workflows.",id:"Luncurkan lingkungan sandbox langsung yang disesuaikan untuk sepenuhnya mencerminkan alur kerja harian spesifik klien.",zh:"啟動一個客製化的實作沙盒環境，完全模擬客戶特定的日常工作流程。"},
  a3_tip:    {en:"Powerful when prospect needs proof.",id:"Kuat ketika prospek membutuhkan bukti.",zh:"當潛在客戶需要實際證明時效果最佳。"},
  a4_title:  {en:"Discovery Questions",id:"Pertanyaan Discovery",zh:"探索性問題"},
  a4_text:   {en:"Politely probe deeper into their processes: 'If you had a magic wand, what exactly does the ideal state look like for your team's productivity?'",id:"Gali lebih dalam dengan sopan: 'Jika Anda memiliki tongkat ajaib, seperti apa tepatnya kondisi ideal untuk produktivitas tim Anda?'",zh:"禮貌地深入探究他們的流程：「如果您有一根魔杖，您團隊生產力的理想狀態具體是什麼樣子？」"},
  a4_tip:    {en:"Finds real pain points.",id:"Menemukan titik masalah nyata.",zh:"找出真正的痛點。"},
  a5_title:  {en:"Executive Sponsor",id:"Sponsor Eksekutif",zh:"高管支持"},
  a5_text:   {en:"Bring your VP or C-level executive into the conversation to speak peer-to-peer with their leadership and create strategic alignment.",id:"Ajak VP atau eksekutif C-level Anda untuk berbicara setara dengan kepemimpinan mereka dan menciptakan keselarasan strategis.",zh:"邀請您的副總或C級主管參與對話，與他們的領導層進行對等交流，建立戰略共識。"},
  a5_tip:    {en:"Effective for stalled executive deals.",id:"Efektif untuk transaksi eksekutif yang macet.",zh:"有效應對高層決策停滯的情況。"},
  a6_title:  {en:"Follow-up Sequence",id:"Rangkaian Tindak Lanjut",zh:"跟進序列"},
  a6_text:   {en:"Deploy a personalized 3-touch cadence: a strong value recap, an attached relevant case study, and a completely frictionless calendar link.",id:"Terapkan urutan 3 tahapan: rekap nilai yang kuat, studi kasus yang relevan, dan tautan penetapan kalender yang sangat mudah.",zh:"執行個性化的三步跟進：強而有力的價值回顧、附上相關案例研究，以及一個便利的日曆預約連結。"},
  a6_tip:    {en:"Re-engages quiet prospects.",id:"Mengaktifkan kembali prospek yang diam.",zh:"重新啟動沉默的潛在客戶。"},
  a7_title:  {en:"Competitive Battlecard",id:"Kartu Pertempuran Kompetitif",zh:"競爭比較卡"},
  a7_text:   {en:"Bring out a feature-by-feature comparison document proving definitively where your platform scales and performs better than competitors.",id:"Keluarkan dokumen perbandingan fitur yang membuktikan secara meyakinkan di mana platform Anda memiliki skala dan kinerja yang lebih baik.",zh:"拿出逐項功能的對比文件，確鑿地證明您的平台在擴展性和效能上優於競爭對手。"},
  a7_tip:    {en:"Strong counter to competitor threats.",id:"Penangkal kuat untuk ancaman pesaing.",zh:"有效反制競爭對手威脅。"},
  a8_title:  {en:"Technical Deep Dive",id:"Sesi Teknis Mendalam",zh:"深度技術研討"},
  a8_text:   {en:"Bring in a senior solutions engineer to securely diagram out the exact API integrations and architectural data flows.",id:"Bawa insinyur solusi senior untuk memetakan integrasi API dan alur data arsitektur secara mendetail dan dari segi keamanan.",zh:"邀請資深解決方案工程師，詳細畫出確切的API整合方式與架構資料安全流。"},
  a8_tip:    {en:"Resolves technical concerns.",id:"Menyelesaikan kekhawatiran teknis.",zh:"化解技術疑慮。"},
  a9_title:  {en:"Mutual Action Plan",id:"Rencana Aksi Bersama",zh:"共同行動計劃"},
  a9_text:   {en:"Propose a co-created timeline outlining exact implementation milestones, internal responsibilities, and a target deal close date.",id:"Usulkan garis waktu kolaboratif yang menguraikan tonggak implementasi yang tepat, tanggung jawab internal, dan target tanggal penutupan.",zh:"提出一個共同制定的時程表，概述確切的實施里程碑、內部責任以及目標成交日期。"},
  a9_tip:    {en:"Creates shared accountability.",id:"Menciptakan akuntabilitas bersama.",zh:"建立共同責任感。"},
  a10_title: {en:"Pain Amplification",id:"Amplifikasi Masalah",zh:"問題放大"},
  a10_text:  {en:"Ask the hard question: 'If this workflow isn’t fixed in 6 months, how much revenue will your department continue to bleed?'",id:"Ajukan pertanyaan sulit: 'Jika alur kerja ini tidak diperbaiki dalam 6 bulan, berapa banyak pendapatan yang akan terus hilang?'",zh:"提出尖銳的問題：「如果這個工作流程在6個月內沒有解決，你們部門還會繼續流失多少營收？」"},
  a10_tip:   {en:"Raises urgency.",id:"Meningkatkan urgensi.",zh:"提升緊迫感。"},
  a11_title: {en:"Trial Offer",id:"Penawaran Uji Coba",zh:"試用方案"},
  a11_text:  {en:"Lower their perceived risk: 'Let me set up a 14-day zero-commitment pilot sandbox so your core team can pressure-test the software.'",id:"Turunkan risiko yang diantisipasi: 'Izinkan saya menyiapkan sandbox pilot 14 hari tanpa komitmen agar tim uji dapat memeriksa perangkat lunak ini.'",zh:"降低他們的預期風險：「讓我為您設定一個為期14天、無承諾的試用沙盒，讓核心團隊進行軟體壓力測試。」"},
  a11_tip:   {en:"Lowers risk for hesitant prospects.",id:"Menurunkan risiko untuk prospek yang ragu.",zh:"降低猶豫不決的潛在客戶的風險。"},
  a12_title: {en:"Reframe Value",id:"Reframing Nilai",zh:"重構價值"},
  a12_text:  {en:"Shift the perspective from pure cost to investment: '$4,100 per month is less than half the fully-loaded cost of a single new junior hire.'",id:"Ubah perspektif dari biaya menjadi investasi: '$4.100 per bulan itu kurang dari separuh biaya total mempekerjakan satu karyawan muda baru.'",zh:"將單純的成本視角轉向投資：「每月$4,100——這還不到聘用一名初階新員工總成本的一半。」"},
  a12_tip:   {en:"Shifts cost to investment.",id:"Mengubah biaya menjadi investasi.",zh:"將成本轉化為投資思維。"},
  a13_title: {en:"Warm Check-in",id:"Cek-in Hangat",zh:"親切跟進"},
  a13_text:  {en:"Send an authentic, pressure-free message: 'Just sharing this new Gartner industry report. Thought of your team specifically on page 12.'",id:"Kirim pesan autentik tanpa tekanan: 'Hanya membagikan laporan industri Gartner baru ini. Langsung teringat tim Anda khususnya di halaman 12.'",zh:"發送真誠、無壓力的訊息：「跟您分享這份最新的Gartner產業報告。讀到第12頁時特別想到了你們團隊。」"},
  a13_tip:   {en:"Adds value without pushing.",id:"Menambah nilai tanpa menekan.",zh:"提供價值而不施加壓力。"},
  a14_title: {en:"Needs Summary",id:"Ringkasan Kebutuhan",zh:"需求摘要"},
  a14_text:  {en:"Demonstrate active listening and build alignment: 'So I’m hearing X is your biggest bottleneck, causing Y. Did I capture the situation accurately?'",id:"Tunjukkan pendengaran aktif: 'Jadi saya mendengar X adalah hambatan terbesar Anda, yang menyebabkan Y. Apakah saya menangkap situasinya dengan akurat?'",zh:"展現積極傾聽並建立共識：「所以我聽到X是你們最大的瓶頸，並導致了Y。我有準確理解這個情況嗎？」"},
  a14_tip:   {en:"Shows active listening.",id:"Menunjukkan kemampuan mendengarkan aktif.",zh:"展現積極傾聽的能力。"},
  a15_title: {en:"Whiteboard Session",id:"Sesi Papan Tulis",zh:"白板工作坊"},
  a15_text:  {en:"Open a collaborative board to visually map their tangled current process side-by-side against the streamlined future state.",id:"Buka papan kolaboratif untuk memetakan secara visual proses mereka saat ini secara berdampingan dengan keadaan masa depan yang disederhanakan.",zh:"開啟協作白板，將他們目前雜亂的流程與簡化後的未來狀態進行並排視覺化對比。"},
  a15_tip:   {en:"Makes value gap visual.",id:"Membuat kesenjangan nilai terlihat jelas.",zh:"將價值差距視覺化呈現。"},

  // ============================================================
  // CONTROL SLIDE: SHARED UI LABELS
  // ============================================================
  ctrl_lbl_def:       {en:"Definition",id:"Definisi",zh:"定義"},
  ctrl_lbl_act:       {en:"Key Activities",id:"Kegiatan Utama",zh:"關鍵活動"},
  ctrl_lbl_ex:        {en:"\u{1F4D6} Example",id:"\u{1F4D6} Contoh",zh:"\u{1F4D6} 範例"},
  ctrl_lbl_analysis:  {en:"Analysis:",id:"Analisis:",zh:"分析："},
  ctrl_lbl_mistake:   {en:"\u26A0\uFE0F Common Mistake",id:"\u26A0\uFE0F Kesalahan Umum",zh:"\u26A0\uFE0F 常見錯誤"},
  ctrl_lbl_rw:        {en:"\u{1F30D} Real-World Application",id:"\u{1F30D} Penerapan Nyata",zh:"\u{1F30D} 現實應用"},
  ctrl_lbl_situation: {en:"Situation",id:"Situasi",zh:"情境"},
  ctrl_lbl_lesson:    {en:"\u{1F4A1} Key Lesson",id:"\u{1F4A1} Pelajaran Utama",zh:"\u{1F4A1} 關鍵教訓"},
  ctrl_lbl_scenario:  {en:"Scenario",id:"Skenario",zh:"情境案例"},

  // ============================================================
  // CONTROL SLIDE: INTRO
  // ============================================================
  ctrl_intro_h:       {en:"The Professional Sales Process",id:"Proses Penjualan Profesional",zh:"專業銷售流程"},
  ctrl_intro_p:       {en:"Sales is not about pushing products \u2014 it\u2019s a structured process for understanding customer needs and delivering value.",id:"Penjualan bukan tentang memaksakan produk \u2014 ini adalah proses terstruktur untuk memahami kebutuhan pelanggan dan memberikan nilai.",zh:"銷售不是強行推銷產品——而是一套理解客戶需求並傳遞價值的結構化流程。"},
  ctrl_intro_callout: {en:"The 7 Stages of Selling provide a framework used by professionals worldwide.",id:"7 Tahap Penjualan memberikan kerangka yang digunakan oleh para profesional di seluruh dunia.",zh:"7大銷售階段提供了全球銷售專業人士所使用的通用框架。"},

  // ============================================================
  // CONTROL SLIDE: STAGE — PROSPECTING
  // ============================================================
  ctrl_prospecting_def:  {en:"Prospecting is the process of identifying and reaching out to potential customers who may benefit from your product or service. It is the foundation of the sales pipeline.",id:"Prospecting adalah proses mengidentifikasi dan menjangkau calon pelanggan yang mungkin mendapat manfaat dari produk atau layanan Anda. Ini adalah fondasi dari pipeline penjualan.",zh:"開發潛客是識別並聯繫可能受益於您產品或服務的潛在客戶的過程，是銷售管道的基礎。"},
  ctrl_prospecting_act1: {en:"Cold calling businesses that fit your ideal customer profile",id:"Cold calling bisnis yang sesuai dengan profil pelanggan ideal Anda",zh:"向符合理想客戶輪廓的企業進行陌生開發電話"},
  ctrl_prospecting_act2: {en:"Networking at industry events and on LinkedIn",id:"Networking di acara industri dan di LinkedIn",zh:"在行業活動及LinkedIn上進行社交拓展"},
  ctrl_prospecting_act3: {en:"Asking existing clients for referrals",id:"Meminta referral dari klien yang sudah ada",zh:"向現有客戶請求轉介紹"},
  ctrl_prospecting_act4: {en:"Researching industry directories and company databases",id:"Meneliti direktori industri dan basis data perusahaan",zh:"研究行業名錄和公司資料庫"},
  ctrl_prospecting_es:   {en:"You\u2019re a SaaS salesperson. You find local businesses matching your ideal customer profile and begin calling.",id:"Anda seorang penjual SaaS. Anda menemukan bisnis lokal yang sesuai dengan profil pelanggan ideal dan mulai menelepon.",zh:"您是一位SaaS銷售人員。您找到符合理想客戶輪廓的本地企業並開始致電。"},
  ctrl_prospecting_ed:   {en:"\u201CHi, we help businesses like yours streamline their workflow. Are you available for a brief chat?\u201D",id:"\u201CHai, kami membantu bisnis seperti Anda memperlancar alur kerja. Apakah Anda tersedia untuk obrolan singkat?\u201D",zh:"「您好，我們協助像您這樣的企業優化工作流程。是否方便短暫交流？」"},
  ctrl_prospecting_ea:   {en:"The salesperson identified a target and initiated contact with a value-focused opening \u2014 not a hard sell.",id:"Penjual mengidentifikasi target dan memulai kontak dengan pembuka yang berfokus pada nilai \u2014 bukan penjualan keras.",zh:"銷售人員識別目標並以聚焦於價值的開場建立聯繫——而非強行推銷。"},
  ctrl_prospecting_mi:   {en:"Jumping straight into a sales pitch without qualifying whether the prospect has a real need. The goal is to start a conversation, not close a deal.",id:"Langsung melakukan pitch penjualan tanpa mengkualifikasi apakah prospek benar-benar memiliki kebutuhan. Tujuannya adalah memulai percakapan, bukan menutup transaksi.",zh:"在未確認潛在客戶是否有真實需求的情況下，直接進入銷售推銷。目標是開啟對話，而非立即成交。"},
  ctrl_prospecting_rw:   {en:"A commercial real estate agent identifies growing tech companies by monitoring startup funding news, then reaches out before they start searching.",id:"Seorang agen properti komersial mengidentifikasi perusahaan teknologi yang berkembang dengan memantau berita pendanaan startup, lalu menghubungi mereka sebelum mereka mulai mencari.",zh:"一位商業地產仲介透過追蹤新創融資新聞來識別快速成長的科技公司，並在他們開始尋找辦公室前率先聯繫。"},

  // ============================================================
  // CONTROL SLIDE: STAGE — PRE-APPROACH
  // ============================================================
  ctrl_preapproach_def:  {en:"Pre-approach involves researching your prospect thoroughly before making contact. This preparation allows you to tailor your conversation and demonstrate professionalism.",id:"Pra-Pendekatan melibatkan penelitian menyeluruh tentang prospek Anda sebelum melakukan kontak. Persiapan ini memungkinkan Anda menyesuaikan percakapan dan menunjukkan profesionalisme.",zh:"接觸前準備涉及在建立聯繫前對潛在客戶進行深入研究，讓您能夠量身定制對話並展現專業形象。"},
  ctrl_preapproach_act1: {en:"Reviewing the company website, press releases, and annual reports",id:"Meninjau situs web perusahaan, siaran pers, dan laporan tahunan",zh:"研讀公司網站、新聞稿和年度報告"},
  ctrl_preapproach_act2: {en:"Studying the prospect\u2019s LinkedIn profile and recent activity",id:"Mempelajari profil LinkedIn dan aktivitas terbaru prospek",zh:"研究潛在客戶的LinkedIn個人資料及近期動態"},
  ctrl_preapproach_act3: {en:"Understanding their industry challenges and competitive landscape",id:"Memahami tantangan industri dan lanskap kompetitif mereka",zh:"了解其行業挑戰和競爭格局"},
  ctrl_preapproach_act4: {en:"Identifying key decision-makers and organizational structure",id:"Mengidentifikasi pengambil keputusan utama dan struktur organisasi",zh:"識別關鍵決策者和組織架構"},
  ctrl_preapproach_es:   {en:"Before calling a prospect, you research their company thoroughly.",id:"Sebelum menelepon seorang prospek, Anda meneliti perusahaan mereka secara menyeluruh.",zh:"在致電潛在客戶之前，您對其公司進行了深入研究。"},
  ctrl_preapproach_ed:   {en:"\u201CI need to look up the company page, study their press releases, and read their reviews to understand what they might need.\u201D",id:"\u201CSaya perlu melihat halaman perusahaan, mempelajari siaran pers mereka, dan membaca ulasan mereka untuk memahami apa yang mungkin mereka butuhkan.\u201D",zh:"「我需要瀏覽公司網頁、研讀新聞稿、閱讀評論，以了解他們可能的需求。」"},
  ctrl_preapproach_ea:   {en:"A well-prepared salesperson walks into every conversation already knowing the prospect\u2019s industry, size, recent news, and likely pain points.",id:"Penjual yang siap dengan baik memasuki setiap percakapan dengan sudah mengetahui industri, ukuran, berita terbaru, dan kemungkinan masalah prospek.",zh:"準備充分的銷售人員在進入每次對話時，已對潛在客戶的行業、規模、近期動態及可能的痛點了然於胸。"},
  ctrl_preapproach_mi:   {en:"Making generic pitches because you didn\u2019t take 15 minutes to research the company. Prospects can tell instantly when you haven\u2019t done your homework.",id:"Melakukan pitch generik karena Anda tidak meluangkan 15 menit untuk meneliti perusahaan. Prospek langsung bisa merasakan ketika Anda belum melakukan pekerjaan rumah Anda.",zh:"因為沒有花15分鐘研究公司而進行千篇一律的推銷。潛在客戶能立刻感覺到您沒有做好功課。"},
  ctrl_preapproach_rw:   {en:"A software salesperson notices a prospect just posted a job listing for \u2018CRM Administrator\u2019 \u2014 indicating they\u2019re actively investing in CRM. This becomes the opening angle.",id:"Seorang penjual software melihat prospek baru saja memposting lowongan untuk \u2018Administrator CRM\u2019 \u2014 menunjukkan mereka sedang aktif berinvestasi dalam CRM. Ini menjadi sudut pendekatan pembuka.",zh:"一位軟體銷售人員注意到潛在客戶剛發布了「CRM管理員」的職位——這表明他們正在積極投資CRM。這成為了開場切入的最佳角度。"},

  // ============================================================
  // CONTROL SLIDE: STAGE — NEEDS ANALYSIS
  // ============================================================
  ctrl_needs_def:  {en:"Needs Analysis is the process of discovering what the customer truly needs through strategic questioning and active listening. The goal is to diagnose the gap between current state and desired state.",id:"Analisis Kebutuhan adalah proses menemukan apa yang benar-benar dibutuhkan pelanggan melalui pertanyaan strategis dan mendengarkan aktif. Tujuannya adalah mendiagnosis kesenjangan antara keadaan saat ini dan keadaan yang diinginkan.",zh:"需求分析是透過策略性提問和積極傾聽，探索客戶真實需求的過程。目標是診斷出現狀與理想狀態之間的差距。"},
  ctrl_needs_act1: {en:"Asking open-ended questions: \u2018What challenges are you facing with\u2026?\u2019",id:"Mengajukan pertanyaan terbuka: \u2018Tantangan apa yang Anda hadapi dengan...?\u2019",zh:"提出開放式問題：「您在……方面面臨哪些挑戰？」"},
  ctrl_needs_act2: {en:"Using probing follow-ups: \u2018Tell me more about that\u2026\u2019",id:"Menggunakan pertanyaan lanjutan: \u2018Ceritakan lebih lanjut tentang itu...\u2019",zh:"使用追問技巧：「能詳細說說嗎……」"},
  ctrl_needs_act3: {en:"Active listening \u2014 paraphrasing back what you heard",id:"Mendengarkan aktif \u2014 memparafrasakan apa yang Anda dengar",zh:"積極傾聽——複述您所聽到的內容"},
  ctrl_needs_act4: {en:"Identifying pain points, desired outcomes, and decision criteria",id:"Mengidentifikasi titik masalah, hasil yang diinginkan, dan kriteria keputusan",zh:"識別痛點、期望結果和決策標準"},
  ctrl_needs_es:   {en:"You start a conversation with a prospect in the CRM industry.",id:"Anda memulai percakapan dengan prospek di industri CRM.",zh:"您開始與CRM行業的潛在客戶展開對話。"},
  ctrl_needs_ed:   {en:"\u201CI\u2019ve noticed many companies in your industry struggle with CRM. Is that a challenge you\u2019re facing, and how are you currently addressing it?\u201D",id:"\u201CSaya perhatikan banyak perusahaan di industri Anda mengalami kesulitan dengan CRM. Apakah itu tantangan yang Anda hadapi, dan bagaimana Anda saat ini mengatasinya?\u201D",zh:"「我注意到您行業中許多公司都在CRM方面遇到困難。這是您正面臨的挑戰嗎？您目前是如何處理的？」"},
  ctrl_needs_ea:   {en:"This is a diagnostic question, not a sales pitch. The salesperson is trying to understand the problem before offering any solution.",id:"Ini adalah pertanyaan diagnostik, bukan pitch penjualan. Penjual mencoba memahami masalah sebelum menawarkan solusi apapun.",zh:"這是一個診斷性問題，而非銷售推銷。銷售人員在提供任何解決方案之前，先嘗試理解問題所在。"},
  ctrl_needs_mi:   {en:"Assuming you know what the customer needs. Even if you\u2019ve sold to 100 similar companies, each situation is unique. Ask, don\u2019t assume.",id:"Mengasumsikan Anda tahu apa yang dibutuhkan pelanggan. Meskipun Anda sudah menjual kepada 100 perusahaan serupa, setiap situasi adalah unik. Tanyakan, jangan asumsikan.",zh:"自以為知道客戶需要什麼。即使您已向100家類似公司銷售過，每種情況都是獨特的。要提問，不要假設。"},
  ctrl_needs_rw:   {en:"A financial advisor spends the entire first meeting asking about goals, fears, and family \u2014 without once mentioning any products.",id:"Seorang penasihat keuangan menghabiskan seluruh pertemuan pertama untuk bertanya tentang tujuan, ketakutan, dan keluarga \u2014 tanpa sekalipun menyebutkan produk apapun.",zh:"一位財務顧問將整個首次會面用於詢問目標、顧慮和家庭狀況——一次也沒有提及任何產品。"},

  // ============================================================
  // CONTROL SLIDE: STAGE — PRESENTATION
  // ============================================================
  ctrl_presentation_def:  {en:"The Presentation stage is where you demonstrate how your solution specifically addresses the customer\u2019s needs. It should feel like a conversation, not a monologue.",id:"Tahap Presentasi adalah saat Anda menunjukkan bagaimana solusi Anda secara khusus menangani kebutuhan pelanggan. Ini seharusnya terasa seperti percakapan, bukan monolog.",zh:"展示階段是向客戶呈現您的解決方案如何針對性地滿足其需求的時刻，應像一場對話，而非獨角戲。"},
  ctrl_presentation_act1: {en:"Connecting each feature to a specific customer pain point",id:"Menghubungkan setiap fitur dengan titik masalah spesifik pelanggan",zh:"將每項功能與客戶的具體痛點相連結"},
  ctrl_presentation_act2: {en:"Using clear, jargon-free language",id:"Menggunakan bahasa yang jelas dan bebas jargon",zh:"使用清晰、無術語的語言"},
  ctrl_presentation_act3: {en:"Checking for understanding: \u2018Does that make sense?\u2019",id:"Memeriksa pemahaman: \u2018Apakah itu masuk akal?\u2019",zh:"確認理解程度：「這樣說清楚嗎？」"},
  ctrl_presentation_act4: {en:"Using demos, case studies, or visual aids",id:"Menggunakan demo, studi kasus, atau alat bantu visual",zh:"使用演示、案例研究或視覺輔助工具"},
  ctrl_presentation_es:   {en:"Two different salespeople present the same software.",id:"Dua penjual berbeda mempresentasikan perangkat lunak yang sama.",zh:"兩位不同的銷售人員展示同一款軟體。"},
  ctrl_presentation_ed:   {en:"Bad: \u201COur software has ML algorithms, 256-bit encryption, API support\u2026\u201D \u2014 \u201CUh, I\u2019m totally lost.\u201D\n\nGood: After explaining a key feature: \u201CDoes that sound helpful in your current workflow?\u201D",id:"Buruk: \u201CPerangkat lunak kami memiliki algoritma ML, enkripsi 256-bit, dukungan API...\u201D \u2014 \u201CEh, saya benar-benar bingung.\u201D\n\nBaik: Setelah menjelaskan fitur utama: \u201CApakah itu terdengar membantu dalam alur kerja Anda saat ini?\u201D",zh:"不好：「我們的軟體具備機器學習演算法、256位元加密、API支援……」——「呃，我完全聽不懂。」\n\n好的：在解釋一項關鍵功能後：「這對您目前的工作流程有幫助嗎？」"},
  ctrl_presentation_ea:   {en:"The first approach dumps features without connecting to needs. The second checks understanding and relates to the customer\u2019s workflow.",id:"Pendekatan pertama membuang fitur tanpa menghubungkannya dengan kebutuhan. Yang kedua memeriksa pemahaman dan berhubungan dengan alur kerja pelanggan.",zh:"第一種方式只是列出功能，卻未與需求相連結。第二種方式確認了理解程度，並與客戶的工作流程相關聯。"},
  ctrl_presentation_mi:   {en:"Feature-dumping \u2014 listing every capability without explaining why each matters to THIS customer.",id:"Feature-dumping \u2014 mendaftarkan setiap kemampuan tanpa menjelaskan mengapa masing-masing penting bagi pelanggan INI.",zh:"功能堆砌——羅列所有功能卻不解釋為何每項功能對「這位」客戶重要。"},
  ctrl_presentation_rw:   {en:"An architect doesn\u2019t just show floor plans \u2014 they walk the client through how morning sunlight hits the kitchen, exactly where the client said they have breakfast.",id:"Seorang arsitek tidak hanya menunjukkan denah lantai \u2014 mereka memandu klien melihat bagaimana sinar matahari pagi menyinari dapur, tepat seperti yang dikatakan klien mereka sarapan.",zh:"建築師不只是展示平面圖——他們帶著客戶感受早晨陽光如何灑落廚房，恰好是客戶提到享用早餐的地方。"},

  // ============================================================
  // CONTROL SLIDE: STAGE — OBJECTIONS
  // ============================================================
  ctrl_objections_def:  {en:"Handling Objections involves professionally addressing customer concerns, doubts, or resistance. Objections are not rejections \u2014 they are requests for more information or reassurance.",id:"Penanganan Keberatan melibatkan penanganan kekhawatiran, keraguan, atau penolakan pelanggan secara profesional. Keberatan bukanlah penolakan \u2014 itu adalah permintaan informasi atau kepastian yang lebih banyak.",zh:"處理異議涉及以專業方式回應客戶的顧慮、疑問或抗拒。異議不是拒絕——而是對更多資訊或保證的請求。"},
  ctrl_objections_act1: {en:"Listen fully without interrupting",id:"Dengarkan sepenuhnya tanpa menyela",zh:"完整傾聽，不打斷"},
  ctrl_objections_act2: {en:"Acknowledge: \u2018I understand that\u2019s important to you\u2019",id:"Akui: \u2018Saya mengerti itu penting bagi Anda\u2019",zh:"認同：「我理解這對您很重要」"},
  ctrl_objections_act3: {en:"Clarify: \u2018Too expensive compared to what?\u2019",id:"Klarifikasi: \u2018Terlalu mahal dibandingkan apa?\u2019",zh:"澄清：「與什麼相比太貴？」"},
  ctrl_objections_act4: {en:"Reframe: connect to value and ROI",id:"Reframe: hubungkan ke nilai dan ROI",zh:"重新框架：連結至價值和投資回報"},
  ctrl_objections_es:   {en:"A prospect pushes back on pricing.",id:"Seorang prospek menolak harga.",zh:"一位潛在客戶對價格提出抗議。"},
  ctrl_objections_ed:   {en:"Customer: \u201CYour software is too expensive.\u201D\n\nSalesperson: \u201CI understand cost is a concern. When you factor in productivity gains, clients see full ROI within six months. Would you like to see a case study?\u201D",id:"Pelanggan: \u201CPerangkat lunak Anda terlalu mahal.\u201D\n\nPenjual: \u201CSaya mengerti biaya adalah kekhawatiran. Ketika memperhitungkan peningkatan produktivitas, klien melihat ROI penuh dalam enam bulan. Maukah Anda melihat studi kasus?\u201D",zh:"客戶：「您的軟體太貴了。」\n\n銷售人員：「我理解成本是個顧慮。考量到生產力提升，客戶通常在六個月內就能看到完整的投資回報。您想看看案例研究嗎？」"},
  ctrl_objections_ea:   {en:"Acknowledges the concern, doesn\u2019t discount, reframes price as investment, offers evidence.",id:"Mengakui kekhawatiran, tidak memberikan diskon, me-reframe harga sebagai investasi, menawarkan bukti.",zh:"認同顧慮、不給折扣、將價格重新定位為投資，並提供實際佐證。"},
  ctrl_objections_mi:   {en:"Immediately offering a discount when someone says \u2018too expensive.\u2019 This trains customers to always push back and devalues your solution.",id:"Segera menawarkan diskon ketika seseorang mengatakan \u2018terlalu mahal.\u2019 Ini melatih pelanggan untuk selalu mendorong balik dan merendahkan nilai solusi Anda.",zh:"當有人說「太貴了」時立刻給予折扣。這樣做會讓客戶習慣性地討價還價，並貶低您的解決方案價值。"},
  ctrl_objections_rw:   {en:"A car dealer, told \u2018the monthly payment is too high,\u2019 doesn\u2019t lower the price \u2014 instead helps the customer see total cost of ownership.",id:"Seorang dealer mobil, diberi tahu \u2018cicilan bulanan terlalu tinggi,\u2019 tidak menurunkan harga \u2014 sebaliknya membantu pelanggan melihat total biaya kepemilikan.",zh:"一位汽車銷售員被告知「月供太高」，沒有降低價格——而是幫助客戶從總擁有成本的角度重新審視。"},

  // ============================================================
  // CONTROL SLIDE: STAGE — CLOSING
  // ============================================================
  ctrl_closing_def:  {en:"Closing is securing a commitment to move forward. If previous stages were done well, closing should feel natural \u2014 not forced.",id:"Penutupan adalah mengamankan komitmen untuk melanjutkan. Jika tahap-tahap sebelumnya dilakukan dengan baik, penutupan seharusnya terasa alami \u2014 tidak dipaksakan.",zh:"成交是獲取繼續推進的承諾。如果前面的階段做得好，成交應該感覺很自然——而非強迫。"},
  ctrl_closing_act1: {en:"Watch for buying signals: nodding, asking about timeline",id:"Perhatikan sinyal pembelian: mengangguk, bertanya tentang jadwal",zh:"留意購買信號：點頭、詢問時程"},
  ctrl_closing_act2: {en:"Assumptive close: \u2018When would you like to start?\u2019",id:"Penutupan asumtif: \u2018Kapan Anda ingin mulai?\u2019",zh:"假設成交：「您希望什麼時候開始？」"},
  ctrl_closing_act3: {en:"Summary close: recap benefits, ask for commitment",id:"Penutupan ringkasan: rangkum manfaat, minta komitmen",zh:"摘要成交：回顧利益後請求承諾"},
  ctrl_closing_act4: {en:"Direct close: \u2018Would you be ready to move forward?\u2019",id:"Penutupan langsung: \u2018Apakah Anda siap untuk melanjutkan?\u2019",zh:"直接成交：「您準備好繼續推進了嗎？」"},
  ctrl_closing_es:   {en:"Your presentation went well and the client is nodding.",id:"Presentasi Anda berjalan lancar dan klien mengangguk.",zh:"您的展示進行順利，客戶頻頻點頭。"},
  ctrl_closing_ed:   {en:"\u201CBased on what we discussed, would you be ready to move forward with implementation starting next Monday?\u201D",id:"\u201CBerdasarkan apa yang kita diskusikan, apakah Anda siap untuk melanjutkan dengan implementasi yang dimulai Senin depan?\u201D",zh:"「根據我們討論的內容，您準備好在下週一開始實施推進了嗎？」"},
  ctrl_closing_ea:   {en:"A direct close that references the conversation, proposes a specific next step, and includes a timeline.",id:"Penutupan langsung yang merujuk pada percakapan, mengusulkan langkah konkret berikutnya, dan mencakup jadwal.",zh:"一個直接成交的方式，引用了對話內容、提出了具體的下一步，並包含時程安排。"},
  ctrl_closing_mi:   {en:"Ending with \u2018So, what do you think?\u2019 \u2014 too vague, lets momentum die. Always propose a specific next step.",id:"Mengakhiri dengan \u2018Jadi, bagaimana menurut Anda?\u2019 \u2014 terlalu samar, membiarkan momentum mati. Selalu usulkan langkah konkret berikutnya.",zh:"以「您覺得怎麼樣？」收尾——太含糊，讓勢頭消逝。務必提出具體的下一步。"},
  ctrl_closing_rw:   {en:"A recruiter doesn\u2019t ask \u2018Are you interested?\u2019 \u2014 they say \u2018I have the offer letter. If I send it this afternoon, when could you sign?\u2019",id:"Seorang perekrut tidak bertanya \u2018Apakah Anda tertarik?\u2019 \u2014 mereka berkata \u2018Saya sudah siapkan surat penawarannya. Jika saya kirimkan sore ini, kapan Anda bisa menandatanganinya?\u2019",zh:"一位招聘人員不會問「您有興趣嗎？」——而是說「我已準備好聘用合約。若我今天下午發送，您何時可以簽署？」"},

  // ============================================================
  // CONTROL SLIDE: STAGE — FOLLOW-UP
  // ============================================================
  ctrl_followup_def:  {en:"Follow-up is maintaining the relationship after the sale to ensure satisfaction, identify expansion opportunities, and generate referrals. The sale doesn\u2019t end at the signature.",id:"Tindak Lanjut adalah menjaga hubungan setelah penjualan untuk memastikan kepuasan, mengidentifikasi peluang ekspansi, dan menghasilkan referral. Penjualan tidak berakhir saat tanda tangan.",zh:"售後跟進是在成交後維繫客戶關係，以確保滿意度、識別擴展機會並獲取轉介紹。銷售不因簽約而結束。"},
  ctrl_followup_act1: {en:"Post-implementation check-in: \u2018How is the team adapting?\u2019",id:"Check-in pasca implementasi: \u2018Bagaimana tim beradaptasi?\u2019",zh:"實施後回訪：「團隊適應得如何？」"},
  ctrl_followup_act2: {en:"Asking for feedback on onboarding",id:"Meminta masukan tentang proses onboarding",zh:"徵詢關於導入流程的反饋"},
  ctrl_followup_act3: {en:"Identifying upsell/cross-sell opportunities",id:"Mengidentifikasi peluang upsell/cross-sell",zh:"識別追加銷售/交叉銷售機會"},
  ctrl_followup_act4: {en:"Requesting referrals from satisfied customers",id:"Meminta referral dari pelanggan yang puas",zh:"向滿意的客戶請求轉介紹"},
  ctrl_followup_es:   {en:"A week after software implementation, you check in.",id:"Seminggu setelah implementasi software, Anda melakukan check-in.",zh:"軟體實施一週後，您進行了跟進回訪。"},
  ctrl_followup_ed:   {en:"\u201CHow is the team adapting? Any questions or additional training we can provide?\u201D",id:"\u201CBagaimana tim beradaptasi? Ada pertanyaan atau pelatihan tambahan yang bisa kami berikan?\u201D",zh:"「團隊適應得如何？有任何問題或我們可以提供的額外培訓嗎？」"},
  ctrl_followup_ea:   {en:"Shows you care about their success, catches problems early, opens the door for additional services.",id:"Menunjukkan Anda peduli dengan kesuksesan mereka, menangkap masalah lebih awal, membuka pintu untuk layanan tambahan.",zh:"展現您關心客戶的成功，及早發現問題，為後續服務打開大門。"},
  ctrl_followup_mi:   {en:"Disappearing after the contract is signed. Customers remember how you treated them after the sale \u2014 this is where referrals come from.",id:"Menghilang setelah kontrak ditandatangani. Pelanggan ingat bagaimana Anda memperlakukan mereka setelah penjualan \u2014 di sinilah referral berasal.",zh:"在合約簽署後消失不見。客戶記得您在成交後的對待方式——這正是轉介紹的來源。"},
  ctrl_followup_rw:   {en:"A wedding photographer delivers the album, follows up 3 months later asking how married life is \u2014 gets tagged in a recommendation post.",id:"Seorang fotografer pernikahan menyerahkan album, melakukan tindak lanjut 3 bulan kemudian menanyakan bagaimana kehidupan pernikahan \u2014 mendapat tag dalam postingan rekomendasi.",zh:"一位婚禮攝影師交付相冊後，三個月後追問婚後生活如何——結果被標記在推薦貼文中。"},

  // ============================================================
  // CONTROL SLIDE: QUIZ
  // ============================================================
  ctrl_quiz_h:       {en:"\u{1F4DD} Check Your Understanding",id:"\u{1F4DD} Uji Pemahaman Anda",zh:"\u{1F4DD} 測驗理解程度"},
  ctrl_quiz_sub:     {en:"Select the best answer. This is for learning \u2014 it doesn\u2019t affect completion.",id:"Pilih jawaban terbaik. Ini untuk pembelajaran \u2014 tidak memengaruhi penyelesaian.",zh:"選擇最佳答案。此測驗用於學習——不影響完成狀態。"},
  ctrl_quiz_btn:     {en:"Check Answers",id:"Periksa Jawaban",zh:"查看答案"},
  ctrl_quiz_correct: {en:"Correct",id:"Benar",zh:"正確"},
  ctrl_quiz_perfect: {en:"Perfect!",id:"Sempurna!",zh:"太棒了！"},
  ctrl_quiz_good:    {en:"Good! Review any missed.",id:"Bagus! Tinjau yang terlewat.",zh:"不錯！複習答錯的部分。"},
  ctrl_quiz_review:  {en:"Review the stages above.",id:"Tinjau kembali tahap-tahap di atas.",zh:"請複習上方的各個階段。"},
  ctrl_cfu_h: {en:"Quick Check",id:"Cek Cepat",zh:"快速測驗"},
  ctrl_pa_cfu_q:  {en:"Which salesperson is demonstrating Pre-approach?",id:"Tenaga penjual mana yang mendemonstrasikan Pra-Pendekatan?",zh:"哪位銷售人員正在實踐接觸前準備？"},
  ctrl_pa_cfu_o1: {en:"Reza always opens each call with a product demo",id:"Reza selalu membuka setiap panggilan dengan demo produk",zh:"Reza每次通話都以產品演示開場"},
  ctrl_pa_cfu_o2: {en:"Lena reviews the prospect\u2019s LinkedIn and news first",id:"Lena meninjau LinkedIn dan berita prospek terlebih dahulu",zh:"Lena在聯繫前先查看潛在客戶的LinkedIn和最新動態"},
  ctrl_pa_cfu_o3: {en:"Jono asks about the client\u2019s budget right away",id:"Jono langsung menanyakan anggaran klien saat pertama kontak",zh:"Jono一開始就詢問客戶的預算"},
  ctrl_pa_cfu_o4: {en:"Mia sends the exact same pitch deck to everyone",id:"Mia mengirimkan deck presentasi yang sama kepada semua orang",zh:"Mia向所有人發送完全相同的簡報"},
  ctrl_q1_q:  {en:"The primary goal of Prospecting is to:",id:"Tujuan utama Prospecting adalah:",zh:"開發潛客的主要目標是："},
  ctrl_q1_o1: {en:"Close deals before the end of the call",id:"Menutup transaksi sebelum akhir panggilan",zh:"在通話結束前完成交易"},
  ctrl_q1_o2: {en:"Present your solution to a known contact",id:"Mempresentasikan solusi kepada kontak yang dikenal",zh:"向已知聯絡人展示解決方案"},
  ctrl_q1_o3: {en:"Find and qualify potential customers to contact",id:"Menemukan dan mengkualifikasi calon pelanggan untuk dihubungi",zh:"尋找並篩選出可聯繫的潛在客戶"},
  ctrl_q1_o4: {en:"Resolve objections raised by existing buyers",id:"Menyelesaikan keberatan dari pembeli yang sudah ada",zh:"解決現有買家提出的異議"},
  ctrl_q2_q:  {en:"Why is Pre-approach research important?",id:"Mengapa riset Pra-Pendekatan penting?",zh:"接觸前研究為何重要？"},
  ctrl_q2_o1: {en:"So you can open every call with confidence",id:"Agar Anda bisa membuka setiap panggilan dengan percaya diri",zh:"以便您能自信地開始每次通話"},
  ctrl_q2_o2: {en:"So you can lead with the best pricing first",id:"Agar Anda bisa memimpin dengan penawaran harga terbaik",zh:"以便您能首先提出最優惠的定價"},
  ctrl_q2_o3: {en:"So you can skip the discovery questions stage",id:"Agar Anda bisa melewati tahap pertanyaan penemuan",zh:"以便您能跳過探索提問的環節"},
  ctrl_q2_o4: {en:"So you can tailor your approach to each buyer",id:"Agar Anda bisa menyesuaikan pendekatan dengan setiap prospek",zh:"以便您能針對每位買家調整您的方式"},
  ctrl_q3_q:  {en:"During Needs Analysis, you should primarily:",id:"Selama Analisis Kebutuhan, Anda sebaiknya:",zh:"在需求分析階段，您主要應該："},
  ctrl_q3_o1: {en:"Ask open questions and actively listen",id:"Mengajukan pertanyaan terbuka dan mendengarkan secara aktif",zh:"提出開放式問題並積極傾聽"},
  ctrl_q3_o2: {en:"Walk through all product features in detail",id:"Menjelaskan semua fitur produk secara rinci",zh:"詳細介紹所有產品功能"},
  ctrl_q3_o3: {en:"Begin negotiating the most favorable price",id:"Mulai menegosiasikan harga yang paling menguntungkan",zh:"開始協商最有利的價格"},
  ctrl_q3_o4: {en:"Book a product demo before the meeting ends",id:"Jadwalkan demo produk sebelum pertemuan berakhir",zh:"在會議結束前預約產品演示"},
  ctrl_q4_q:  {en:"What\u2019s wrong with feature-dumping?",id:"Apa yang salah dengan feature-dumping?",zh:"功能堆砌的問題在哪？"},
  ctrl_q4_o1: {en:"Product features are rarely what buyers care about",id:"Fitur produk jarang menjadi hal yang diutamakan pembeli",zh:"產品功能很少是買家真正在乎的"},
  ctrl_q4_o2: {en:"Buyers usually already know your product\u2019s features",id:"Pembeli biasanya sudah mengetahui fitur produk Anda",zh:"買家通常已經了解您的產品功能"},
  ctrl_q4_o3: {en:"It ignores connecting features to the buyer\u2019s needs",id:"Ini mengabaikan hubungan fitur dengan kebutuhan pembeli",zh:"它忽略了將功能與買家需求相連結"},
  ctrl_q4_o4: {en:"It makes your overall presentation run too long",id:"Ini membuat presentasi Anda secara keseluruhan terlalu panjang",zh:"它讓您的整個簡報時間過長"},
  ctrl_q5_q:  {en:"When a customer says \u2018too expensive,\u2019 best first response?",id:"Ketika pelanggan mengatakan \u2018terlalu mahal,\u2019 respons terbaik pertama?",zh:"當客戶說「太貴了」時，最佳的第一反應是？"},
  ctrl_q5_o1: {en:"Ask what they are comparing the price against",id:"Tanyakan apa yang mereka bandingkan dengan harga tersebut",zh:"反問他們將價格與什麼進行比較"},
  ctrl_q5_o2: {en:"Offer them your lowest available pricing tier",id:"Tawarkan tingkat harga terendah yang tersedia untuk mereka",zh:"提供他們最低的可用定價方案"},
  ctrl_q5_o3: {en:"List your company\u2019s awards and past client wins",id:"Sebutkan penghargaan perusahaan dan kesuksesan klien terdahulu",zh:"列出公司的獲獎記錄和過往客戶成果"},
  ctrl_q5_o4: {en:"Explain that your pricing is fully non-negotiable",id:"Jelaskan bahwa harga Anda sepenuhnya tidak dapat dinegosiasikan",zh:"說明您的定價完全不容議價"},

  // ============================================================
  // CONTROL SLIDE: SUMMARY
  // ============================================================
  ctrl_sum_h:   {en:"The Complete Sales Cycle",id:"Siklus Penjualan Lengkap",zh:"完整銷售循環"},
  ctrl_sum_p:   {en:"The 7 stages form a repeatable cycle. Skipping stages leads to poor outcomes.",id:"7 tahap membentuk siklus yang dapat diulang. Melewatkan tahap menghasilkan hasil yang buruk.",zh:"7個階段構成一個可重複的循環，跳過任何一個階段都會導致不良結果。"},
  ctrl_sum_kth: {en:"Key Takeaways",id:"Poin-poin Utama",zh:"關鍵要點"},
  ctrl_sum_tw1: {en:"Prospecting fills your pipeline",id:"Prospecting mengisi pipeline Anda",zh:"開發潛客充實您的銷售管道"},
  ctrl_sum_tw2: {en:"Pre-approach builds credibility",id:"Pra-Pendekatan membangun kredibilitas",zh:"接觸前準備建立可信度"},
  ctrl_sum_tw3: {en:"Needs Analysis ensures you solve real problems",id:"Analisis Kebutuhan memastikan Anda memecahkan masalah nyata",zh:"需求分析確保您解決的是真實問題"},
  ctrl_sum_tw4: {en:"Presentation connects to specific pain points",id:"Presentasi terhubung dengan titik masalah spesifik",zh:"展示內容連結具體痛點"},
  ctrl_sum_tw5: {en:"Objections are buying signals",id:"Keberatan adalah sinyal pembelian",zh:"異議是購買信號"},
  ctrl_sum_tw6: {en:"Closing should feel natural",id:"Penutupan seharusnya terasa alami",zh:"成交應感覺自然"},
  ctrl_sum_tw7: {en:"Follow-up creates long-term relationships",id:"Tindak Lanjut menciptakan hubungan jangka panjang",zh:"售後跟進創造長期關係"},

  // ============================================================
  // CONTROL SLIDE: SCENARIO INTRO
  // ============================================================
  ctrl_scni_h: {en:"Applying the Sales Process",id:"Menerapkan Proses Penjualan",zh:"應用銷售流程"},
  ctrl_scni_p: {en:"Now let\u2019s see how experienced salespeople handle real-world challenges. Study how the right tactics are applied.",id:"Sekarang mari kita lihat bagaimana penjual berpengalaman menangani tantangan nyata. Pelajari bagaimana taktik yang tepat diterapkan.",zh:"現在讓我們看看有經驗的銷售人員如何應對真實挑戰，學習正確戰術的應用方式。"},

  // ============================================================
  // CONTROL SLIDE: SCENARIOS (1–5)
  // ============================================================
  ctrl_scn1_ti: {en:"The Budget Freeze",id:"Pembekuan Anggaran",zh:"預算凍結"},
  ctrl_scn1_si: {en:"The prospect loves your product, but says: \u201CWe\u2019ve frozen all new spending until Q3.\u201D",id:"Prospek menyukai produk Anda, tetapi berkata: \u201CKami telah membekukan semua pengeluaran baru hingga Q3.\u201D",zh:"潛在客戶喜歡您的產品，但說：「我們已凍結所有新支出，直到第三季度。」"},
  ctrl_scn1_wl: {en:"Push for an exception",id:"Desak untuk pengecualian",zh:"要求獲得特例"},
  ctrl_scn1_wt: {en:"Trying to break their freeze signals you don\u2019t respect their constraints.",id:"Mencoba mendobrak pembekuan mereka menandakan Anda tidak menghormati kendala mereka.",zh:"試圖打破他們的凍結政策，表明您不尊重他們的限制條件。"},
  ctrl_scn1_rl: {en:"ROI Calculator",id:"Kalkulator ROI",zh:"投資回報計算器"},
  ctrl_scn1_rx: {en:"\u201CI understand the freeze. What if implementing now saves $40K by Q3? The ROI pays for itself before the freeze lifts.\u201D",id:"\u201CSaya mengerti pembekuannya. Bagaimana jika implementasi sekarang menghemat $40.000 sebelum Q3? ROI-nya sudah terbayar sebelum pembekuan berakhir.\u201D",zh:"「我理解凍結政策。如果現在實施能在第三季度前節省$40,000呢？投資回報在凍結解除前就已回收。」"},
  ctrl_scn1_le: {en:"When facing budget objections, reframe cost as investment. Show that NOT buying costs more.",id:"Ketika menghadapi keberatan anggaran, bingkai ulang biaya sebagai investasi. Tunjukkan bahwa TIDAK membeli lebih mahal.",zh:"面對預算異議時，將成本重新框架為投資。展示「不購買」的代價更高。"},

  ctrl_scn2_ti: {en:"The Technical Skeptic",id:"Skeptis Teknis",zh:"技術懷疑者"},
  ctrl_scn2_si: {en:"The CTO asks: \u201CHow does your platform integrate with our legacy Oracle system?\u201D \u2014 looks very skeptical.",id:"CTO bertanya: \u201CBagaimana platform Anda terintegrasi dengan sistem Oracle lama kami?\u201D \u2014 terlihat sangat skeptis.",zh:"技術長問：「您的平台如何與我們的舊版Oracle系統整合？」——態度相當懷疑。"},
  ctrl_scn2_wl: {en:"Gloss over it",id:"Berikan jawaban umum",zh:"給出含糊的回答"},
  ctrl_scn2_wt: {en:"Saying \u2018it works with everything\u2019 without specifics destroys credibility with technical stakeholders.",id:"Mengatakan \u2018berfungsi dengan semua\u2019 tanpa spesifik menghancurkan kredibilitas dengan pemangku kepentingan teknis.",zh:"說「與所有系統兼容」卻不提供具體說明，會摧毀您在技術決策者面前的公信力。"},
  ctrl_scn2_rl: {en:"Technical Deep Dive",id:"Sesi Teknis Mendalam",zh:"深度技術研討"},
  ctrl_scn2_rx: {en:"\u201CGreat question. Let me bring in our solutions engineer for a 30-minute deep dive on Oracle integration. She\u2019s done this with three other Oracle shops. Thursday work?\u201D",id:"\u201CPertanyaan bagus. Izinkan saya membawa insinyur solusi kami untuk sesi 30 menit tentang integrasi Oracle. Dia telah melakukan ini dengan tiga perusahaan Oracle lainnya. Kamis cocok?\u201D",zh:"「好問題。讓我帶我們的解決方案工程師進行一場30分鐘的Oracle整合深度研討，她已為其他三家Oracle客戶做過。週四方便嗎？」"},
  ctrl_scn2_le: {en:"Match the response to the stakeholder. Technical buyers need technical proof.",id:"Sesuaikan respons dengan pemangku kepentingan. Pembeli teknis membutuhkan bukti teknis.",zh:"根據利害關係人調整回應方式。技術採購者需要技術層面的實際佐證。"},

  ctrl_scn3_ti: {en:"The Ghost",id:"Yang Menghilang",zh:"消失的客戶"},
  ctrl_scn3_si: {en:"Great demo last week. The prospect was enthusiastic. Now they haven\u2019t replied to 2 emails. Silence.",id:"Demo minggu lalu berjalan baik. Prospek antusias. Sekarang mereka tidak membalas 2 email. Keheningan.",zh:"上週的演示很順利，潛在客戶也很熱情。但現在發出的2封郵件都沒有回覆，陷入沉默。"},
  ctrl_scn3_wl: {en:"Send more emails",id:"Kirim lebih banyak email",zh:"繼續發送更多郵件"},
  ctrl_scn3_wt: {en:"A third \u2018just checking in\u2019 email will be ignored and makes you seem like you have nothing new to offer.",id:"Email \u2018hanya ingin menindaklanjuti\u2019 ketiga akan diabaikan dan membuat Anda terlihat tidak punya nilai baru untuk ditawarkan.",zh:"第三封「只是想跟進一下」的郵件會被忽略，讓您看起來沒有任何新的價值可以提供。"},
  ctrl_scn3_rl: {en:"Follow-up with Value",id:"Tindak Lanjut dengan Nilai",zh:"以價值重新跟進"},
  ctrl_scn3_rx: {en:"\u201CJust wanted to share this industry report \u2014 thought of you when I read page 12 about CRM adoption rates. Want to discuss how it relates to what we talked about?\u201D",id:"\u201CHanya ingin berbagi laporan industri ini \u2014 terpikirkan Anda saat membaca halaman 12 tentang tingkat adopsi CRM. Mau mendiskusikan bagaimana kaitannya dengan yang kita bicarakan?\u201D",zh:"「想分享這份行業報告——讀到第12頁關於CRM採用率時想到了您。想聊聊它與我們之前討論的關聯嗎？」"},
  ctrl_scn3_le: {en:"Re-engage with value, not \u2018just checking in.\u2019 Give them a reason to respond.",id:"Re-engage dengan nilai, bukan \u2018hanya menindaklanjuti.\u2019 Berikan mereka alasan untuk merespons.",zh:"以提供價值重新建立聯繫，而非「只是跟進」。給對方一個回應的理由。"},

  ctrl_scn4_ti: {en:"The Competitor Comparison",id:"Perbandingan Pesaing",zh:"競爭對手比較"},
  ctrl_scn4_si: {en:"\u201CWe\u2019re already in talks with your competitor and they\u2019re 30% cheaper. Why should we switch?\u201D",id:"\u201CKami sudah berbicara dengan pesaing Anda dan mereka 30% lebih murah. Mengapa kami harus beralih?\u201D",zh:"「我們已在與您的競爭對手洽談，他們便宜30%。我們為何要換？」"},
  ctrl_scn4_wl: {en:"Bad-mouth the competitor",id:"Jelek-jelekkan pesaing",zh:"貶低競爭對手"},
  ctrl_scn4_wt: {en:"Criticizing competitors makes you look insecure. The prospect loses trust in you, not the competitor.",id:"Mengkritik pesaing membuat Anda terlihat tidak percaya diri. Prospek kehilangan kepercayaan pada Anda, bukan pesaing.",zh:"批評競爭對手會讓您顯得缺乏自信。潛在客戶對您失去信任，而非對競爭對手。"},
  ctrl_scn4_rl: {en:"Competitive Battlecard",id:"Kartu Pertempuran Kompetitif",zh:"競爭比較卡"},
  ctrl_scn4_rx: {en:"\u201CI appreciate you being upfront. Let me walk through a feature comparison focusing on your specific needs \u2014 automated reporting and real-time analytics. Companies that chose [competitor] for lower price often came back 6 months later.\u201D",id:"\u201CSaya menghargai keterbukaan Anda. Izinkan saya menyajikan perbandingan fitur yang berfokus pada kebutuhan spesifik Anda \u2014 pelaporan otomatis dan analitik real-time. Perusahaan yang memilih [pesaing] untuk harga lebih rendah sering kembali 6 bulan kemudian.\u201D",zh:"「感謝您坦誠相告。讓我展示一份針對您具體需求的功能比較——自動化報表和即時分析。以較低價格選擇競爭對手的公司，往往在6個月後回頭。」"},
  ctrl_scn4_le: {en:"Never compete on price alone. Compete on value specific to this customer\u2019s needs.",id:"Jangan pernah bersaing hanya berdasarkan harga. Bersainglah berdasarkan nilai spesifik untuk kebutuhan pelanggan ini.",zh:"永遠不要只在價格上競爭，而應在針對這位客戶具體需求的價值上競爭。"},

  ctrl_scn5_ti: {en:"The Stalled Deal",id:"Transaksi yang Terhenti",zh:"停滯的交易"},
  ctrl_scn5_si: {en:"Contract has been \u2018under legal review\u2019 for 3 weeks. Your contact says they\u2019re just busy.",id:"Kontrak sedang \u2018dalam tinjauan hukum\u2019 selama 3 minggu. Kontak Anda mengatakan mereka hanya sibuk.",zh:"合約「法務審查中」已長達3週。您的聯絡人說他們只是太忙了。"},
  ctrl_scn5_wl: {en:"Wait passively",id:"Tunggu secara pasif",zh:"被動等待"},
  ctrl_scn5_wt: {en:"Deals that stall usually die. Waiting \u2018patiently\u2019 is one of the most common mistakes.",id:"Transaksi yang terhenti biasanya mati. Menunggu \u2018dengan sabar\u2019 adalah salah satu kesalahan paling umum.",zh:"停滯的交易通常最終告吹。「耐心」等待是最常見的錯誤之一。"},
  ctrl_scn5_rl: {en:"Mutual Action Plan",id:"Rencana Aksi Bersama",zh:"共同行動計劃"},
  ctrl_scn5_rx: {en:"\u201CI want to make sure we\u2019re on track for the April 1 launch. Let me put together a mutual action plan \u2014 a shared timeline with dates and owners so legal has visibility.\u201D",id:"\u201CSaya ingin memastikan kita sesuai jadwal untuk peluncuran 1 April. Izinkan saya menyusun rencana aksi bersama \u2014 jadwal bersama dengan tanggal dan penanggung jawab agar hukum memiliki visibilitas.\u201D",zh:"「我想確保我們按時完成4月1日的上線計劃。讓我準備一份共同行動計劃——包含日期和負責人的共享時程，讓法務部門也能掌握進度。」"},
  ctrl_scn5_le: {en:"Create urgency through structure, not pressure. A mutual action plan makes the deadline shared.",id:"Ciptakan urgensi melalui struktur, bukan tekanan. Rencana aksi bersama membuat tenggat waktu menjadi milik bersama.",zh:"透過結構建立緊迫感，而非施加壓力。共同行動計劃讓截止日期成為雙方共同的責任。"},

  // ============================================================
  // CONTROL SLIDE: FINAL
  // ============================================================
  ctrl_final_h: {en:"Training Complete",id:"Pelatihan Selesai",zh:"培訓完成"},
  ctrl_final_p: {en:"You\u2019ve completed the sales training module. Great salespeople follow a structured process, adapt to each situation, and put the customer first.",id:"Anda telah menyelesaikan modul pelatihan penjualan. Penjual hebat mengikuti proses yang terstruktur, beradaptasi dengan setiap situasi, dan mengutamakan pelanggan.",zh:"您已完成銷售培訓模組。優秀的銷售人員遵循結構化流程，適應每種情況，並將客戶放在首位。"},

  // ============================================================
  // SURVEY: SELF-EFFICACY ITEMS
  // ============================================================
  se_item_1:  {en:"I can successfully identify potential customers who would benefit from a sales conversation.",id:"Saya dapat berhasil mengidentifikasi calon pelanggan yang akan mendapat manfaat dari percakapan penjualan.",zh:"我能夠成功識別可能從銷售對話中受益的潛在客戶。"},
  se_item_2:  {en:"I can confidently initiate contact with a new prospect through email or phone.",id:"Saya dapat dengan percaya diri memulai kontak dengan prospek baru melalui email atau telepon.",zh:"我能夠自信地通過電子郵件或電話與新潛在客戶建立聯繫。"},
  se_item_3:  {en:"I can ask effective questions to understand a customer\u2019s underlying needs and pain points.",id:"Saya dapat mengajukan pertanyaan efektif untuk memahami kebutuhan mendasar dan titik masalah pelanggan.",zh:"我能夠提出有效問題，以了解客戶的潛在需求和痛點。"},
  se_item_4:  {en:"I can diagnose the core problem a customer is trying to solve.",id:"Saya dapat mendiagnosis masalah inti yang coba diselesaikan pelanggan.",zh:"我能夠診斷出客戶試圖解決的核心問題。"},
  se_item_5:  {en:"I can clearly articulate how a product or service addresses customer needs.",id:"Saya dapat mengartikulasikan dengan jelas bagaimana produk atau layanan memenuhi kebutuhan pelanggan.",zh:"我能夠清楚地表達產品或服務如何滿足客戶需求。"},
  se_item_6:  {en:"I can confidently explain the business value and ROI of a proposed solution.",id:"Saya dapat dengan percaya diri menjelaskan nilai bisnis dan ROI dari solusi yang diusulkan.",zh:"我能夠自信地說明所提議解決方案的商業價值和投資回報率。"},
  se_item_7:  {en:"I can respond calmly and professionally when a customer raises an objection.",id:"Saya dapat merespons dengan tenang dan profesional ketika pelanggan mengajukan keberatan.",zh:"當客戶提出異議時，我能夠冷靜且專業地回應。"},
  se_item_8:  {en:"I can provide a compelling response to price or competitive objections.",id:"Saya dapat memberikan respons yang meyakinkan terhadap keberatan harga atau persaingan.",zh:"我能夠對價格或競爭性異議提供令人信服的回應。"},
  se_item_9:  {en:"I can confidently ask for the sale at the appropriate time in the conversation.",id:"Saya dapat dengan percaya diri meminta penjualan pada waktu yang tepat dalam percakapan.",zh:"我能夠在對話中的適當時機自信地要求成交。"},
  se_item_10: {en:"I can negotiate terms and reach agreement on a deal.",id:"Saya dapat menegosiasikan syarat dan mencapai kesepakatan dalam sebuah transaksi.",zh:"我能夠協商條款並達成交易協議。"},

  // ============================================================
  // SURVEY: COGNITIVE LOAD ITEMS
  // ============================================================
  cl_item_1: {en:"How much mental effort did you invest in this training?",id:"Seberapa besar upaya mental yang Anda investasikan dalam pelatihan ini?",zh:"您在本次培訓中投入了多少腦力？"},
  cl_item_2: {en:"The difficulty level of this training was\u2026",id:"Tingkat kesulitan pelatihan ini adalah\u2026",zh:"本次培訓的難度程度是\u2026"},
  cl_item_3: {en:"How complex did you find the concepts and tasks?",id:"Seberapa kompleks konsep dan tugas yang Anda temukan?",zh:"您覺得這些概念和任務有多複雜？"},
  cl_item_4: {en:"How much cognitive load (mental strain) did you experience?",id:"Seberapa besar beban kognitif (ketegangan mental) yang Anda rasakan?",zh:"您經歷了多大的認知負擔（心理壓力）？"},

  // ============================================================
  // SURVEY: ENGAGEMENT ITEMS
  // ============================================================
  eng_item_1:       {en:"I put full effort into completing all training tasks.",id:"Saya mencurahkan sepenuh tenaga untuk menyelesaikan semua tugas pelatihan.",zh:"我全力投入完成所有培訓任務。"},
  eng_item_2:       {en:"I stayed focused on the training content throughout.",id:"Saya tetap fokus pada konten pelatihan sepanjang waktu.",zh:"我在整個過程中保持專注於培訓內容。"},
  eng_item_3:       {en:"I found this training interesting and engaging.",id:"Saya merasa pelatihan ini menarik dan mengasyikkan.",zh:"我覺得這次培訓有趣且引人入勝。"},
  eng_item_4:       {en:"I enjoyed working through the training tasks.",id:"Saya menikmati mengerjakan tugas-tugas pelatihan.",zh:"我享受完成培訓任務的過程。"},
  eng_item_5:       {en:"I tried to connect new concepts to what I already know about sales.",id:"Saya berusaha menghubungkan konsep baru dengan apa yang sudah saya ketahui tentang penjualan.",zh:"我嘗試將新概念與我已知的銷售知識相聯繫。"},
  eng_item_6:       {en:"I reflected on my mistakes and tried to learn from them.",id:"Saya merenungkan kesalahan saya dan berusaha belajar darinya.",zh:"我反思了自己的錯誤並嘗試從中學習。"},
  eng_dim_behavioral:{en:"Behavioral",id:"Perilaku",zh:"行為"},
  eng_dim_emotional: {en:"Emotional",id:"Emosional",zh:"情感"},
  eng_dim_cognitive: {en:"Cognitive",id:"Kognitif",zh:"認知"},

  // ============================================================
  // SURVEY: TRANSFER INTENTION ITEMS
  // ============================================================
  ti_item_1:  {en:"I intend to apply the sales skills I learned when interacting with customers.",id:"Saya bermaksud menerapkan keterampilan penjualan yang saya pelajari saat berinteraksi dengan pelanggan.",zh:"我打算在與客戶互動時應用所學到的銷售技巧。"},
  ti_item_2:  {en:"I expect to encounter situations where I can apply these skills.",id:"Saya berharap akan menghadapi situasi di mana saya dapat menerapkan keterampilan ini.",zh:"我預期會遇到可以應用這些技能的情境。"},
  ti_item_3:  {en:"I will make a conscious effort to practice the techniques covered.",id:"Saya akan berupaya secara sadar untuk mempraktikkan teknik-teknik yang telah dibahas.",zh:"我將有意識地努力練習所涵蓋的技巧。"},
  ti_subtitle:{en:"How likely are you to use what you learned?",id:"Seberapa besar kemungkinan Anda menggunakan apa yang telah Anda pelajari?",zh:"您有多大可能使用所學到的知識？"},

  // ============================================================
  // SURVEY: COMPETENCY ITEMS
  // ============================================================
  comp_q1_q:  {en:"Which of the following is the BEST indicator that a prospect is qualified?",id:"Manakah dari berikut ini yang merupakan indikator TERBAIK bahwa seorang prospek memenuhi syarat?",zh:"以下哪項是衡量潛在客戶是否合格的最佳指標？"},
  comp_q1_o1: {en:"The prospect has visited your website.",id:"Prospek telah mengunjungi situs web Anda.",zh:"潛在客戶曾訪問您的網站。"},
  comp_q1_o2: {en:"The prospect has a stated need, budget authority, and timeline.",id:"Prospek memiliki kebutuhan yang dinyatakan, wewenang anggaran, dan jadwal waktu.",zh:"潛在客戶有明確的需求、預算決策權和時間表。"},
  comp_q1_o3: {en:"The prospect asked you to send information.",id:"Prospek meminta Anda mengirimkan informasi.",zh:"潛在客戶要求您發送資料。"},
  comp_q1_o4: {en:"The prospect recently changed jobs.",id:"Prospek baru-baru ini berpindah pekerjaan.",zh:"潛在客戶最近換了工作。"},

  comp_q2_q:  {en:"When conducting a Needs Analysis, what is the primary goal?",id:"Saat melakukan Analisis Kebutuhan, apa tujuan utamanya?",zh:"進行需求分析時，主要目標是什麼？"},
  comp_q2_o1: {en:"Explain your product\u2019s features quickly.",id:"Menjelaskan fitur produk Anda dengan cepat.",zh:"快速解釋您產品的功能。"},
  comp_q2_o2: {en:"Determine the customer\u2019s budget immediately.",id:"Menentukan anggaran pelanggan segera.",zh:"立即確定客戶的預算。"},
  comp_q2_o3: {en:"Diagnose the gap between current state and desired state.",id:"Mendiagnosis kesenjangan antara keadaan saat ini dan keadaan yang diinginkan.",zh:"診斷現狀與期望狀態之間的差距。"},
  comp_q2_o4: {en:"Get the customer to like you personally.",id:"Membuat pelanggan menyukai Anda secara pribadi.",zh:"讓客戶在個人層面喜歡您。"},

  comp_q3_q:  {en:"The customer asks about a feature you don\u2019t have. Best response?",id:"Pelanggan bertanya tentang fitur yang tidak Anda miliki. Respons terbaik?",zh:"客戶詢問您沒有的功能，最佳回應是？"},
  comp_q3_o1: {en:"Apologize and move on.",id:"Minta maaf dan lanjutkan.",zh:"道歉並繼續。"},
  comp_q3_o2: {en:"Acknowledge the gap, refocus on how other features solve their core problem.",id:"Akui kekurangannya, fokus kembali pada bagaimana fitur lain menyelesaikan masalah inti mereka.",zh:"承認差距，重新聚焦於其他功能如何解決其核心問題。"},
  comp_q3_o3: {en:"Promise to add it next week.",id:"Berjanji untuk menambahkannya minggu depan.",zh:"承諾下週添加該功能。"},
  comp_q3_o4: {en:"Argue they don\u2019t need that feature.",id:"Berdebat bahwa mereka tidak membutuhkan fitur tersebut.",zh:"爭辯說他們不需要那個功能。"},

  comp_q4_q:  {en:"Customer says \u201cYour price is too high.\u201d Most effective first step?",id:"Pelanggan berkata \u201cHarga Anda terlalu tinggi.\u201d Langkah pertama yang paling efektif?",zh:"客戶說「您的價格太高了」，最有效的第一步是？"},
  comp_q4_o1: {en:"Immediately offer 10% discount.",id:"Segera tawarkan diskon 10%.",zh:"立即提供10%的折扣。"},
  comp_q4_o2: {en:"Ask \u2018Too high compared to what?\u2019 to understand their comparison.",id:"Tanya \u2018Terlalu tinggi dibandingkan dengan apa?\u2019 untuk memahami perbandingan mereka.",zh:"詢問「與什麼相比太高？」以了解他們的參照基準。"},
  comp_q4_o3: {en:"List all your awards.",id:"Sebutkan semua penghargaan Anda.",zh:"列出您所有的獎項。"},
  comp_q4_o4: {en:"Say take it or leave it.",id:"Katakan ambil atau tinggalkan.",zh:"說愛要不要。"},

  comp_q5_q:  {en:"\u2018I need to check with my team and get back in a month.\u2019 Best next step?",id:"\u2018Saya perlu berkonsultasi dengan tim saya dan akan kembali dalam sebulan.\u2019 Langkah terbaik selanjutnya?",zh:"「我需要與團隊確認，一個月後再回覆您。」最佳的下一步是？"},
  comp_q5_o1: {en:"Schedule follow-up in 30 days.",id:"Jadwalkan tindak lanjut dalam 30 hari.",zh:"安排30天後的跟進。"},
  comp_q5_o2: {en:"Ask clarifying questions about who else is involved and timeline.",id:"Ajukan pertanyaan klarifikasi tentang siapa lagi yang terlibat dan jadwal waktu.",zh:"詢問關於還有誰參與決策以及時間表的澄清問題。"},
  comp_q5_o3: {en:"Send a proposal immediately.",id:"Kirim proposal segera.",zh:"立即發送提案。"},
  comp_q5_o4: {en:"Move on and wait.",id:"Lanjutkan dan tunggu.",zh:"繼續並等待。"},

  comp_q6_q:  {en:"Cold calling, you get a receptionist. Best approach?",id:"Panggilan dingin, Anda terhubung dengan resepsionis. Pendekatan terbaik?",zh:"電話開發時接通了前台，最佳做法是？"},
  comp_q6_o1: {en:"Read your script rapidly.",id:"Baca skrip Anda dengan cepat.",zh:"快速讀出您的話術腳本。"},
  comp_q6_o2: {en:"Demand to speak to the CEO.",id:"Minta berbicara dengan CEO.",zh:"要求直接和CEO通話。"},
  comp_q6_o3: {en:"Be polite, state your value, ask for help finding the right contact.",id:"Bersikap sopan, nyatakan nilai Anda, minta bantuan menemukan kontak yang tepat.",zh:"保持禮貌，說明您的價值主張，請求協助找到合適的聯繫人。"},
  comp_q6_o4: {en:"Hang up and try later.",id:"Tutup telepon dan coba lagi nanti.",zh:"掛斷電話，稍後再試。"},

  comp_q7_q:  {en:"Client nodding after presentation. Time to close. What do you say?",id:"Klien mengangguk setelah presentasi. Saatnya menutup. Apa yang Anda katakan?",zh:"簡報後客戶頻頻點頭，是成交的時機了，您會說什麼？"},
  comp_q7_o1: {en:"So, what do you think?",id:"Jadi, apa pendapat Anda?",zh:"那麼，您覺得怎麼樣？"},
  comp_q7_o2: {en:"Based on what we discussed, would you be ready to move forward starting next Monday?",id:"Berdasarkan apa yang kita diskusikan, apakah Anda siap untuk melanjutkan mulai Senin depan?",zh:"根據我們討論的內容，您是否準備好從下週一開始推進？"},
  comp_q7_o3: {en:"I\u2019ll leave this with you, call me if you want to buy.",id:"Saya akan tinggalkan ini untuk Anda, hubungi saya jika ingin membeli.",zh:"我把資料留給您，想購買的話給我打電話。"},
  comp_q7_o4: {en:"Please buy this, I need to hit my quota.",id:"Tolong beli ini, saya perlu mencapai kuota saya.",zh:"請購買吧，我需要完成我的配額。"},
  comp_subtitle:{en:"Select the best answer for each question.",id:"Pilih jawaban terbaik untuk setiap pertanyaan.",zh:"請為每道問題選擇最佳答案。"},

  // ============================================================
  // SURVEY: LIKERT SCALE LABELS (7-point)
  // ============================================================
  likert_very_low:     {en:"Very Low",id:"Sangat Rendah",zh:"非常低"},
  likert_low:          {en:"Low",id:"Rendah",zh:"低"},
  likert_somewhat_low: {en:"Somewhat Low",id:"Agak Rendah",zh:"略低"},
  likert_medium:       {en:"Medium",id:"Sedang",zh:"中等"},
  likert_somewhat_high:{en:"Somewhat High",id:"Agak Tinggi",zh:"略高"},
  likert_high:         {en:"High",id:"Tinggi",zh:"高"},
  likert_very_high:    {en:"Very High",id:"Sangat Tinggi",zh:"非常高"},

  // ============================================================
  // ADAPTS-SV SCALE (Robinson, Marshall, Moncrief & Lassk, 2002)
  // ============================================================
  adapts_sv_title:      {en:"Adaptive Selling",id:"Penjualan Adaptif",zh:"適應性銷售"},
  adapts_sv_sub:        {en:"Rate how well each statement describes your selling behaviour.",id:"Nilai seberapa baik setiap pernyataan menggambarkan perilaku penjualan Anda.",zh:"請評估每項陳述在多大程度上描述了您的銷售行為。"},
  adapts_sv_post_title: {en:"Adaptive Selling (Post)",id:"Penjualan Adaptif (Pasca)",zh:"適應性銷售（後測）"},
  adapts_sv_1: {en:"When I feel that my sales approach is not working, I can easily change to another approach.",id:"Ketika saya merasa pendekatan penjualan saya tidak berhasil, saya dapat dengan mudah beralih ke pendekatan lain.",zh:"當我覺得目前的銷售方式行不通時，我能輕易地轉換為另一種方式。"},
  adapts_sv_2: {en:"I like to experiment with different sales approaches.",id:"Saya suka bereksperimen dengan berbagai pendekatan penjualan.",zh:"我喜歡嘗試不同的銷售方式。"},
  adapts_sv_3: {en:"I am very flexible in the selling approach I use.",id:"Saya sangat fleksibel dalam pendekatan penjualan yang saya gunakan.",zh:"我在使用的銷售方式上非常靈活。"},
  adapts_sv_4: {en:"I can easily use a wide variety of selling approaches.",id:"Saya dapat dengan mudah menggunakan berbagai pendekatan penjualan.",zh:"我能輕鬆地運用各種銷售方式。"},
  adapts_sv_5: {en:"I try to understand how one customer differs from another.",id:"Saya berusaha memahami bagaimana satu pelanggan berbeda dari pelanggan lainnya.",zh:"我努力了解不同客戶之間的差異。"},
  slightly_disagree:    {en:"Slightly Disagree",id:"Agak Tidak Setuju",zh:"略不同意"},
  slightly_agree:       {en:"Slightly Agree",id:"Agak Setuju",zh:"略同意"},

};
