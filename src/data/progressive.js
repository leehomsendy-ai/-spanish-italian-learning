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
