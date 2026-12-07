/**
 * 義大利文講義「Corso d'Italiano: I Verbi Riflessivi — Marina si prepara」（Livello A2–B1，2 頁）
 *   原文、逐句翻譯與解析、核心單字、文法重點、理解問答（講義附答案，改成選擇題）
 * 作業 14「Completa con il presente dei verbi riflessivi」（6 題，無附答案，答案由我判斷）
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
    '{{Tiene molto|tenere a}} al proprio aspetto fisico ed è felice, perché è {{ritornata in forma|essere in forma}} dopo che {{si è sottoposta|sottoporsi}} ad una rigida dieta. ' +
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
    { text: 'Tiene molto al proprio aspetto fisico ed è felice, perché è ritornata in forma dopo che si è sottoposta ad una rigida dieta.', zh: '她非常在乎自己的外表，而且感到欣喜，因為在嚴格節食後又重回良好體態。', note: '反身動詞的近過去時用 essere，分詞配合主詞：Marina（陰性）→ si è sottoposta。' },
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
