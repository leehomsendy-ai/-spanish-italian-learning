/**
 * 主題：現在進行式（西：estar＋gerundio；義：stare＋gerundio）
 * 西文部分依使用者上傳的投影片「現在進行式 ¿Qué estás haciendo?」：
 *   estar 變化表與例句、副動詞規則（-ando／-iendo）、不規則 diciendo／durmiendo／leyendo、
 *   生活片語 ver una serie coreana／descansar／hacer la maleta／lavar la ropa／conducir → Estoy conduciendo.
 * 義文部分依作業簿影片目錄「現在進行式｜stare 動詞｜stare per」補充。
 */

/* ---------------- 西班牙文 ---------------- */

/** 併入既有的 es-v3「Presente continuo」動詞表 */
export const esProgressiveTables = [
  {
    title: '投影片：estar＋gerundio（現在分詞）',
    headers: ['人稱', 'estar 變化', '例句', '中文'],
    rows: [
      ['yo', 'estoy', 'Estoy comiendo.', '我正在吃。'],
      ['tú', 'estás', 'Te estás duchando.', '你正在淋浴。'],
      ['él / ella / usted', 'está', 'Está trabajando.', '他／她／您正在工作。'],
      ['nosotros', 'estamos', 'Estamos estudiando.', '我們正在學習。'],
      ['vosotros', 'estáis', 'Estáis jugando.', '你們正在玩。'],
      ['ellos / ustedes', 'están', 'Están viajando.', '他們正在旅行。'],
    ],
    note: '問「你在做什麼？」：¿Qué estás haciendo?（hacer 做）。反身動詞的代名詞可放 estar 前面（Te estás duchando），也可黏在副動詞後面（Estás duchándote）。',
  },
  {
    title: '投影片：現在分詞變化規則',
    headers: ['原型', '規則', '副動詞', '中文'],
    rows: [
      ['hablar', '-ar → -ando', 'hablando', '正在說'],
      ['comer', '-er → -iendo', 'comiendo', '正在吃'],
      ['escribir', '-ir → -iendo', 'escribiendo', '正在寫'],
      ['conducir', '-ir → -iendo', 'conduciendo', '正在開車'],
      ['decir', '不規則 e→i', 'diciendo', '正在說（saying）'],
      ['dormir', '不規則 o→u', 'durmiendo', '正在睡'],
      ['leer', '不規則 i→y', 'leyendo', '正在閱讀'],
      ['pedir', '不規則 e→i', 'pidiendo', '正在點、要求'],
      ['ir', '不規則', 'yendo', '正在去'],
    ],
  },
  {
    title: '投影片：生活片語',
    headers: ['例句', '中文'],
    rows: [
      ['¿Qué estás haciendo?', '你在做什麼？'],
      ['Estoy viendo una serie coreana.', '我正在看韓劇。'],
      ['Estoy descansando.', '我正在休息。'],
      ['Estoy haciendo la maleta.', '我正在準備行李。'],
      ['Estoy lavando la ropa.', '我正在洗衣服。'],
      ['Estoy conduciendo.', '我正在開車。'],
      ['Está lloviendo. / Está nevando.', '正在下雨。／正在下雪。'],
    ],
  },
];

export const esProgressiveDialogue = {
  id: 'es-p1',
  level: 'A1',
  source: '投影片：現在進行式',
  title: '¿Qué estás haciendo?',
  titleZh: '你在做什麼？',
  scene: '進行式',
  note: '現在進行式＝estar＋副動詞（-ando／-iendo）：estoy haciendo、está viendo、está durmiendo、estoy leyendo。',
  lines: [
    { speaker: 'Carmen', text: '¡Hola, Diego! ¿Qué estás haciendo?', zh: '嗨，Diego！你在做什麼？' },
    { speaker: 'Diego', text: 'Hola, Carmen. Estoy haciendo la maleta. Mañana me voy de viaje a Barcelona.', zh: '嗨，Carmen。我正在準備行李，明天要去巴塞隆納旅行。' },
    { speaker: 'Carmen', text: '¡Qué bien! ¿Y tu hermana?', zh: '真好！那你妹妹呢？' },
    { speaker: 'Diego', text: 'Está viendo una serie coreana en el salón.', zh: '她在客廳看韓劇。' },
    { speaker: 'Carmen', text: '¿Y tus padres?', zh: '那你爸媽呢？' },
    { speaker: 'Diego', text: 'Mi madre está lavando la ropa y mi padre está durmiendo en el sofá.', zh: '我媽在洗衣服，我爸在沙發上睡覺。' },
    { speaker: 'Carmen', text: 'Yo estoy descansando un poco. Estoy leyendo un libro muy bueno.', zh: '我在休息一下，正在讀一本很好看的書。' },
    { speaker: 'Diego', text: '¿Estás en casa?', zh: '妳在家嗎？' },
    { speaker: 'Carmen', text: 'No, estoy en el coche, pero no estoy conduciendo: está conduciendo mi novio.', zh: '不，我在車上，但不是我在開車，是我男朋友在開。' },
    { speaker: 'Diego', text: '¡Ja, ja! Bueno, te dejo, que estoy muy ocupado. ¡Hasta luego!', zh: '哈哈！好啦，不跟妳聊了，我很忙。再見！' },
    { speaker: 'Carmen', text: '¡Buen viaje!', zh: '旅途愉快！' },
  ],
  questions: [
    { q: '¿Qué está haciendo Diego?', a: 'Está haciendo la maleta.', zh: '他正在準備行李。' },
    { q: '¿Qué está haciendo su hermana?', a: 'Está viendo una serie coreana.', zh: '她正在看韓劇。' },
    { q: '¿Qué está haciendo el padre de Diego?', a: 'Está durmiendo en el sofá.', zh: '他正在沙發上睡覺。' },
    { q: '¿Qué está haciendo Carmen?', a: 'Está descansando y está leyendo un libro.', zh: '她在休息，正在讀書。' },
    { q: '¿Quién está conduciendo?', a: 'Está conduciendo el novio de Carmen.', zh: 'Carmen 的男朋友在開車。' },
  ],
};

export const esProgressiveReading = {
  id: 'es-r9',
  level: 'A1',
  theme: '進行式',
  title: 'Un sábado por la tarde',
  titleZh: '星期六下午',
  text:
    'Es sábado por la tarde y estoy en casa con mi familia. Todos {{están haciendo|hacer}} algo diferente. ' +
    'Mi madre {{está cocinando|cocinar}} una paella en la cocina y mi padre la {{está ayudando|ayudar}}. ' +
    'Mi hermano Pablo {{está jugando|jugar}} a los videojuegos en su habitación: ¡{{está gritando|gritar}} mucho! ' +
    'Mi abuela {{está leyendo|leer}} el periódico en el balcón y mi abuelo {{está durmiendo|dormir}} la siesta. ' +
    'El perro también {{está descansando|descansar}} debajo de la mesa. ' +
    '¿Y yo? Yo {{estoy escribiendo|escribir}} un mensaje a mi amiga Ana. ' +
    'Ella {{está viajando|viajar}} por Japón y me {{está diciendo|decir}} que allí {{está lloviendo|llover}}. ' +
    'Aquí, en cambio, hace sol. Es una tarde tranquila y feliz.',
  vocab: {
    hacer: { lemma: 'hacer', pos: '進行式（ellos）', zh: '做：haciendo（-er → -iendo）' },
    cocinar: { lemma: 'cocinar', pos: '進行式（ella）', zh: '煮飯：cocinando（-ar → -ando）' },
    ayudar: { lemma: 'ayudar', pos: '進行式（él）', zh: '幫忙：la está ayudando＝正在幫她' },
    jugar: { lemma: 'jugar', pos: '進行式（él）', zh: '玩：jugar a los videojuegos＝打電動' },
    gritar: { lemma: 'gritar', pos: '進行式（él）', zh: '大叫' },
    leer: { lemma: 'leer', pos: '進行式（ella）', zh: '閱讀：leyendo（不規則 i→y）' },
    dormir: { lemma: 'dormir', pos: '進行式（él）', zh: '睡：durmiendo（不規則 o→u）；dormir la siesta＝睡午覺' },
    descansar: { lemma: 'descansar', pos: '進行式（él）', zh: '休息' },
    escribir: { lemma: 'escribir', pos: '進行式（yo）', zh: '寫：escribiendo' },
    viajar: { lemma: 'viajar', pos: '進行式（ella）', zh: '旅行' },
    decir: { lemma: 'decir', pos: '進行式（ella）', zh: '說：diciendo（不規則 e→i）' },
    llover: { lemma: 'llover', pos: '進行式（天氣）', zh: '下雨：está lloviendo＝正在下雨' },
  },
  questions: [
    { type: 'mc', q: '¿Qué está cocinando la madre?', qZh: '媽媽在煮什麼？', options: ['Una paella（海鮮飯）', 'Una tortilla（烘蛋）', 'Una pizza（披薩）'], answer: 0, explain: '「Mi madre está cocinando una paella en la cocina」。' },
    { type: 'tf', q: 'El abuelo está leyendo el periódico.', qZh: '爺爺正在看報紙。', answer: false, explain: '看報紙的是奶奶（mi abuela está leyendo el periódico）；爺爺在睡午覺（está durmiendo la siesta）。' },
    { type: 'mc', q: '¿Qué tiempo hace en Japón?', qZh: '日本現在天氣怎樣？', options: ['Está lloviendo（正在下雨）', 'Hace sol（出太陽）', 'Está nevando（正在下雪）'], answer: 0, explain: 'Ana 說「allí está lloviendo」；出太陽的是這裡（aquí hace sol）。' },
  ],
};

export const esProgressiveExercises = [
  { id: 'es-pg1', level: 'A1', type: 'conjugation', sentence: 'Mi madre ___ la ropa.', verb: 'estar＋lavar', answers: ['está lavando'], explain: '進行式＝estar 變化＋副動詞：está lavando（-ar → -ando）。' },
  { id: 'es-pg2', level: 'A1', type: 'conjugation', sentence: 'Yo ___ un libro muy bueno.', verb: 'estar＋leer', answers: ['estoy leyendo'], explain: 'leer 的副動詞不規則：leyendo（兩個母音中間 i 變 y）。' },
  { id: 'es-pg3', level: 'A1', type: 'conjugation', sentence: '¿Qué ___ (tú)?', verb: 'estar＋hacer', answers: ['estás haciendo'], explain: '投影片的問句：¿Qué estás haciendo?（你在做什麼？）' },
  { id: 'es-pg4', level: 'A1', type: 'conjugation', sentence: 'Mi abuelo ___ la siesta.', verb: 'estar＋dormir', answers: ['está durmiendo'], explain: 'dormir 的副動詞不規則：durmiendo（o→u）。' },
  { id: 'es-pg5', level: 'A1', type: 'choice', prompt: 'decir（說）的副動詞是：', options: ['diciendo', 'deciendo', 'dicendo', 'diciando'], answer: 0, explain: 'decir → diciendo（e→i）。投影片的不規則：decir → diciendo、dormir → durmiendo、leer → leyendo。' },
  { id: 'es-pg6', level: 'A1', type: 'choice', prompt: '「現在正在下雨。」', options: ['Está lloviendo.', 'Es lloviendo.', 'Hace lloviendo.'], answer: 0, explain: '進行式一律用 estar：está lloviendo；也可以只說 Llueve.' },
  { id: 'es-pg7', level: 'A1', type: 'reorder', words: ['Estoy', 'viendo', 'una', 'serie', 'coreana.'], zh: '我正在看韓劇。', explain: 'ver → viendo；投影片片語：ver una serie coreana 看韓劇。' },
];

/* ---------------- 義大利文 ---------------- */

export const itProgressiveVerbs = [
  {
    id: 'it-v4',
    level: 'A1',
    source: '作業簿影片目錄：現在進行式｜stare｜stare per',
    title: 'Stare + gerundio',
    titleZh: '現在進行式',
    intro:
      '義大利文的現在進行式＝stare 的現在時＋副動詞（gerundio），表示「此刻正在做」。-are 動詞改成 -ando，-ere／-ire 動詞改成 -endo。習慣性、經常做的事用一般現在時就好（Lavoro in banca.），不用進行式。',
    tables: [
      {
        title: 'stare＋gerundio',
        headers: ['人稱', 'stare 變化', '例句', '中文'],
        rows: [
          ['io', 'sto', 'Sto mangiando.', '我正在吃。'],
          ['tu', 'stai', 'Stai lavorando?', '你正在工作嗎？'],
          ['lui / lei', 'sta', 'Sta dormendo.', '他／她正在睡覺。'],
          ['noi', 'stiamo', 'Stiamo studiando.', '我們正在讀書。'],
          ['voi', 'state', 'State giocando.', '你們正在玩。'],
          ['loro', 'stanno', 'Stanno viaggiando.', '他們正在旅行。'],
        ],
        note: '問「你在做什麼？」：Che cosa stai facendo?',
      },
      {
        title: '副動詞（gerundio）規則',
        headers: ['原型', '規則', '副動詞', '中文'],
        rows: [
          ['parlare', '-are → -ando', 'parlando', '正在說'],
          ['guardare', '-are → -ando', 'guardando', '正在看'],
          ['leggere', '-ere → -endo', 'leggendo', '正在讀'],
          ['scrivere', '-ere → -endo', 'scrivendo', '正在寫'],
          ['dormire', '-ire → -endo', 'dormendo', '正在睡'],
          ['partire', '-ire → -endo', 'partendo', '正在出發'],
          ['fare', '不規則', 'facendo', '正在做'],
          ['bere', '不規則', 'bevendo', '正在喝'],
          ['dire', '不規則', 'dicendo', '正在說（saying）'],
        ],
        note: '不規則的副動詞來自它們的舊字根：fare（facere）→ facendo、bere（bevere）→ bevendo、dire（dicere）→ dicendo。',
      },
      {
        title: '用法',
        headers: ['用法', '說明', '例句'],
        rows: [
          ['stare + gerundio', '此刻正在做', 'Che cosa stai facendo? Sto guardando un film.'],
          ['反身動詞', '代名詞放 stare 前面，或黏在副動詞後面', 'Mi sto lavando. = Sto lavandomi.'],
          ['天氣', '正在下雨、下雪', 'Sta piovendo. Sta nevicando.'],
          ['stare per + 原形', '正要、快要（還沒開始）', 'Sto per uscire. Il treno sta per partire.'],
        ],
      },
    ],
  },
];

export const itProgressiveDialogue = {
  id: 'it-p1',
  level: 'A1',
  title: 'Che cosa stai facendo?',
  titleZh: '你在做什麼？',
  scene: '進行式',
  note: '現在進行式＝stare＋副動詞（-ando／-endo）：sto preparando、sta guardando、sta dormendo、sto bevendo。stare per＋原形 = 正要……：sto per uscire。',
  lines: [
    { speaker: 'Giulia', text: 'Pronto, Marco? Che cosa stai facendo?', zh: '喂，Marco？你在做什麼？' },
    { speaker: 'Marco', text: 'Ciao Giulia! Sto preparando la valigia: domani parto per Napoli.', zh: '嗨，Giulia！我在整理行李，明天要去拿坡里。' },
    { speaker: 'Giulia', text: 'Che bello! E tua sorella?', zh: '真好！那你妹妹呢？' },
    { speaker: 'Marco', text: 'Sta guardando una serie coreana in salotto.', zh: '她在客廳看韓劇。' },
    { speaker: 'Giulia', text: 'E i tuoi genitori?', zh: '那你爸媽呢？' },
    { speaker: 'Marco', text: 'Mia madre sta lavando i piatti e mio padre sta dormendo sul divano.', zh: '我媽在洗碗，我爸在沙發上睡覺。' },
    { speaker: 'Giulia', text: "Io invece sto studiando per l'esame di italiano… ma adesso sto bevendo un caffè!", zh: '我在準備義大利文考試……不過現在正在喝咖啡！' },
    { speaker: 'Marco', text: 'Fai bene! Senti, sta piovendo da te?', zh: '做得好！對了，妳那邊在下雨嗎？' },
    { speaker: 'Giulia', text: 'Sì, sta piovendo forte. E a Napoli che tempo fa?', zh: '對，雨下得很大。拿坡里天氣怎樣？' },
    { speaker: 'Marco', text: "C'è il sole! Scusa, sto per uscire: ci sentiamo domani!", zh: '出太陽！抱歉，我正要出門，明天再聊！' },
    { speaker: 'Giulia', text: 'Va bene, buon viaggio!', zh: '好，旅途愉快！' },
  ],
  questions: [
    { q: 'Che cosa sta facendo Marco?', a: 'Sta preparando la valigia.', zh: '他正在整理行李。' },
    { q: 'Che cosa sta facendo sua sorella?', a: 'Sta guardando una serie coreana.', zh: '她正在看韓劇。' },
    { q: 'Che cosa sta facendo Giulia adesso?', a: 'Sta bevendo un caffè.', zh: '她正在喝咖啡。' },
    { q: 'Che tempo fa da Giulia?', a: 'Sta piovendo forte.', zh: '雨下得很大。' },
    { q: 'Che cosa sta per fare Marco?', a: 'Sta per uscire.', zh: '他正要出門。' },
  ],
};

export const itProgressiveReading = {
  id: 'it-r10',
  level: 'A1',
  theme: '進行式',
  title: 'In questo momento',
  titleZh: '此時此刻',
  text:
    'Sono le otto di sera e io sono sul balcone. Da qui vedo tutto il palazzo. ' +
    'Al primo piano la signora Bianchi {{sta cucinando|cucinare}}: che profumo di sugo! I suoi bambini {{stanno facendo|fare}} i compiti al tavolo della cucina. ' +
    'Al secondo piano un ragazzo {{sta suonando|suonare}} la chitarra e la sua ragazza {{sta cantando|cantare}}. ' +
    'Il signor Rossi {{sta leggendo|leggere}} il giornale e {{sta bevendo|bere}} un bicchiere di vino. ' +
    'Al terzo piano due studenti {{stanno studiando|studiare}} per un esame, ma uno dei due {{sta dormendo|dormire}} sul libro! ' +
    'E io? Io {{sto scrivendo|scrivere}} un messaggio alla mia amica Mei. Le {{sto dicendo|dire}} che la vita in Italia è bellissima.',
  vocab: {
    cucinare: { lemma: 'cucinare', pos: '進行式（lei）', zh: '煮飯：cucinando（-are → -ando）' },
    fare: { lemma: 'fare', pos: '進行式（loro）', zh: '做：facendo（不規則）；fare i compiti = 寫作業' },
    suonare: { lemma: 'suonare', pos: '進行式（lui）', zh: '彈奏（樂器）' },
    cantare: { lemma: 'cantare', pos: '進行式（lei）', zh: '唱歌' },
    leggere: { lemma: 'leggere', pos: '進行式（lui）', zh: '閱讀：leggendo（-ere → -endo）' },
    bere: { lemma: 'bere', pos: '進行式（lui）', zh: '喝：bevendo（不規則）' },
    studiare: { lemma: 'studiare', pos: '進行式（loro）', zh: '讀書' },
    dormire: { lemma: 'dormire', pos: '進行式（lui）', zh: '睡覺：dormendo（-ire → -endo）' },
    scrivere: { lemma: 'scrivere', pos: '進行式（io）', zh: '寫：scrivendo' },
    dire: { lemma: 'dire', pos: '進行式（io）', zh: '說：dicendo（不規則）；le sto dicendo = 我正在跟她說' },
  },
  questions: [
    { type: 'mc', q: 'Che cosa sta facendo la signora Bianchi?', qZh: 'Bianchi 太太在做什麼？', options: ['Sta cucinando（在煮飯）', 'Sta cantando（在唱歌）', 'Sta dormendo（在睡覺）'], answer: 0, explain: '「la signora Bianchi sta cucinando: che profumo di sugo!」' },
    { type: 'tf', q: 'Il signor Rossi sta bevendo un caffè.', qZh: 'Rossi 先生在喝咖啡。', answer: false, explain: '他在喝一杯葡萄酒：sta bevendo un bicchiere di vino。' },
    { type: 'mc', q: 'Che cosa sta facendo uno dei due studenti?', qZh: '兩個學生中的一個在做什麼？', options: ['Sta dormendo sul libro（趴在書上睡著）', 'Sta suonando la chitarra（在彈吉他）', 'Sta guardando la TV（在看電視）'], answer: 0, explain: '「uno dei due sta dormendo sul libro!」' },
  ],
};

export const itProgressiveExercises = [
  { id: 'it-pg1', level: 'A1', type: 'conjugation', sentence: 'Io ___ un film.', verb: 'stare＋guardare', answers: ['sto guardando'], explain: '進行式＝stare＋副動詞：sto guardando（-are → -ando）。' },
  { id: 'it-pg2', level: 'A1', type: 'conjugation', sentence: 'Che cosa ___ (tu)?', verb: 'stare＋fare', answers: ['stai facendo'], explain: 'fare 的副動詞不規則：facendo。Che cosa stai facendo? = 你在做什麼？' },
  { id: 'it-pg3', level: 'A1', type: 'conjugation', sentence: 'I bambini ___ i compiti.', verb: 'stare＋fare', answers: ['stanno facendo'], explain: 'loro：stanno＋facendo。' },
  { id: 'it-pg4', level: 'A1', type: 'conjugation', sentence: 'Il signor Rossi ___ un bicchiere di vino.', verb: 'stare＋bere', answers: ['sta bevendo'], explain: 'bere 的副動詞不規則：bevendo。' },
  { id: 'it-pg5', level: 'A1', type: 'choice', prompt: '「Sto per uscire.」的意思是：', options: ['我正要出門。', '我正在外面。', '我剛出門。'], answer: 0, explain: 'stare per＋原形 = 正要、快要做某事（還沒開始）。' },
  { id: 'it-pg6', level: 'A1', type: 'choice', prompt: 'dire（說）的副動詞是：', options: ['dicendo', 'direndo', 'diendo'], answer: 0, explain: 'dire → dicendo；fare → facendo；bere → bevendo。' },
  { id: 'it-pg7', level: 'A1', type: 'reorder', words: ['Sta', 'piovendo', 'forte', 'a', 'Milano.'], zh: '米蘭正在下大雨。', explain: '天氣的進行式：sta piovendo、sta nevicando。' },
];

/* ---------------- 主題字彙、一人獨白 ---------------- */

export const progressiveVocab = {
  get ['es-p2']() { return esProgressiveVocab2['es-p2']; },
  'es-p1': [
    ['投影片片語', [
      ['ver una serie coreana', '看韓劇'],
      ['hacer la maleta', '準備行李'],
      ['lavar la ropa', '洗衣服'],
      ['descansar', '休息'],
      ['conducir', '開車'],
    ]],
    ['副動詞', [
      ['haciendo / viendo', '正在做／正在看'],
      ['durmiendo / leyendo', '正在睡／正在讀（不規則）'],
      ['conduciendo', '正在開車'],
      ['Estoy muy ocupado.', '我很忙。'],
    ]],
  ],
  'it-p1': [
    ['在家裡 A casa', [
      ['preparare la valigia', '整理行李'],
      ['guardare una serie coreana', '看韓劇'],
      ['lavare i piatti', '洗碗'],
      ['dormire sul divano', '在沙發上睡覺'],
      ["studiare per l'esame", '準備考試'],
    ]],
    ['電話用語 Al telefono', [
      ['Pronto?', '喂？'],
      ['Senti…', '對了、聽我說……'],
      ['Sto per uscire.', '我正要出門。'],
      ['Ci sentiamo domani!', '明天再聊！'],
    ]],
  ],
};

const L = (text, zh) => ({ text, zh });

export const progressiveMonologues = {
  get ['es-p2']() { return esProgressiveMonologue2['es-p2']; },
  'es-p1': {
    speaker: 'Diego',
    voice: 'M',
    lines: [
      L('Ahora mismo estoy en casa y estoy haciendo la maleta.', '我現在在家，正在準備行李。'),
      L('Mañana me voy de viaje a Barcelona.', '明天我要去巴塞隆納旅行。'),
      L('Mi hermana está viendo una serie coreana en el salón.', '我妹妹在客廳看韓劇。'),
      L('Mi madre está lavando la ropa y mi padre está durmiendo en el sofá.', '我媽在洗衣服，我爸在沙發上睡覺。'),
      L('Mi amiga Carmen me está llamando por teléfono.', '我朋友 Carmen 正打電話給我。'),
      L('Ella está en el coche, pero no está conduciendo: está conduciendo su novio.', '她在車上，但不是她在開車，是她男朋友在開。'),
      L('¡Estoy muy ocupado, pero muy contento!', '我很忙，但很開心！'),
    ],
  },
  'it-p1': {
    speaker: 'Giulia',
    voice: 'F',
    lines: [
      L("In questo momento sto studiando per l'esame di italiano.", '我現在正在準備義大利文考試。'),
      L('Ma adesso sto bevendo un caffè, perché sono stanca.', '不過現在正在喝咖啡，因為我累了。'),
      L('Fuori sta piovendo forte.', '外面雨下得很大。'),
      L('Sto parlando al telefono con il mio amico Marco.', '我正在和朋友 Marco 講電話。'),
      L('Lui sta preparando la valigia, perché domani parte per Napoli.', '他在整理行李，因為明天要去拿坡里。'),
      L('Sua sorella sta guardando una serie coreana e suo padre sta dormendo sul divano.', '他妹妹在看韓劇，他爸爸在沙發上睡覺。'),
      L('A Napoli c’è il sole: che fortuna!', '拿坡里出太陽，真幸運！'),
    ],
  },
};

/* ---------------- 講義「西班牙語現在進行式生活實戰講義」＋手寫筆記＋學生作文 ---------------- */

/** 手寫筆記重點（併入 es-v3） */
export const esProgressiveNotesTable = {
  title: '手寫筆記重點（講義 p.3 Notas gramaticales）',
  headers: ['例句', '中文', '重點'],
  rows: [
    ['Estoy aprendiendo español.', '我正在學西班牙文。', 'aprender = estudiar 學習；aprender → aprendiendo'],
    ['¿Qué estás diciendo?', '你在說什麼？', 'decir → diciendo（不規則）'],
    ['¿Cuánto tiempo?', '多少時間？', 'tiempo＝時間（筆記寫成 ¿Quando tiempo?，正確是 ¿Cuánto tiempo?）'],
    ['¿Qué tiempo hace hoy?', '今天天氣如何？', 'tiempo＝天氣'],
    ['Hace buen tiempo. Hace mal tiempo.', '天氣很好。天氣很壞。', 'bueno／malo 放在陽性單數名詞前，要去掉 -o：buen、mal'],
    ['José es un hombre bueno.', 'José 是個好人。', '形容詞放名詞後：本性善良'],
    ['José es un gran hombre.', 'José 是個偉人。', 'grande 放名詞前縮成 gran，意思變成「偉大的」'],
    ['En Taiwán llueve mucho.', '台灣常下雨。', 'llover → llueve'],
    ['En Taiwán no nieva.', '台灣不下雪。', 'nevar → nieva；la nieve＝雪，Blancanieves＝白雪公主'],
    ['Ayer hizo mucho calor.', '昨天很熱。', 'hacer 的簡單過去式：hizo'],
    ['Ayer hubo tifón.', '昨天有颱風。', 'hay 的簡單過去式：hubo'],
    ['Me estoy acostando. Estoy acostándome.', '我正在躺下（上床睡覺）。', 'acostarse＝躺下；代名詞放 estar 前，或黏在副動詞後（補重音）'],
  ],
};

export const esProgressiveDialogue2 = {
  id: 'es-p2',
  level: 'A1',
  source: '講義：現在進行式生活實戰',
  title: '¿Dónde estás? ¿Qué estás haciendo?',
  titleZh: '你在哪裡？正在做什麼？（電話）',
  scene: '進行式',
  note: '¿Qué estás haciendo ahora mismo? = 你現在正在做什麼？電話聽不清楚時說：¿Qué dijiste? ¿Qué estás diciendo? Se corta la llamada.（電話斷斷續續）',
  lines: [
    { speaker: 'Sofía', text: '¡Hola! ¿Qué estás haciendo ahora mismo?', zh: '嗨！你現在正在做什麼？' },
    { speaker: 'Ana', text: '¡Hola, Sofía! Pues ahora estoy desayunando y estoy aprendiendo español.', zh: '嗨，Sofía！我現在正在吃早餐，也在學西班牙文。' },
    { speaker: 'Sofía', text: '¡Vaya! ¿Qué dijiste? ¿Qué estás diciendo? Se corta la llamada.', zh: '哎呀！你剛剛說什麼？你在說什麼？電話斷斷續續的。' },
    { speaker: 'Ana', text: 'Digo que luego voy al parque porque estoy leyendo un libro nuevo, y por la noche mi novio y yo estamos viendo una película.', zh: '我說等一下要去公園，因為我正在看一本新書；晚上我和男朋友要看電影。' },
    { speaker: 'Sofía', text: '¡Genial! Aquí en Taiwán llueve mucho, así que no saldré de casa.', zh: '太好了！台灣這裡雨下很大，所以我不出門了。' },
  ],
  questions: [
    { q: '¿Qué está haciendo Ana ahora mismo?', a: 'Está desayunando y está aprendiendo español.', zh: '她正在吃早餐，也在學西班牙文。' },
    { q: '¿Por qué Sofía pregunta «¿Qué estás diciendo?»?', a: 'Porque se corta la llamada.', zh: '因為電話斷斷續續的。' },
    { q: '¿Adónde va Ana luego?', a: 'Va al parque.', zh: '她要去公園。' },
    { q: '¿Qué tiempo hace donde está Sofía?', a: 'Llueve mucho.', zh: '雨下很大。' },
    { q: '¿Sofía va a salir de casa?', a: 'No, no saldrá de casa.', zh: '不，她不出門。' },
  ],
};

export const esProgressiveReading2 = {
  id: 'es-r10',
  level: 'A2',
  theme: '進行式',
  source: '講義：現在進行式生活實戰',
  title: 'Mi fin de semana',
  titleZh: '我的台北充實週末',
  text:
    'Hoy es sábado y hace un día estupendo en Taipéi: no {{está lloviendo|llover}} y el cielo {{está soleado|soleado}}. ' +
    'Por la mañana, {{estoy desayunando|desayunar}} en una cafetería {{acogedora}} mientras tomo un café con leche y {{estoy aprendiendo|aprender}} español con mi móvil. ' +
    'Después, voy al gimnasio donde {{estoy haciendo yoga|hacer yoga}} para relajarme. ' +
    'Al mediodía, voy al Parque Daan; allí {{estoy leyendo|leer}} una novela maravillosa bajo un árbol. ' +
    'Por la tarde, tengo una {{cita}} con mi novio: {{estamos viendo|ver}} una película en el cine. ' +
    'Finalmente, por la noche volvemos a casa, {{estamos cocinando|cocinar}} la cena juntos y, antes de dormir, {{me estoy acostando|acostarse}} temprano en el sofá para descansar. ' +
    '¡Es un día perfecto!',
  vocab: {
    llover: { lemma: 'llover', pos: '進行式（天氣）', zh: '下雨：no está lloviendo＝沒在下雨' },
    soleado: { lemma: 'soleado', pos: '形容詞', zh: '晴朗的：el cielo está soleado' },
    desayunar: { lemma: 'desayunar', pos: '進行式（yo）', zh: '吃早餐：desayunando（-ar → -ando）' },
    acogedora: { lemma: 'acogedor', pos: '形容詞（陰性）', zh: '溫馨舒適的' },
    aprender: { lemma: 'aprender', pos: '進行式（yo）', zh: '學習（＝estudiar）：aprendiendo' },
    'hacer yoga': { lemma: 'hacer yoga', pos: '進行式（yo）', zh: '做瑜伽：haciendo' },
    leer: { lemma: 'leer', pos: '進行式（yo）', zh: '閱讀：leyendo（雙母音夾擊 y）' },
    cita: { lemma: 'la cita', pos: '名詞（陰性）', zh: '約會；tener una cita con…＝和……有約' },
    ver: { lemma: 'ver', pos: '進行式（nosotros）', zh: '看：viendo' },
    cocinar: { lemma: 'cocinar', pos: '進行式（nosotros）', zh: '煮：cocinando；cocinar la cena＝煮晚餐' },
    acostarse: { lemma: 'acostarse', pos: '反身・進行式（yo）', zh: '躺下、上床睡覺：me estoy acostando＝estoy acostándome' },
  },
  analysis: [
    { text: 'Hoy es sábado y hace un día estupendo en Taipéi: no está lloviendo y el cielo está soleado.', zh: '今天是星期六，台北天氣棒極了：沒有下雨，天空很晴朗。', note: 'hace un día estupendo＝天氣好極了；está lloviendo／está soleado 是天氣的「進行中狀態」。' },
    { text: 'Por la mañana, estoy desayunando en una cafetería acogedora mientras tomo un café con leche y estoy aprendiendo español con mi móvil.', zh: '早上，我在一家溫馨的咖啡館吃早餐，一邊喝拿鐵，一邊用手機學西班牙文。', note: 'mientras＝一邊……一邊……；aprender = estudiar 學習。' },
    { text: 'Después, voy al gimnasio donde estoy haciendo yoga para relajarme.', zh: '之後，我去健身房做瑜伽放鬆一下。', note: 'hacer → haciendo；relajarme：反身動詞原形，代名詞黏在後面。' },
    { text: 'Al mediodía, voy al Parque Daan; allí estoy leyendo una novela maravillosa bajo un árbol.', zh: '中午，我去大安森林公園，在樹下讀一本很棒的小說。', note: 'leer → leyendo（不規則）。' },
    { text: 'Por la tarde, tengo una cita con mi novio: estamos viendo una película en el cine.', zh: '下午我和男朋友有約：我們在電影院看電影。', note: 'ver → viendo；tener una cita con…＝和……有約。' },
    { text: 'Finalmente, por la noche volvemos a casa, estamos cocinando la cena juntos y, antes de dormir, me estoy acostando temprano en el sofá para descansar.', zh: '最後，晚上我們回家，一起煮晚餐；睡覺前，我早早躺在沙發上休息。', note: 'me estoy acostando＝estoy acostándome（acostarse 躺下）。' },
    { text: '¡Es un día perfecto!', zh: '真是完美的一天！' },
  ],
  questions: [
    { type: 'mc', q: '¿Qué tiempo hace hoy en Taipéi?', qZh: '今天台北天氣如何？', options: ['No está lloviendo y el cielo está soleado（沒下雨、晴朗）', 'Está lloviendo mucho（雨下很大）', 'Está nublado（陰天）'], answer: 0, explain: '「no está lloviendo y el cielo está soleado」。' },
    { type: 'tf', q: 'Por la mañana está leyendo una novela en el Parque Daan.', qZh: '她早上在大安公園讀小說。', answer: false, explain: '早上她在咖啡館吃早餐、學西班牙文；讀小說是中午（Al mediodía）。' },
    { type: 'mc', q: '¿Qué hace con su novio por la tarde?', qZh: '她下午和男朋友做什麼？', options: ['Están viendo una película en el cine（在電影院看電影）', 'Están haciendo yoga（做瑜伽）', 'Están cocinando（煮飯）'], answer: 0, explain: '「Por la tarde, tengo una cita con mi novio: estamos viendo una película en el cine.」煮晚餐是晚上。' },
  ],
};

/** 學生作文（使用者手寫，2026.11.21 星期六） */
export const esDiaryReading = {
  id: 'es-r11',
  level: 'A1',
  theme: '進行式',
  source: '我的作文 2026.11.21',
  title: 'Mi sábado',
  titleZh: '我的星期六（作文・2026/11/21）',
  text:
    'Hoy es sábado y hace {{buen tiempo|buen tiempo}}. ' +
    'Estoy {{tomando una clase|tomar una clase}} de español {{en línea}} y {{lavando la ropa|lavar la ropa}} en la {{lavadora}}. ' +
    'Después de clase, {{iré|ir}} a la cafetería a trabajar y desayunar.',
  vocab: {
    'buen tiempo': { lemma: 'hacer buen tiempo', pos: '片語', zh: '天氣好（bueno 在陽性名詞前變 buen）' },
    'tomar una clase': { lemma: 'tomar una clase', pos: '片語・進行式', zh: '上課；也可以說 Estoy aprendiendo español（我正在學西班牙文）' },
    'en línea': { lemma: 'en línea', pos: '片語', zh: '線上（也說 online）' },
    'lavar la ropa': { lemma: 'lavar la ropa', pos: '片語・進行式', zh: '洗衣服' },
    lavadora: { lemma: 'la lavadora', pos: '名詞（陰性）', zh: '洗衣機' },
    ir: { lemma: 'ir', pos: '未來式（yo）', zh: '我將會去：iré（ir 的未來式）' },
  },
  analysis: [
    { text: 'Hoy es sábado y hace buen tiempo.', zh: '今天是星期六，天氣很好。', note: 'hace buen tiempo：bueno 在陽性單數名詞 tiempo 前要變成 buen。' },
    { text: 'Estoy tomando una clase de español en línea y lavando la ropa en la lavadora.', zh: '我正在上線上西班牙文課，同時用洗衣機洗衣服。', note: '兩個進行式共用一個 estoy：Estoy tomando… y lavando…。手寫稿的 lavandora 要改成 lavadora（洗衣機）。tomando una clase 也可以改成 aprendiendo español。' },
    { text: 'Después de clase, iré a la cafetería a trabajar y desayunar.', zh: '下課後，我會去咖啡館工作、吃早餐。', note: 'iré＝ir 的未來式（我將去）；ir a＋原形＝去做某事。手寫稿要修正：Despues → Después、cafeteria → cafetería、trabrjar → trabajar。' },
  ],
  grammar: [
    {
      title: '寫作重點',
      points: [
        '現在進行式描寫「此刻」：Estoy tomando una clase… y lavando la ropa…（同一個主詞，第二個 estoy 可以省略）。',
        '天氣：Hoy hace buen tiempo／mal tiempo。',
        '接下來的計畫：iré a…（未來式）或 voy a ir a…（ir a＋原形）。',
        '注意重音：Después、cafetería、línea。',
      ],
    },
  ],
  questions: [
    { type: 'tf', q: 'Hoy hace mal tiempo.', qZh: '今天天氣不好。', answer: false, explain: '「hace buen tiempo」：天氣很好。' },
    { type: 'mc', q: '¿Qué está haciendo ahora?', qZh: '作者現在正在做什麼？', options: ['Está tomando una clase de español en línea y lavando la ropa', 'Está trabajando en la cafetería', 'Está desayunando'], answer: 0, explain: '去咖啡館工作、吃早餐是下課後（Después de clase）的計畫。' },
  ],
};

export const esProgressiveExercises2 = [
  // 講義「隨堂進行式與語法練習題」（附參考答案）
  { id: 'es-pgh1', level: 'A1', type: 'conjugation', sentence: 'Ahora ___ español en la cafetería.', verb: 'aprender，yo', answers: ['estoy aprendiendo'], explain: 'estoy aprendiendo（aprender = estudiar 學習）。（講義練習 1）' },
  { id: 'es-pgh2', level: 'A1', type: 'conjugation', sentence: '¿Qué ___? No te oigo bien.', verb: 'decir，tú', answers: ['estás diciendo'], explain: 'estás diciendo（不規則分詞：decir → diciendo）。（講義練習 2）' },
  { id: 'es-pgh3', level: 'A1', type: 'conjugation', sentence: 'Estoy muy cansado, ya ___ en la cama.', verb: 'acostarse，yo', answers: ['me estoy acostando', 'estoy acostándome'], explain: 'me estoy acostando 或 estoy acostándome（acostarse 躺下／上床睡覺）。（講義練習 3）' },
  { id: 'es-pgh4', level: 'A1', type: 'conjugation', sentence: 'En el parque Daan ___ una novela.', verb: 'leer，yo', answers: ['estoy leyendo'], explain: 'estoy leyendo（不規則分詞：leer → leyendo）。（講義練習 4）' },
  { id: 'es-pgh5', level: 'A1', type: 'conjugation', sentence: 'Mi novio y yo ___ una película.', verb: 'ver，nosotros', answers: ['estamos viendo'], explain: 'estamos viendo（ver → viendo）。「mi novio y yo」＝nosotros。（講義練習 5）' },
  // 手寫筆記
  { id: 'es-pgh6', level: 'A1', type: 'choice', prompt: 'Hoy hace ___ tiempo.（今天天氣很好）', options: ['buen', 'bueno', 'buena'], answer: 0, explain: 'bueno 放在陽性單數名詞前要去掉 -o：buen tiempo。malo 也一樣：mal tiempo。（手寫筆記）' },
  { id: 'es-pgh7', level: 'A2', type: 'choice', prompt: '「José 是個偉人。」', options: ['José es un gran hombre.', 'José es un hombre grande.', 'José es un hombre bueno.'], answer: 0, explain: 'grande 放名詞前縮成 gran，意思是「偉大的」；放名詞後是「高大的」。un hombre bueno＝好人。（手寫筆記）' },
  { id: 'es-pgh8', level: 'A2', type: 'choice', prompt: 'Ayer ___ mucho calor.（昨天很熱）', options: ['hizo', 'hace', 'hubo'], answer: 0, explain: '天氣用 hacer，簡單過去式是 hizo。（手寫筆記）' },
  { id: 'es-pgh9', level: 'A2', type: 'choice', prompt: 'Ayer ___ tifón.（昨天有颱風）', options: ['hubo', 'hizo', 'hay'], answer: 0, explain: 'hay 的簡單過去式是 hubo：Ayer hubo tifón.（手寫筆記）' },
  { id: 'es-pgh10', level: 'A1', type: 'choice', prompt: '「多少時間？」怎麼說？', options: ['¿Cuánto tiempo?', '¿Qué tiempo?', '¿Cuándo tiempo?'], answer: 0, explain: 'tiempo 可以是「時間」也可以是「天氣」：¿Cuánto tiempo?（多少時間）vs. ¿Qué tiempo hace hoy?（今天天氣如何）。（手寫筆記）' },
  { id: 'es-pgh11', level: 'A1', type: 'reorder', words: ['Estoy', 'tomando', 'una', 'clase', 'de', 'español', 'en', 'línea.'], zh: '我正在上線上西班牙文課。', explain: '出自我的作文：tomar una clase＝上課；en línea＝線上。' },
];

export const esProgressiveVocab2 = {
  'es-p2': [
    ['電話用語 Al teléfono', [
      ['¿Qué estás haciendo ahora mismo?', '你現在正在做什麼？'],
      ['¿Qué dijiste?', '你剛剛說什麼？'],
      ['¿Qué estás diciendo?', '你在說什麼？'],
      ['Se corta la llamada.', '電話斷斷續續的。'],
      ['No te oigo bien.', '我聽不清楚。'],
    ]],
    ['計畫 Planes', [
      ['luego', '等一下、之後'],
      ['un libro nuevo', '一本新書'],
      ['por la noche', '晚上'],
      ['no saldré de casa', '我不會出門（salir 的未來式）'],
    ]],
  ],
};

export const esProgressiveMonologue2 = {
  'es-p2': {
    speaker: 'Ana',
    voice: 'F',
    lines: [
      L('Hoy es sábado y estoy muy contenta.', '今天是星期六，我很開心。'),
      L('Ahora mismo estoy desayunando y estoy aprendiendo español con mi móvil.', '我現在正在吃早餐，用手機學西班牙文。'),
      L('Mi amiga Sofía me está llamando, pero se corta la llamada.', '我朋友 Sofía 正打電話給我，但電話斷斷續續的。'),
      L('Luego voy al parque, porque estoy leyendo un libro nuevo.', '等一下我要去公園，因為我正在看一本新書。'),
      L('Por la noche, mi novio y yo vamos a ver una película.', '晚上我和男朋友要去看電影。'),
      L('Sofía, en cambio, no saldrá de casa, porque allí llueve mucho.', '但 Sofía 不出門，因為她那裡雨下很大。'),
    ],
  },
};

/* ---------------- 改成主詞「我」（yo／io）＋解答 ---------------- */
// 仿照〈Marina si prepara → io〉的改寫：全文（改過的動詞標示「原文 → 我」）、逐句對照、改寫步驟、題目

/** 〈Un sábado por la tarde〉改成主詞 yo：家人做的事都換成「我」來做 */
export const esProgressiveYoReading = {
  id: 'es-r-yo',
  level: 'A1',
  theme: '進行式',
  source: '改寫練習：Un sábado por la tarde',
  title: 'Un sábado por la tarde（→ yo）',
  titleZh: '改成主詞「我」：星期六下午（解答）',
  text:
    'Es sábado por la tarde y estoy en casa sin mi familia, así que hoy {{estoy haciendo|hacer}} de todo. ' +
    'A las dos {{estoy cocinando|cocinar}} una paella en la cocina y nadie me {{está ayudando|ayudar}}. ' +
    'A las tres {{estoy jugando|jugar}} a los videojuegos en {{mi habitación|mi}}: ¡{{estoy gritando|gritar}} mucho! ' +
    'A las cuatro {{estoy leyendo|leer}} el periódico en el balcón y a las cinco {{estoy durmiendo|dormir}} la siesta. ' +
    'El perro también {{está descansando|descansar}} debajo de la mesa. ' +
    'Ahora {{estoy escribiendo|escribir}} un mensaje a mi amiga Ana. ' +
    'Ella {{está viajando|viajar}} por Japón y allí {{está lloviendo|llover}}. ' +
    'Yo le {{estoy diciendo|decir}} que aquí, en cambio, hace sol. Es una tarde tranquila y feliz.',
  vocab: {
    hacer: { lemma: 'hacer', pos: 'ellos → yo', zh: 'Todos están haciendo algo diferente → estoy haciendo de todo（hacer de todo＝什麼都做）' },
    cocinar: { lemma: 'cocinar', pos: 'ella → yo', zh: 'Mi madre está cocinando → estoy cocinando' },
    ayudar: { lemma: 'ayudar', pos: 'él → nadie（受詞 la → me）', zh: 'mi padre la está ayudando → nadie me está ayudando（主詞 nadie 是第三人稱，所以還是 está；被幫的人變成「我」：la → me）' },
    jugar: { lemma: 'jugar', pos: 'él → yo', zh: 'Pablo está jugando → estoy jugando' },
    mi: { lemma: 'su → mi', pos: '所有格', zh: 'en su habitación → en mi habitación（所有格跟著主詞改）' },
    gritar: { lemma: 'gritar', pos: 'él → yo', zh: '¡está gritando! → ¡estoy gritando!' },
    leer: { lemma: 'leer', pos: 'ella → yo', zh: 'Mi abuela está leyendo → estoy leyendo（leyendo 不規則 i→y）' },
    dormir: { lemma: 'dormir', pos: 'él → yo', zh: 'mi abuelo está durmiendo → estoy durmiendo（durmiendo 不規則 o→u）' },
    descansar: { lemma: 'descansar', pos: '不變（el perro）', zh: '主詞還是 el perro（狗），所以維持 está descansando' },
    escribir: { lemma: 'escribir', pos: 'yo（原文就是 yo）', zh: 'Yo estoy escribiendo → Ahora estoy escribiendo（原文已經是我）' },
    viajar: { lemma: 'viajar', pos: '不變（ella＝Ana）', zh: '主詞是 Ana，維持 está viajando' },
    llover: { lemma: 'llover', pos: '不變（天氣）', zh: '天氣沒有人稱，永遠是 está lloviendo' },
    decir: { lemma: 'decir', pos: 'ella → yo（受詞 me → le）', zh: 'Ana me está diciendo → yo le estoy diciendo（改成「我」跟她說；diciendo 不規則 e→i）' },
  },
  analysis: [
    { text: 'Es sábado por la tarde y estoy en casa sin mi familia, así que hoy estoy haciendo de todo.', zh: '星期六下午，家人都不在，我一個人在家，所以今天什麼事都我來做。', note: '原文：estoy en casa con mi familia. Todos están haciendo algo diferente → sin mi familia… estoy haciendo de todo（ellos → yo：están → estoy）。' },
    { text: 'A las dos estoy cocinando una paella en la cocina y nadie me está ayudando.', zh: '兩點，我在廚房煮海鮮飯，沒有人幫我。', note: '原文：Mi madre está cocinando… y mi padre la está ayudando → estoy cocinando… y nadie me está ayudando。nadie 是第三人稱單數，動詞不變；受詞 la（她）→ me（我）。' },
    { text: 'A las tres estoy jugando a los videojuegos en mi habitación: ¡estoy gritando mucho!', zh: '三點，我在房間裡打電動：我叫得好大聲！', note: '原文：Mi hermano Pablo está jugando… en su habitación: ¡está gritando! → estoy jugando… en mi habitación: ¡estoy gritando!（所有格 su → mi）' },
    { text: 'A las cuatro estoy leyendo el periódico en el balcón y a las cinco estoy durmiendo la siesta.', zh: '四點，我在陽台看報紙；五點，我在睡午覺。', note: '原文：Mi abuela está leyendo… y mi abuelo está durmiendo → estoy leyendo… estoy durmiendo。家人原本「同時」在做的事，改成我在不同時間做，所以加上 A las cuatro、a las cinco。' },
    { text: 'El perro también está descansando debajo de la mesa.', zh: '狗也在桌子底下休息。', note: '不變：主詞還是 el perro，所以維持 está descansando。改寫時只改「我」做的動作。' },
    { text: 'Ahora estoy escribiendo un mensaje a mi amiga Ana.', zh: '現在我正在寫訊息給朋友 Ana。', note: '原文：¿Y yo? Yo estoy escribiendo… → 原文本來就是 yo，只把 ¿Y yo? 換成 Ahora。' },
    { text: 'Ella está viajando por Japón y allí está lloviendo.', zh: '她正在日本旅行，那裡在下雨。', note: '不變：主詞是 Ana（ella）；天氣 está lloviendo 沒有人稱。' },
    { text: 'Yo le estoy diciendo que aquí, en cambio, hace sol.', zh: '我跟她說，這裡倒是出太陽。', note: '原文：me está diciendo que allí está lloviendo（她跟我說）→ Yo le estoy diciendo que aquí hace sol（我跟她說）。主詞 ella → yo：está → estoy；受詞 me（我）→ le（她）。' },
    { text: 'Es una tarde tranquila y feliz.', zh: '這是個平靜又快樂的下午。', note: '不變。' },
  ],
  grammar: [
    {
      title: '改成主詞 yo 的步驟',
      points: [
        '先找出每個進行式的主詞，只改「我」做的動作：está／están → estoy，副動詞（-ando／-iendo）不變。',
        '不規則副動詞照抄：leyendo、durmiendo、diciendo、haciendo。',
        '所有格跟著改：su habitación → mi habitación。',
        '受詞代名詞也要跟著換：la está ayudando（幫她）→ me está ayudando（幫我）；me está diciendo（跟我說）→ le estoy diciendo（跟她說）。',
        '主詞不是我的不改：el perro está descansando、Ana está viajando、está lloviendo（天氣）。',
      ],
    },
    {
      title: '對照：原文 → yo',
      points: [
        'están haciendo → estoy haciendo（做）',
        'está cocinando → estoy cocinando（煮）',
        'está jugando · está gritando → estoy jugando · estoy gritando（玩、大叫）',
        'está leyendo · está durmiendo → estoy leyendo · estoy durmiendo（讀、睡）',
        'me está diciendo → le estoy diciendo（說）',
      ],
    },
  ],
  questions: [
    { type: 'mc', q: '«Mi madre está cocinando» → yo:', qZh: '改成主詞 yo 是？', options: ['Estoy cocinando', 'Estás cocinando', 'Estoy cocinado'], answer: 0, explain: 'yo → estoy；副動詞 cocinando 不變（cocinado 是過去分詞，不是副動詞）。' },
    { type: 'mc', q: '«Pablo está jugando en su habitación» → yo:', qZh: '改成主詞 yo 是？', options: ['Estoy jugando en mi habitación', 'Estoy jugando en su habitación', 'Está jugando en mi habitación'], answer: 0, explain: '動詞 está → estoy，所有格 su → mi 也要一起改。' },
    { type: 'mc', q: '«Mi abuelo está durmiendo la siesta» → yo:', qZh: '改成主詞 yo 是？', options: ['Estoy durmiendo la siesta', 'Estoy dormiendo la siesta', 'Estoy durmendo la siesta'], answer: 0, explain: 'dormir 的副動詞不規則：durmiendo（o→u）。' },
    { type: 'tf', q: '«El perro está descansando» también cambia a «estoy descansando».', qZh: '「狗在休息」也要改成 estoy descansando。', answer: false, explain: '主詞還是 el perro（狗），不是我，所以維持 está descansando。' },
  ],
};

/** 〈Un sábado por la tarde → yo〉填空（解答即正確答案） */
const yo = (n, sentence, verb, answer, from) => ({
  id: `es-pyo${n}`,
  level: 'A1',
  type: 'conjugation',
  sentence,
  verb: `${verb}，改成 yo`,
  answers: [answer],
  explain: `原文：${from} → yo：${answer}。（改寫練習：Un sábado por la tarde）`,
});

export const esProgressiveYoExercises = [
  yo(1, 'Hoy ___ de todo.', 'estar＋hacer', 'estoy haciendo', 'Todos están haciendo'),
  yo(2, 'A las dos ___ una paella en la cocina.', 'estar＋cocinar', 'estoy cocinando', 'Mi madre está cocinando'),
  yo(3, 'A las tres ___ a los videojuegos.', 'estar＋jugar', 'estoy jugando', 'Mi hermano Pablo está jugando'),
  yo(4, '¡___ mucho!', 'estar＋gritar', 'estoy gritando', '¡Está gritando mucho!'),
  yo(5, 'A las cuatro ___ el periódico en el balcón.', 'estar＋leer', 'estoy leyendo', 'Mi abuela está leyendo'),
  yo(6, 'A las cinco ___ la siesta.', 'estar＋dormir', 'estoy durmiendo', 'Mi abuelo está durmiendo'),
  yo(7, 'Yo le ___ que aquí hace sol.', 'estar＋decir', 'estoy diciendo', 'Ella me está diciendo'),
];

/** 〈In questo momento〉改成主詞 io：鄰居做的事都換成「我」在不同時間做 */
export const itProgressiveIoReading = {
  id: 'it-r-io',
  level: 'A1',
  theme: '進行式',
  source: '改寫練習：In questo momento',
  title: 'La mia serata（In questo momento → io）',
  titleZh: '改成主詞「我」：我的晚上（解答）',
  text:
    'Stasera sono a casa e ogni ora faccio una cosa diversa. ' +
    'Alle sei {{sto cucinando|cucinare}}: che profumo di sugo! ' +
    'Alle sette {{sto facendo|fare}} i compiti al tavolo della cucina. ' +
    'Alle otto {{sto suonando|suonare}} la chitarra e {{sto cantando|cantare}}. ' +
    'Alle nove {{sto leggendo|leggere}} il giornale e {{sto bevendo|bere}} un bicchiere di vino. ' +
    'Alle dieci {{sto studiando|studiare}} per un esame, ma… {{sto dormendo|dormire}} sul libro! ' +
    'E adesso? Adesso {{sto scrivendo|scrivere}} un messaggio alla mia amica Mei. Le {{sto dicendo|dire}} che la vita in Italia è bellissima.',
  vocab: {
    cucinare: { lemma: 'cucinare', pos: 'lei → io', zh: 'la signora Bianchi sta cucinando → sto cucinando' },
    fare: { lemma: 'fare', pos: 'loro → io', zh: 'I suoi bambini stanno facendo i compiti → sto facendo i compiti（facendo 不規則）' },
    suonare: { lemma: 'suonare', pos: 'lui → io', zh: 'un ragazzo sta suonando → sto suonando' },
    cantare: { lemma: 'cantare', pos: 'lei → io', zh: 'la sua ragazza sta cantando → sto cantando' },
    leggere: { lemma: 'leggere', pos: 'lui → io', zh: 'Il signor Rossi sta leggendo → sto leggendo' },
    bere: { lemma: 'bere', pos: 'lui → io', zh: 'sta bevendo → sto bevendo（bevendo 不規則）' },
    studiare: { lemma: 'studiare', pos: 'loro → io', zh: 'due studenti stanno studiando → sto studiando' },
    dormire: { lemma: 'dormire', pos: 'lui → io', zh: 'uno dei due sta dormendo → sto dormendo' },
    scrivere: { lemma: 'scrivere', pos: 'io（原文就是 io）', zh: 'Io sto scrivendo → 不變' },
    dire: { lemma: 'dire', pos: 'io（原文就是 io）', zh: 'Le sto dicendo → 不變（dicendo 不規則）' },
  },
  analysis: [
    { text: 'Stasera sono a casa e ogni ora faccio una cosa diversa.', zh: '今晚我在家，每個小時做一件不同的事。', note: '原文：Sono le otto di sera e io sono sul balcone. Da qui vedo tutto il palazzo. → 鄰居們「同時」在做的事，改成我在不同時間做，所以後面每句加上時間（Alle sei、Alle sette…）。' },
    { text: 'Alle sei sto cucinando: che profumo di sugo!', zh: '六點，我在煮飯：番茄醬汁好香！', note: '原文：la signora Bianchi sta cucinando → sto cucinando（lei → io：sta → sto）。' },
    { text: 'Alle sette sto facendo i compiti al tavolo della cucina.', zh: '七點，我在廚房餐桌寫作業。', note: '原文：I suoi bambini stanno facendo i compiti → sto facendo i compiti（loro → io：stanno → sto）。' },
    { text: 'Alle otto sto suonando la chitarra e sto cantando.', zh: '八點，我在彈吉他、唱歌。', note: '原文：un ragazzo sta suonando… e la sua ragazza sta cantando → sto suonando… e sto cantando（兩個不同的人，現在都是我）。' },
    { text: 'Alle nove sto leggendo il giornale e sto bevendo un bicchiere di vino.', zh: '九點，我在看報紙、喝一杯葡萄酒。', note: '原文：Il signor Rossi sta leggendo… e sta bevendo → sto leggendo… e sto bevendo。' },
    { text: 'Alle dieci sto studiando per un esame, ma… sto dormendo sul libro!', zh: '十點，我在準備考試，可是……我趴在書上睡著了！', note: '原文：due studenti stanno studiando…, ma uno dei due sta dormendo → sto studiando…, ma sto dormendo。' },
    { text: 'E adesso? Adesso sto scrivendo un messaggio alla mia amica Mei.', zh: '那現在呢？現在我在寫訊息給朋友 Mei。', note: '原文：E io? Io sto scrivendo… → 原文本來就是 io，只把 E io? 換成 E adesso?' },
    { text: 'Le sto dicendo che la vita in Italia è bellissima.', zh: '我跟她說，在義大利的生活棒極了。', note: '不變：原文已經是 io（le＝跟她）。' },
  ],
  grammar: [
    {
      title: '改成主詞 io 的步驟',
      points: [
        '先找出每個進行式的主詞，把 sta／stanno 換成 io 的 sto；副動詞（-ando／-endo）不變。',
        '不規則副動詞照抄：facendo（fare）、bevendo（bere）、dicendo（dire）。',
        '原文好幾個人「同時」在做的事，改成一個人做時，加上時間：Alle sei…, alle sette…。',
        '原文本來就是 io 的句子不用改：sto scrivendo、le sto dicendo。',
      ],
    },
    {
      title: '對照：原文 → io',
      points: [
        'sta cucinando → sto cucinando（煮飯）',
        'stanno facendo → sto facendo（做）',
        'sta suonando · sta cantando → sto suonando · sto cantando（彈奏、唱歌）',
        'sta leggendo · sta bevendo → sto leggendo · sto bevendo（讀、喝）',
        'stanno studiando · sta dormendo → sto studiando · sto dormendo（讀書、睡覺）',
      ],
    },
  ],
  questions: [
    { type: 'mc', q: '«I bambini stanno facendo i compiti» → io:', qZh: '改成主詞 io 是？', options: ['Sto facendo i compiti', 'Stanno facendo i compiti', 'Sto faciendo i compiti'], answer: 0, explain: 'loro → io：stanno → sto；fare 的副動詞是 facendo（不規則）。' },
    { type: 'mc', q: '«Il signor Rossi sta bevendo un bicchiere di vino» → io:', qZh: '改成主詞 io 是？', options: ['Sto bevendo un bicchiere di vino', 'Sto berendo un bicchiere di vino', 'Sta bevendo un bicchiere di vino'], answer: 0, explain: 'lui → io：sta → sto；bere 的副動詞是 bevendo（不規則）。' },
    { type: 'mc', q: '«Uno dei due sta dormendo sul libro» → io:', qZh: '改成主詞 io 是？', options: ['Sto dormendo sul libro', 'Sto dormindo sul libro', 'Stai dormendo sul libro'], answer: 0, explain: 'io → sto；-ire 動詞的副動詞是 -endo：dormendo。stai 是 tu 的形式。' },
  ],
};

/** 〈In questo momento → io〉填空（解答即正確答案） */
const ioP = (n, sentence, verb, answer, from) => ({
  id: `it-pio${n}`,
  level: 'A1',
  type: 'conjugation',
  sentence,
  verb: `${verb}，改成 io`,
  answers: [answer],
  explain: `原文：${from} → io：${answer}。（改寫練習：In questo momento）`,
});

export const itProgressiveIoExercises = [
  ioP(1, 'Alle sei ___: che profumo di sugo!', 'stare＋cucinare', 'sto cucinando', 'la signora Bianchi sta cucinando'),
  ioP(2, 'Alle sette ___ i compiti.', 'stare＋fare', 'sto facendo', 'I suoi bambini stanno facendo'),
  ioP(3, 'Alle otto ___ la chitarra.', 'stare＋suonare', 'sto suonando', 'un ragazzo sta suonando'),
  ioP(4, 'Alle nove ___ il giornale.', 'stare＋leggere', 'sto leggendo', 'Il signor Rossi sta leggendo'),
  ioP(5, 'E ___ un bicchiere di vino.', 'stare＋bere', 'sto bevendo', 'sta bevendo'),
  ioP(6, 'Alle dieci ___ per un esame.', 'stare＋studiare', 'sto studiando', 'due studenti stanno studiando'),
  ioP(7, 'Ma… ___ sul libro!', 'stare＋dormire', 'sto dormendo', 'uno dei due sta dormendo'),
];
