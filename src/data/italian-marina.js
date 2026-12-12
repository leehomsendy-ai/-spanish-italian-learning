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
  { id: 'it-hw14a', level: 'A1', type: 'conjugation', sentence: 'Io ___ i capelli.', verb: 'pettinarsi', answers: ['mi pettino'], explain: 'Io mi pettino i capelli. 我梳頭髮。io → mi；-are 動詞 io 字尾 -o。（Esercizio 14-A）' },
  { id: 'it-hw14b', level: 'A1', type: 'conjugation', sentence: 'Voi ___?', verb: 'conoscersi', answers: ['vi conoscete'], explain: 'Voi vi conoscete? 你們彼此認識嗎？voi → vi；-ere 動詞 voi 字尾 -ete；表示「互相」。（Esercizio 14-B）' },
  { id: 'it-hw14c', level: 'A1', type: 'conjugation', sentence: 'Lei ___ in fretta.', verb: 'vestirsi', answers: ['si veste'], explain: 'Lei si veste in fretta. 她匆忙地穿衣服。lei → si；-ire 動詞 lei 字尾 -e。（Esercizio 14-C）' },
  { id: 'it-hw14d', level: 'A1', type: 'conjugation', sentence: 'Loro ___ domani.', verb: 'incontrarsi', answers: ['si incontrano'], explain: 'Loro si incontrano domani. 他們明天見面。loro → si；-are 動詞 loro 字尾 -ano；表示「互相」。（Esercizio 14-D）' },
  { id: 'it-hw14e', level: 'A1', type: 'conjugation', sentence: 'Noi ___ tra un mese.', verb: 'sposarsi', answers: ['ci sposiamo'], explain: 'Noi ci sposiamo tra un mese. 我們一個月後結婚。noi → ci；noi 字尾一律 -iamo。（Esercizio 14-E）' },
  { id: 'it-hw14f', level: 'A1', type: 'conjugation', sentence: 'Tu come ___ in Italia?', verb: 'trovarsi', answers: ['ti trovi'], explain: 'Tu come ti trovi in Italia? 你在義大利過得怎麼樣？tu → ti；tu 字尾一律 -i；trovarsi＝在某地過得如何。（Esercizio 14-F）' },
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

/** 改寫成主詞 io：使用者的講義「Io mi preparo」（L7 反身動詞・改寫練習，handout.html） */
export const marinaIoReading = {
  id: 'it-r11',
  level: 'A2',
  theme: '反身動詞',
  source: '講義：Io mi preparo',
  title: 'Io mi preparo',
  titleZh: '我準備出門（改寫自 Marina si prepara，主詞改成 io）',
  text:
    "Sono una ragazza un po' timida, ma di carattere piuttosto energico. " +
    'Ho i capelli neri e lunghi. ' +
    'A volte {{mi inquieto|inquietarsi}}, ma quando sono sola {{mi rilasso|rilassarsi}}. ' +
    'Non {{mi compro|comprarsi}} cose care, né {{mi diverto|divertirsi}} alle feste con tante persone. ' +
    'Ogni mattina {{mi sveglio|svegliarsi}} alle sei meno dieci, {{mi alzo|alzarsi}} alle sei, {{mi lavo|lavarsi}} e {{mi vesto|vestirsi}}. ' +
    '{{Mi pettino|pettinarsi}} i capelli neri, {{mi trucco|truccarsi}} leggermente e {{mi guardo|guardarsi}} allo specchio. ' +
    'Mi piace mangiare bene, ma faccio sport in palestra e faccio yoga. ' +
    'Così {{mi tengo in forma|tenersi in forma}}. ' +
    'Quando {{mi specchio|specchiarsi}}, {{mi compiaccio|compiacersi}} nel vedere la mia figura snella. ' +
    'Poi {{mi preparo|prepararsi}} e alle sei e mezza vado al lavoro in macchina.',
  vocab: {
    inquietarsi: { lemma: 'inquietarsi', pos: '反身動詞（io）', zh: '焦慮、不安' },
    rilassarsi: { lemma: 'rilassarsi', pos: '反身動詞（io）', zh: '放鬆' },
    comprarsi: { lemma: 'comprarsi', pos: '反身動詞（io）', zh: '給自己買' },
    divertirsi: { lemma: 'divertirsi', pos: '反身動詞（io）', zh: '玩得開心' },
    svegliarsi: { lemma: 'svegliarsi', pos: '反身動詞（io）', zh: '醒來' },
    alzarsi: { lemma: 'alzarsi', pos: '反身動詞（io）', zh: '起床' },
    lavarsi: { lemma: 'lavarsi', pos: '反身動詞（io）', zh: '洗漱' },
    vestirsi: { lemma: 'vestirsi', pos: '反身動詞（io）', zh: '穿衣服' },
    pettinarsi: { lemma: 'pettinarsi', pos: '反身動詞（io）', zh: '梳頭' },
    truccarsi: { lemma: 'truccarsi', pos: '反身動詞（io）', zh: '化妝' },
    guardarsi: { lemma: 'guardarsi', pos: '反身動詞（io）', zh: '看自己（照鏡子）' },
    'tenersi in forma': { lemma: 'tenersi in forma', pos: '反身動詞（io，不規則）', zh: '保持身材：mi tengo in forma' },
    specchiarsi: { lemma: 'specchiarsi', pos: '反身動詞（io）', zh: '照鏡子' },
    compiacersi: { lemma: 'compiacersi', pos: '反身動詞（io）', zh: '對……感到滿意：mi compiaccio（雙 c）' },
    prepararsi: { lemma: 'prepararsi', pos: '反身動詞（io）', zh: '準備' },
  },
  analysis: [
    { text: "Sono una ragazza un po' timida, ma di carattere piuttosto energico.", zh: '我是個有點害羞、但個性滿有活力的女生。', note: 'di carattere piuttosto energico：個性滿有活力的，直接沿用原文。' },
    { text: 'Ho i capelli neri e lunghi.', zh: '我有一頭黑色長髮。' },
    { text: 'A volte mi inquieto, ma quando sono sola mi rilasso.', zh: '我有時候會焦慮，但一個人的時候就會放鬆。', note: 'A volte：有時候。原文 Non si inquieta mai（她從不焦慮）→ A volte mi inquieto（我有時候會焦慮）。' },
    { text: 'Non mi compro cose care, né mi diverto alle feste con tante persone.', zh: '我不買貴的東西，也不喜歡人很多的派對。', note: 'Non … né …：「不……也不……」。兩個動詞都要保留反身代名詞：Non mi compro…, né mi diverto…' },
    { text: 'Ogni mattina mi sveglio alle sei meno dieci, mi alzo alle sei, mi lavo e mi vesto.', zh: '每天早上我五點五十分醒來，六點起床，然後梳洗、穿衣服。', note: 'alle sei meno dieci = 五點五十（六點差十分）。' },
    { text: 'Mi pettino i capelli neri, mi trucco leggermente e mi guardo allo specchio.', zh: '我梳好黑頭髮，化個淡妝，照照鏡子。', note: 'Mi pettino i capelli：反身動詞已經表示「自己的」頭髮，所以通常不加所有格 miei。' },
    { text: 'Mi piace mangiare bene, ma faccio sport in palestra e faccio yoga.', zh: '我喜歡吃美食，但我會去健身房運動，也做瑜伽。', note: 'Mi piace 不是反身動詞：mi 在這裡表示「對我來說」，意思是「我喜歡」。fare sport：sport 是陽性名詞，這個說法不加冠詞（不說 la sport）。' },
    { text: 'Così mi tengo in forma.', zh: '這樣我就能保持身材。', note: 'tenersi in forma：保持身材（tenere 不規則：mi tengo）。' },
    { text: 'Quando mi specchio, mi compiaccio nel vedere la mia figura snella.', zh: '照鏡子時，看到自己苗條的身材，我很滿意。', note: 'mi compiaccio：compiacersi 的 io 形式要寫雙 c。後面接 nel＋原形動詞，表示「在……的時候」：mi compiaccio nel vedere…（看到……感到滿意）。' },
    { text: 'Poi mi preparo e alle sei e mezza vado al lavoro in macchina.', zh: '然後我準備好，六點半開車去上班。', note: 'in macchina：開車。交通工具前用 in：in autobus、in treno；走路則是 a piedi。' },
  ],
  grammar: [
    {
      title: '對照：Marina（lei）→ io',
      points: [
        'si sveglia → mi sveglio（醒來）；si alza → mi alzo（起床）',
        'si lava · si veste → mi lavo · mi vesto（洗漱、穿衣）',
        'si pettina · si trucca → mi pettino · mi trucco（梳頭、化妝）',
        'si guarda → mi guardo（照鏡子）',
        'non si inquieta mai → a volte mi inquieto（從不／有時焦慮）',
        'si specchia · si compiace → mi specchio · mi compiaccio（照鏡子、感到滿意）',
        'si prepara → mi preparo（準備）',
      ],
    },
    {
      title: '反身代名詞（以 prepararsi 為例）',
      points: ['io mi preparo · tu ti prepari · lui／lei si prepara', 'noi ci prepariamo · voi vi preparate · loro si preparano'],
    },
    {
      title: '時間說法',
      points: ['alle sei meno dieci = 五點五十（六點差十分）', 'alle sei = 六點', 'alle sei e mezza = 六點半', 'alle sei e tre quarti = 六點四十五'],
    },
  ],
  questions: [
    { type: 'mc', q: 'A che ora si sveglia la ragazza?', qZh: '她幾點醒來？', options: ['Alle sei meno dieci（5:50）', 'Alle sei e dieci（6:10）', 'Alle sei e mezza（6:30）'], answer: 0, explain: '「Ogni mattina mi sveglio alle sei meno dieci」：差十分六點＝5:50。六點半是她開車去上班的時間。' },
    { type: 'tf', q: 'Le piacciono le feste con tante persone.', qZh: '她喜歡人很多的派對。', answer: false, explain: '「né mi diverto alle feste con tante persone」：她在人多的派對玩不開心。' },
    { type: 'mc', q: 'Come si tiene in forma?', qZh: '她怎麼保持身材？', options: ['Fa sport in palestra e fa yoga（健身房運動、做瑜伽）', 'Mangia poco（吃很少）', 'Va al lavoro a piedi（走路上班）'], answer: 0, explain: '「faccio sport in palestra e faccio yoga. Così mi tengo in forma.」她其實喜歡吃美食（Mi piace mangiare bene），而且是開車上班（in macchina）。' },
  ],
};

/** 改成主詞 io 的填空：依講義「Io mi preparo」的句子 */
const io = (n, sentence, verb, answer, why) => ({
  id: `it-io${n}`,
  level: 'A2',
  type: 'conjugation',
  sentence,
  verb: `${verb}，主詞 io`,
  answers: [answer],
  explain: `${answer}。${why}（講義：Io mi preparo）`,
});

export const marinaIoExercises = [
  io(1, 'A volte ___, ma quando sono sola mi rilasso.', 'inquietarsi', 'mi inquieto', '原文 non si inquieta mai → a volte mi inquieto。'),
  io(2, 'A volte mi inquieto, ma quando sono sola ___.', 'rilassarsi', 'mi rilasso', 'io → mi；-are 動詞 io 字尾 -o。'),
  io(3, 'Non ___ cose care.', 'comprarsi', 'mi compro', 'comprarsi＝給自己買；否定 non 放在 mi 前面。'),
  io(4, 'Né ___ alle feste con tante persone.', 'divertirsi', 'mi diverto', 'Non … né …：兩個動詞都要保留反身代名詞。'),
  io(5, 'Ogni mattina ___ alle sei meno dieci.', 'svegliarsi', 'mi sveglio', '原文 si sveglia → mi sveglio。'),
  io(6, '___ alle sei, mi lavo e mi vesto.', 'alzarsi', 'mi alzo', '原文 si alza → mi alzo。'),
  io(7, 'Mi alzo alle sei, ___ e mi vesto.', 'lavarsi', 'mi lavo', '原文 si lava → mi lavo。'),
  io(8, 'Mi alzo alle sei, mi lavo e ___.', 'vestirsi', 'mi vesto', '-ire 動詞 io 字尾也是 -o：mi vesto。'),
  io(9, '___ i capelli neri.', 'pettinarsi', 'mi pettino', '原文 si pettina → mi pettino；通常不加所有格 miei。'),
  io(10, '___ leggermente.', 'truccarsi', 'mi trucco', '原文 si trucca → mi trucco。'),
  io(11, 'E ___ allo specchio.', 'guardarsi', 'mi guardo', '原文 si guarda → mi guardo。'),
  io(12, 'Così ___ in forma.', 'tenersi in forma', 'mi tengo', 'tenere 不規則：io tengo → mi tengo in forma。'),
  io(13, 'Quando ___, mi compiaccio nel vedere la mia figura snella.', 'specchiarsi', 'mi specchio', '原文 si specchia → mi specchio。'),
  io(14, 'Quando mi specchio, ___ nel vedere la mia figura snella.', 'compiacersi', 'mi compiaccio', 'compiacersi 的 io 形式要寫雙 c。'),
  io(15, 'Poi ___ e alle sei e mezza vado al lavoro in macchina.', 'prepararsi', 'mi preparo', '原文 si prepara → mi preparo。'),
];

/** 講義 Esercizio 14 的「反身代名詞與字尾」表 */
export const reflexiveEndingsTable = {
  title: '反身代名詞與字尾（講義 Esercizio 14）',
  speak: false,
  headers: ['主詞', '代名詞', '-are', '-ere', '-ire'],
  rows: [
    ['io', 'mi', '-o', '-o', '-o'],
    ['tu', 'ti', '-i', '-i', '-i'],
    ['lui / lei', 'si', '-a', '-e', '-e'],
    ['noi', 'ci', '-iamo', '-iamo', '-iamo'],
    ['voi', 'vi', '-ate', '-ete', '-ite'],
    ['loro', 'si', '-ano', '-ono', '-ono'],
  ],
  note: '步驟：先看主詞選代名詞（mi／ti／si／ci／vi／si），再把原形去掉 -arsi／-ersi／-irsi，加上對應字尾。',
};
