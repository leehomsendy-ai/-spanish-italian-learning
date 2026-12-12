/**
 * 義大利文講義「Corso d'Italiano: I Verbi Riflessivi — Marina si prepara」（Livello A2–B1，2 頁）
 *   原文、逐句翻譯與解析、核心單字、文法重點、理解問答（講義附答案，改成選擇題）
 * 作業 14「Completa con il presente dei verbi riflessivi」（6 題，無附答案，答案由我判斷）
 * 課本原文（L7 掃描：CamScanner 10-12-2025）：「è ritornata di nuovo in forma」——講義版少了 di nuovo，已依課本補上
 * 原文反身動詞總整理（使用者提供的表）＋「改成主詞 io」的改寫與解答
 */

export const marinaReading = {
  id: 'it-r9',
  level: 'B1',
  theme: '反身動詞',
  title: 'Marina si prepara',
  titleZh: 'Marina 準備出門',
  text:
    'Marina è una ragazza allegra, simpatica, di carattere {{piuttosto}} energico. ' +
    'Ha dei bei capelli lunghi che {{si fa tagliare|farsi tagliare}} {{raramente}} ed è sempre sorridente ed {{affabile}}. ' +
    'Non {{si inquieta|inquietarsi}} mai, né {{si offende|offendersi}} per nessuna ragione. ' +
    'Tutte le mattine {{si sveglia|svegliarsi}} alle sei e tre quarti, {{si alza|alzarsi}} {{puntualmente}} alle sette, si lava e {{si veste|vestirsi}} con molta cura. ' +
    'Si pettina i suoi lunghi capelli biondi, {{si trucca|truccarsi}} {{leggermente}}, si guarda ancora a lungo allo specchio per vedere se {{tutto è a posto}}. ' +
    '{{Tiene molto|tenere a}} al proprio aspetto fisico ed è felice, perché è {{ritornata di nuovo in forma|essere in forma}} dopo che {{si è sottoposta|sottoporsi}} ad una rigida dieta. ' +
    'Mentre {{si specchia|specchiarsi}}, {{si compiace|compiacersi}} nel vedere di nuovo la sua figura {{snella}} e {{slanciata}} e {{si prepara|prepararsi}} in fretta per uscire.',
  vocab: {
    piuttosto: { lemma: 'piuttosto', pos: '副詞', zh: '相當、頗為' },
    'farsi tagliare': { lemma: 'farsi tagliare (i capelli)', pos: '使役反身', zh: '請（理髮師）幫自己剪：fare＋原形 = 讓別人做' },
    raramente: { lemma: 'raramente', pos: '副詞', zh: '很少' },
    affabile: { lemma: 'affabile', pos: 'agg. 形容詞', zh: '和藹可親的、容易親近的' },
    inquietarsi: { lemma: 'inquietarsi', pos: 'v. rifl. 反身動詞', zh: '感到焦慮、發愁' },
    offendersi: { lemma: 'offendersi', pos: 'v. rifl. 反身動詞', zh: '覺得被冒犯、生氣介意' },
    svegliarsi: { lemma: 'svegliarsi', pos: 'v. rifl. 反身動詞（lei）', zh: '醒來' },
    alzarsi: { lemma: 'alzarsi', pos: 'v. rifl. 反身動詞（lei）', zh: '起床' },
    puntualmente: { lemma: 'puntualmente', pos: '副詞', zh: '準時地' },
    vestirsi: { lemma: 'vestirsi', pos: 'v. rifl. 反身動詞（lei）', zh: '穿衣服；con molta cura = 仔細地' },
    truccarsi: { lemma: 'truccarsi', pos: 'v. rifl. 反身動詞（lei）', zh: '化妝' },
    leggermente: { lemma: 'leggermente', pos: '副詞', zh: '稍微、輕輕地（化淡妝）' },
    'tutto è a posto': { lemma: 'essere a posto', pos: '片語', zh: '一切妥當、都弄好了' },
    'tenere a': { lemma: 'tenere a (qualcosa)', pos: 'loc. v. 片語', zh: '在乎、極其重視（某人或事物）' },
    'essere in forma': { lemma: 'essere / ritornare in forma', pos: 'loc. v. 片語', zh: '體態良好；重回好體態' },
    sottoporsi: { lemma: 'sottoporsi a', pos: 'v. rifl. 反身動詞・近過去時', zh: '接受、承擔（嚴格節食、檢查等）；si è sottoposta：主詞陰性，分詞用 -a' },
    specchiarsi: { lemma: 'specchiarsi', pos: 'v. rifl. 反身動詞', zh: '照鏡子' },
    compiacersi: { lemma: 'compiacersi', pos: 'v. rifl. 反身動詞', zh: '感到心滿意足、自喜、為……感到自得' },
    snella: { lemma: 'snello', pos: 'agg. 形容詞（陰性）', zh: '身材苗條纖細的' },
    slanciata: { lemma: 'slanciato', pos: 'agg. 形容詞（陰性）', zh: '挺拔修長的' },
    prepararsi: { lemma: 'prepararsi', pos: 'v. rifl. 反身動詞', zh: '準備（自己）；in fretta = 匆忙地' },
  },
  analysis: [
    { text: 'Marina è una ragazza allegra, simpatica, di carattere piuttosto energico.', zh: '瑪麗娜是個開朗、討喜且性格相當有活力的女孩。' },
    { text: 'Ha dei bei capelli lunghi che si fa tagliare raramente ed è sempre sorridente ed affabile.', zh: '她留著一頭漂亮的長髮，很少去修剪，而且總是滿面笑容、和藹親切。', note: 'si fa tagliare：使役反身，是請理髮師幫自己剪，不是自己拿剪刀剪。' },
    { text: 'Non si inquieta mai, né si offende per nessuna ragione.', zh: '她從不焦慮發愁，也不會為了任何事情而生氣介意。', note: '多重否定：non … mai（從不）、né（也不）、nessuna（任何…都不）可以一起用，加強否定語氣。nessuna ragione = 任何理由。' },
    { text: 'Tutte le mattine si sveglia alle sei e tre quarti, si alza puntualmente alle sette, si lava e si veste con molta cura.', zh: '每天早晨她六點四十五分醒來，七點準時起床，仔細地洗漱並穿好衣服。', note: 'tutte le mattine = 每天早上；con molta cura = 仔細地。' },
    { text: 'Si pettina i suoi lunghi capelli biondi, si trucca leggermente, si guarda ancora a lungo allo specchio per vedere se tutto è a posto.', zh: '她梳理自己的金黃色長髮，化上淡妝，在鏡子前注視自己許久，以確認一切妥當。', note: 'leggermente = 稍微；tutto è a posto = 一切妥當。' },
    { text: 'Tiene molto al proprio aspetto fisico ed è felice, perché è ritornata di nuovo in forma dopo che si è sottoposta ad una rigida dieta.', zh: '她非常在乎自己的外表，而且感到欣喜，因為在嚴格節食後又重回良好體態。', note: '反身動詞的近過去時用 essere，分詞配合主詞：Marina（陰性）→ si è sottoposta。' },
    { text: 'Mentre si specchia, si compiace nel vedere di nuovo la sua figura snella e slanciata e si prepara in fretta per uscire.', zh: '當她照鏡子時，看著自己再次顯現修長苗條的身段而滿心喜悅，隨後趕緊準備出門。' },
  ],
  grammar: [
    {
      title: '1. 反身動詞的形式與分類（I Verbi Riflessivi）',
      points: [
        '反身動詞表示動作施加於主詞本身，第三人稱單數（lui/lei）使用代名詞 si。',
        '直接日常起居反身：si sveglia（醒來）、si alza（起床）、si lava（梳洗）、si veste（穿衣）、si pettina（梳頭）、si trucca（化妝）、si guarda（看自己）、si specchia（照鏡子）、si prepara（準備）。',
        '心理與情感狀態變化：si inquieta（發愁、心慌）、si offende（生氣、動怒）、si compiace（感到得意滿足），強調主詞內心感受的轉折。',
      ],
    },
    {
      title: '2. 反身動詞的近過去時配合（Passato prossimo con essere）',
      points: [
        '所有反身動詞在近過去時一律使用助動詞 essere，過去分詞的字尾必須與主詞保持性與數的一致（accordo）。',
        '文中：Marina si è sottoposta ad una rigida dieta.（主詞 Marina 為單數女性，因此分詞為 sottoposta 而非 sottoposto）',
      ],
    },
    {
      title: '3. 使役結構與雙重否定（Fare + infinito & doppia negazione）',
      points: [
        '使役反身：si fa tagliare（使役動詞 fare＋原形 tagliare），意思是「讓設計師幫自己修剪頭髮」，不是自己拿剪刀剪。',
        '雙重／多重否定：Non si inquieta mai, né si offende per nessuna ragione. 動詞前放 non，後面可同時用 mai（從不）與 nessuna（任何…都不），在義大利文中是正確的用法，用來強化完全否定。',
      ],
    },
  ],
  questions: [
    {
      type: 'mc',
      q: 'Che tipo di carattere ha Marina?',
      qZh: 'Marina 的個性如何？',
      options: ['È allegra, simpatica e piuttosto energica（開朗、討喜又有活力）', 'È timida e nervosa（害羞又緊張）', 'È seria e antipatica（嚴肅又不討喜）'],
      answer: 0,
      explain: '講義答案：È una ragazza allegra, simpatica e di carattere piuttosto energico.',
    },
    {
      type: 'mc',
      q: 'A che ora si sveglia e a che ora si alza tutte le mattine?',
      qZh: '她每天早上幾點醒來、幾點起床？',
      options: ['Si sveglia alle 6:45 e si alza alle 7:00', 'Si sveglia alle 7:00 e si alza alle 7:45', 'Si sveglia alle 6:00 e si alza alle 6:15'],
      answer: 0,
      explain: '講義答案：Si sveglia alle sei e tre quarti (6:45) e si alza puntualmente alle sette (7:00)。tre quarti = 四分之三小時 = 45 分。',
    },
    {
      type: 'mc',
      q: 'Perché Marina si compiace quando si guarda allo specchio?',
      qZh: '為什麼 Marina 照鏡子時很滿意？',
      options: ['Perché è ritornata in forma dopo una rigida dieta（節食後重回好體態）', 'Perché si è tagliata i capelli（剛剪了頭髮）', 'Perché ha un vestito nuovo（有新衣服）'],
      answer: 0,
      explain: '講義答案：Perché è ritornata in forma dopo una rigida dieta e vede la sua figura snella e slanciata.',
    },
  ],
};

/** 加到義大利文反身動詞表的動詞（講義＋作業 14） */
export const marinaVerbTable = {
  title: '講義〈Marina si prepara〉與作業 14 的動詞',
  headers: ['原型', '中文', 'io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'],
  rows: [
    ['prepararsi', '準備', 'mi preparo', 'ti prepari', 'si prepara', 'ci prepariamo', 'vi preparate', 'si preparano'],
    ['specchiarsi', '照鏡子', 'mi specchio', 'ti specchi', 'si specchia', 'ci specchiamo', 'vi specchiate', 'si specchiano'],
    ['inquietarsi', '發愁、焦慮', 'mi inquieto', 'ti inquieti', 'si inquieta', 'ci inquietiamo', 'vi inquietate', 'si inquietano'],
    ['offendersi', '生氣、介意', 'mi offendo', 'ti offendi', 'si offende', 'ci offendiamo', 'vi offendete', 'si offendono'],
    ['compiacersi', '感到滿意（不規則）', 'mi compiaccio', 'ti compiaci', 'si compiace', 'ci compiacciamo', 'vi compiacete', 'si compiacciono'],
    ['sottoporsi', '接受（節食、檢查）（不規則）', 'mi sottopongo', 'ti sottoponi', 'si sottopone', 'ci sottoponiamo', 'vi sottoponete', 'si sottopongono'],
    ['trovarsi', '覺得（在某地）過得如何', 'mi trovo', 'ti trovi', 'si trova', 'ci troviamo', 'vi trovate', 'si trovano'],
    ['conoscersi', '互相認識', '—', '—', '—', 'ci conosciamo', 'vi conoscete', 'si conoscono'],
    ['incontrarsi', '互相見面', '—', '—', '—', 'ci incontriamo', 'vi incontrate', 'si incontrano'],
    ['sposarsi', '結婚', 'mi sposo', 'ti sposi', 'si sposa', 'ci sposiamo', 'vi sposate', 'si sposano'],
  ],
  note: 'conoscersi、incontrarsi 是「相互」用法（彼此認識、彼此見面），主詞是複數，所以只用 noi／voi／loro。trovarsi 問感受：Come ti trovi in Italia? = 你在義大利過得怎麼樣？',
};

export const marinaExercises = [
  // 作業 14：Completa con il presente dei verbi riflessivi
  { id: 'it-hw14a', level: 'A1', type: 'conjugation', sentence: 'Io ___ i capelli.', verb: 'pettinarsi', answers: ['mi pettino'], explain: 'io：mi＋pettino。身體部位用定冠詞 i capelli。（作業 14-A）' },
  { id: 'it-hw14b', level: 'A1', type: 'conjugation', sentence: 'Voi ___?', verb: 'conoscersi', answers: ['vi conoscete'], explain: '相互用法「你們彼此認識嗎？」：vi conoscete。（作業 14-B）' },
  { id: 'it-hw14c', level: 'A1', type: 'conjugation', sentence: 'Lei ___ in fretta.', verb: 'vestirsi', answers: ['si veste'], explain: 'lei：si veste（-ire 動詞）。in fretta = 匆忙地。（作業 14-C）' },
  { id: 'it-hw14d', level: 'A1', type: 'conjugation', sentence: 'Loro ___ domani.', verb: 'incontrarsi', answers: ['si incontrano'], explain: '相互用法「他們明天見面」：si incontrano。（作業 14-D）' },
  { id: 'it-hw14e', level: 'A1', type: 'conjugation', sentence: 'Noi ___ tra un mese.', verb: 'sposarsi', answers: ['ci sposiamo'], explain: 'noi：ci sposiamo。tra un mese = 一個月後。（作業 14-E）' },
  { id: 'it-hw14f', level: 'A1', type: 'conjugation', sentence: 'Tu come ___ in Italia?', verb: 'trovarsi', answers: ['ti trovi'], explain: 'trovarsi 在這裡是「（在某地）過得如何」：Come ti trovi in Italia?（作業 14-F）' },
  // 講義〈Marina si prepara〉
  { id: 'it-mar1', level: 'B1', type: 'conjugation', sentence: 'Marina ___ ad una rigida dieta.', verb: 'sottoporsi，近過去時', answers: ['si è sottoposta'], explain: '反身動詞的近過去時用 essere；Marina 是陰性單數，分詞用 sottoposta。（講義文法 2）' },
  {
    id: 'it-mar2', level: 'A2', type: 'choice',
    prompt: '「Marina si fa tagliare i capelli.」的意思是：',
    options: ['Marina 請別人幫她剪頭髮。', 'Marina 自己剪頭髮。', 'Marina 不想剪頭髮。'],
    answer: 0,
    explain: '使役結構 fare＋原形動詞：si fa tagliare = 讓（理髮師）幫自己剪。（講義文法 3）',
  },
  {
    id: 'it-mar3', level: 'A2', type: 'choice',
    prompt: '「她從不發愁，也不為任何事生氣。」哪一句正確？',
    options: ['Non si inquieta mai, né si offende per nessuna ragione.', 'Si inquieta mai, né si offende per nessuna ragione.', 'Non si inquieta mai, e si offende per qualche ragione.'],
    answer: 0,
    explain: '義大利文的多重否定：動詞前要有 non，後面再接 mai、né、nessuna 加強否定。（講義文法 3）',
  },
  { id: 'it-mar4', level: 'A2', type: 'reorder', words: ['Tutte', 'le', 'mattine', 'mi', 'sveglio', 'alle', 'sette.'], zh: '我每天早上七點醒來。', explain: '講義的課後建議：用 io 改寫課文，si sveglia → mi sveglio。' },
];

/** 原文反身動詞總整理（使用者提供的表），加上改成 io 的解答 */
export const marinaSummaryTable = {
  title: '原文反身動詞總整理 / Verbi riflessivi nel testo（Marina si prepara）',
  headers: ['動詞原形', '原文形式（lei）', 'io 形式（解答）', '中文'],
  rows: [
    ['svegliarsi', 'si sveglia', 'mi sveglio', '醒來'],
    ['alzarsi', 'si alza', 'mi alzo', '起床'],
    ['lavarsi', 'si lava', 'mi lavo', '洗漱'],
    ['vestirsi', 'si veste', 'mi vesto', '穿衣服'],
    ['pettinarsi', 'si pettina', 'mi pettino', '梳頭'],
    ['truccarsi', 'si trucca', 'mi trucco', '化妝'],
    ['guardarsi', 'si guarda', 'mi guardo', '看自己（照鏡子）'],
    ['inquietarsi', 'non si inquieta', 'non mi inquieto', '焦慮、不安'],
    ['offendersi', 'non si offende', 'non mi offendo', '生氣、被冒犯'],
    ['specchiarsi', 'si specchia', 'mi specchio', '照鏡子'],
    ['compiacersi', 'si compiace', 'mi compiaccio', '對……感到滿意'],
    ['prepararsi', 'si prepara', 'mi preparo', '準備'],
    ['sottoporsi a', 'si è sottoposta', 'mi sono sottoposta', '接受（節食、治療）'],
  ],
  note: '改成 io：代名詞 si → mi，動詞改成 io 的字尾（-o）。注意 compiacersi → mi compiaccio（雙 c）；近過去時 si è sottoposta → mi sono sottoposta（助動詞 essere 也要改成 sono；說話者是女生，分詞保持 -a）。compiàcersi 的重音在 -pià-。',
};

/** 改寫成主詞 io：全文＋逐句對照（解答） */
export const marinaIoReading = {
  id: 'it-r11',
  level: 'A2',
  theme: '反身動詞',
  title: 'Mi preparo（Marina si prepara → io）',
  titleZh: '改成主詞「我」：我準備出門（解答）',
  text:
    'Sono una ragazza allegra, simpatica, di carattere piuttosto energico. ' +
    'Ho dei bei capelli lunghi che {{mi faccio tagliare|farsi tagliare}} raramente e sono sempre sorridente e affabile. ' +
    'Non {{mi inquieto|inquietarsi}} mai, né {{mi offendo|offendersi}} per nessuna ragione. ' +
    'Tutte le mattine {{mi sveglio|svegliarsi}} alle sei e tre quarti, {{mi alzo|alzarsi}} puntualmente alle sette, {{mi lavo|lavarsi}} e {{mi vesto|vestirsi}} con molta cura. ' +
    '{{Mi pettino|pettinarsi}} i miei lunghi capelli biondi, {{mi trucco|truccarsi}} leggermente, {{mi guardo|guardarsi}} ancora a lungo allo specchio per vedere se tutto è a posto. ' +
    '{{Tengo|tenere a}} molto al mio aspetto fisico e sono felice, perché sono ritornata di nuovo in forma dopo che {{mi sono sottoposta|sottoporsi}} ad una rigida dieta. ' +
    'Mentre {{mi specchio|specchiarsi}}, {{mi compiaccio|compiacersi}} nel vedere di nuovo la mia figura snella e slanciata e {{mi preparo|prepararsi}} in fretta per uscire.',
  vocab: {
    'farsi tagliare': { lemma: 'farsi tagliare', pos: 'lei → io', zh: 'si fa tagliare → mi faccio tagliare（fare：faccio）' },
    inquietarsi: { lemma: 'inquietarsi', pos: 'lei → io', zh: 'non si inquieta → non mi inquieto' },
    offendersi: { lemma: 'offendersi', pos: 'lei → io', zh: 'si offende → mi offendo' },
    svegliarsi: { lemma: 'svegliarsi', pos: 'lei → io', zh: 'si sveglia → mi sveglio' },
    alzarsi: { lemma: 'alzarsi', pos: 'lei → io', zh: 'si alza → mi alzo' },
    lavarsi: { lemma: 'lavarsi', pos: 'lei → io', zh: 'si lava → mi lavo' },
    vestirsi: { lemma: 'vestirsi', pos: 'lei → io', zh: 'si veste → mi vesto' },
    pettinarsi: { lemma: 'pettinarsi', pos: 'lei → io', zh: 'si pettina i suoi capelli → mi pettino i miei capelli' },
    truccarsi: { lemma: 'truccarsi', pos: 'lei → io', zh: 'si trucca → mi trucco' },
    guardarsi: { lemma: 'guardarsi', pos: 'lei → io', zh: 'si guarda → mi guardo' },
    'tenere a': { lemma: 'tenere a', pos: 'lei → io', zh: 'tiene molto al proprio aspetto → tengo molto al mio aspetto（tenere：tengo）' },
    sottoporsi: { lemma: 'sottoporsi a', pos: 'lei → io（近過去時）', zh: 'si è sottoposta → mi sono sottoposta' },
    specchiarsi: { lemma: 'specchiarsi', pos: 'lei → io', zh: 'si specchia → mi specchio' },
    compiacersi: { lemma: 'compiacersi', pos: 'lei → io', zh: 'si compiace → mi compiaccio（雙 c）' },
    prepararsi: { lemma: 'prepararsi', pos: 'lei → io', zh: 'si prepara → mi preparo' },
  },
  analysis: [
    { text: 'Sono una ragazza allegra, simpatica, di carattere piuttosto energico.', zh: '我是個開朗、討喜且性格相當有活力的女孩。', note: '原文：Marina è una ragazza… → è 改成 sono。' },
    { text: 'Ho dei bei capelli lunghi che mi faccio tagliare raramente e sono sempre sorridente e affabile.', zh: '我留著一頭漂亮的長髮，很少去修剪，而且總是滿面笑容、和藹親切。', note: '原文：Ha… si fa tagliare… ed è → Ho… mi faccio tagliare… e sono（ed 只用在母音 e／è 前面，sono 前用 e）。' },
    { text: 'Non mi inquieto mai, né mi offendo per nessuna ragione.', zh: '我從不焦慮發愁，也不會為了任何事情生氣介意。', note: '原文：Non si inquieta mai, né si offende → mi inquieto、mi offendo。' },
    { text: 'Tutte le mattine mi sveglio alle sei e tre quarti, mi alzo puntualmente alle sette, mi lavo e mi vesto con molta cura.', zh: '每天早上我六點四十五分醒來，七點準時起床，仔細地洗漱、穿好衣服。', note: '原文：si sveglia, si alza, si lava e si veste → mi sveglio, mi alzo, mi lavo e mi vesto。' },
    { text: 'Mi pettino i miei lunghi capelli biondi, mi trucco leggermente, mi guardo ancora a lungo allo specchio per vedere se tutto è a posto.', zh: '我梳理我的金色長髮，化淡妝，在鏡子前看自己很久，確認一切妥當。', note: '原文：Si pettina i suoi… si trucca… si guarda → Mi pettino i miei… mi trucco… mi guardo。（身體部位通常只用定冠詞：mi pettino i capelli；這裡照原文保留所有格 miei 方便對照。）' },
    { text: 'Tengo molto al mio aspetto fisico e sono felice, perché sono ritornata di nuovo in forma dopo che mi sono sottoposta ad una rigida dieta.', zh: '我很在乎自己的外表，也很開心，因為嚴格節食之後，我又重回好體態。', note: '原文：Tiene… al proprio… ed è… è ritornata… si è sottoposta → Tengo… al mio… e sono… sono ritornata… mi sono sottoposta。tenere 的 io 是 tengo；proprio 用在第三人稱，改成 io 用 mio。' },
    { text: 'Mentre mi specchio, mi compiaccio nel vedere di nuovo la mia figura snella e slanciata e mi preparo in fretta per uscire.', zh: '我照鏡子時，看到自己又是苗條修長的身材，心裡很得意，然後趕緊準備出門。', note: '原文：si specchia, si compiace… la sua figura… si prepara → mi specchio, mi compiaccio… la mia figura… mi preparo。' },
  ],
  grammar: [
    {
      title: '改成主詞 io 的步驟',
      points: [
        '反身代名詞 si → mi；動詞改成 io 的形式（-are／-ere／-ire 都是 -o）。',
        '不規則動詞要特別記：essere è → sono、avere ha → ho、fare fa → faccio、tenere tiene → tengo、compiacersi si compiace → mi compiaccio。',
        '所有格跟著改：suoi → miei、sua → mia、proprio → mio。',
        '近過去時：si è sottoposta → mi sono sottoposta、è ritornata → sono ritornata（說話者是女生，分詞保持 -a；男生說 sottoposto、ritornato）。',
        'ed 只放在以 e 開頭的字前面：ed è → e sono；ed affabile → e affabile 都可以。',
      ],
    },
  ],
  questions: [
    { type: 'mc', q: 'Marina: «si compiace» → io:', qZh: 'si compiace 改成 io 是？', options: ['mi compiaccio', 'mi compiaco', 'mi compiace'], answer: 0, explain: 'compiacersi 的 io 形式有雙 c：mi compiaccio（類似 piacere → piaccio）。' },
    { type: 'mc', q: 'Marina: «si è sottoposta» → io (donna):', qZh: 'si è sottoposta 改成 io（女生）是？', options: ['mi sono sottoposta', 'mi ho sottoposta', 'mi è sottoposta'], answer: 0, explain: '反身動詞的近過去時用 essere：io → mi sono；女生分詞用 -a。' },
    { type: 'mc', q: 'Marina: «Tiene molto al proprio aspetto» → io:', qZh: '改成 io 是？', options: ['Tengo molto al mio aspetto', 'Tieno molto al proprio aspetto', 'Mi tengo molto al mio aspetto'], answer: 0, explain: 'tenere 不規則：tengo；tenere a 不是反身動詞，所以不加 mi；proprio 改成 mio。' },
  ],
};

/** 改成主詞 io 的填空（解答即正確答案） */
const io = (n, sentence, verb, answer, from) => ({
  id: `it-io${n}`,
  level: 'A2',
  type: 'conjugation',
  sentence,
  verb: `${verb}，改成 io`,
  answers: [answer],
  explain: `原文（Marina）：${from} → io：${answer}。`,
});

export const marinaIoExercises = [
  io(1, 'Tutte le mattine ___ alle sei e tre quarti.', 'svegliarsi', 'mi sveglio', 'si sveglia'),
  io(2, '___ puntualmente alle sette.', 'alzarsi', 'mi alzo', 'si alza'),
  io(3, '___ e mi vesto con molta cura.', 'lavarsi', 'mi lavo', 'si lava'),
  io(4, 'Mi lavo e ___ con molta cura.', 'vestirsi', 'mi vesto', 'si veste'),
  io(5, '___ i miei lunghi capelli biondi.', 'pettinarsi', 'mi pettino', 'si pettina'),
  io(6, '___ leggermente.', 'truccarsi', 'mi trucco', 'si trucca'),
  io(7, '___ ancora a lungo allo specchio.', 'guardarsi', 'mi guardo', 'si guarda'),
  io(8, 'Non ___ mai.', 'inquietarsi', 'mi inquieto', 'non si inquieta'),
  io(9, 'Né ___ per nessuna ragione.', 'offendersi', 'mi offendo', 'non si offende'),
  io(10, 'Mentre ___, mi compiaccio.', 'specchiarsi', 'mi specchio', 'si specchia'),
  io(11, 'Mentre mi specchio, ___ nel vedere la mia figura.', 'compiacersi', 'mi compiaccio', 'si compiace'),
  io(12, '___ in fretta per uscire.', 'prepararsi', 'mi preparo', 'si prepara'),
  io(13, 'Dopo che ___ ad una rigida dieta, sono ritornata in forma.', 'sottoporsi，近過去時（女生）', 'mi sono sottoposta', 'si è sottoposta'),
];
