/**
 * 數量句子（學習單第 8 頁 Medidas／Misure）延伸：情境對話＋短文＋一人獨白＋練習
 *   句型：hay ↔ ci sono、pesar ↔ pesare、durar ↔ durare、medir ↔ misurare／essere alto、
 *         grados ↔ gradi、litros ↔ litri、millones de ↔ milioni di
 *   使用者手寫句（學習單第 8 頁下方）改寫進短文：
 *     ✗ Taipei tiene unos dos milliones cuatrocientos mil de habitantes.
 *     ✓ Taipéi tiene unos dos millones cuatrocientos mil habitantes.（millones 一個 l；後面還有數字，不加 de）
 *     ✗ Nueva Taipei tiene unos cuatro millones de habitantes.
 *     ✓ Nuevo Taipéi tiene unos cuatro millones de habitantes.（城市名當陽性：Nuevo Taipéi）
 */

const L = (speaker, text, zh) => ({ speaker, text, zh });
const Q = (q, a, zh) => ({ q, a, zh });
const M = (text, zh) => ({ text, zh });

// ---------------- 西班牙文 ----------------
export const esMeasureDialogues = [
  {
    id: 'es-mz1',
    level: 'A1',
    title: '¿Cuántos habitantes tiene Taipéi?',
    titleZh: '台北有多少人口？',
    scene: '數量・介紹台灣',
    source: '改編自學習單第 8 頁〈Medidas〉',
    note: '人口：tiene unos dos millones cuatrocientos mil habitantes（millones 後面還有數字，不加 de）；整數百萬才加 de：cuatro millones de habitantes。距離 hay…kilómetros、時間 dura…、高度 mide…metros、溫度 hay…grados。',
    lines: [
      L('Carlos', 'Mei, ¿cuántos habitantes tiene Taiwán?', '美，台灣有多少人口？'),
      L('Mei', 'Tiene unos veintitrés millones de habitantes.', '大約兩千三百萬人。'),
      L('Carlos', '¿Y Taipéi? ¿Es muy grande?', '那台北呢？很大嗎？'),
      L('Mei', 'Taipéi tiene unos dos millones cuatrocientos mil habitantes, pero Nuevo Taipéi tiene unos cuatro millones.', '台北大約兩百四十萬人，不過新北大約有四百萬人。'),
      L('Carlos', '¡Qué grande! ¿Cuántos kilómetros hay de Taipéi a Kaohsiung?', '好大！台北到高雄有幾公里？'),
      L('Mei', 'Hay unos trescientos sesenta kilómetros. En tren de alta velocidad, el viaje dura una hora y media.', '大約三百六十公里。搭高鐵要一個半小時。'),
      L('Carlos', '¡Qué rápido! ¿Y qué tiempo hace en verano?', '好快！那夏天天氣怎麼樣？'),
      L('Mei', 'Hace mucho calor. A veces hay treinta y cinco grados.', '很熱。有時候三十五度。'),
      L('Carlos', '¡Uf! ¿Y cuánto mide el Taipéi 101?', '呼！那台北 101 有多高？'),
      L('Mei', 'Mide quinientos ocho metros. Desde arriba se ve toda la ciudad.', '五百零八公尺。從上面可以看到整個城市。'),
      L('Carlos', '¿Y la montaña más alta de Taiwán?', '那台灣最高的山呢？'),
      L('Mei', 'Es el monte Jade. Mide casi cuatro mil metros.', '是玉山。將近四千公尺高。'),
      L('Carlos', '¡Quiero ir a Taiwán este verano!', '我今年夏天想去台灣！'),
      L('Mei', '¡Pero lleva siempre una botella de dos litros de agua!', '那你要隨身帶一瓶兩公升的水喔！'),
    ],
    questions: [
      Q('¿Cuántos habitantes tiene Taiwán?', 'Tiene unos veintitrés millones de habitantes.', '大約兩千三百萬人。'),
      Q('¿Cuántos habitantes tiene Taipéi?', 'Tiene unos dos millones cuatrocientos mil habitantes.', '大約兩百四十萬人。'),
      Q('¿Cuántos kilómetros hay de Taipéi a Kaohsiung?', 'Hay unos trescientos sesenta kilómetros.', '大約三百六十公里。'),
      Q('¿Cuánto dura el viaje en tren de alta velocidad?', 'Dura una hora y media.', '要一個半小時。'),
      Q('¿Cuántos grados hay a veces en verano?', 'A veces hay treinta y cinco grados.', '有時候三十五度。'),
      Q('¿Cuánto mide el Taipéi 101?', 'Mide quinientos ocho metros.', '五百零八公尺。'),
    ],
  },
  {
    id: 'es-mz2',
    level: 'A1',
    title: 'En la consulta',
    titleZh: '看醫生：量體溫、體重、身高',
    scene: '數量・看醫生',
    source: '改編自學習單第 8 頁〈Medidas〉',
    note: '醫生對病人用 usted：¿Cuánto pesa? ¿Cuánto mide?（對朋友用 tú：¿Cuánto pesas? ¿Cuánto mides?）。發燒：tiene treinta y nueve grados；療程多久：dura cinco días；喝水：dos litros de agua。',
    lines: [
      L('Médica', 'Buenos días, Luis. ¿Qué le pasa?', '早安，Luis。您哪裡不舒服？'),
      L('Luis', 'Me siento mal. Creo que tengo fiebre.', '我覺得不舒服。我想我發燒了。'),
      L('Médica', 'Vamos a ver… Tiene treinta y nueve grados. Sí, tiene fiebre.', '我們來看看……三十九度。對，您發燒了。'),
      L('Luis', '¡Treinta y nueve! Por eso me duele la cabeza.', '三十九度！難怪我頭痛。'),
      L('Médica', '¿Cuánto pesa usted?', '您體重多少？'),
      L('Luis', 'Peso setenta y dos kilos.', '我七十二公斤。'),
      L('Médica', '¿Y cuánto mide?', '身高呢？'),
      L('Luis', 'Mido un metro setenta y cinco.', '我一百七十五公分。'),
      L('Médica', 'Muy bien. Tome este jarabe tres veces al día. El tratamiento dura cinco días.', '很好。這個糖漿一天吃三次。療程五天。'),
      L('Luis', '¿Puedo ir al trabajo?', '我可以去上班嗎？'),
      L('Médica', 'No, descanse en casa y beba dos litros de agua al día.', '不行，在家休息，每天喝兩公升的水。'),
      L('Luis', 'Muchas gracias, doctora.', '非常謝謝您，醫生。'),
    ],
    questions: [
      Q('¿Cuántos grados de fiebre tiene Luis?', 'Tiene treinta y nueve grados.', '他發燒三十九度。'),
      Q('¿Cuánto pesa Luis?', 'Pesa setenta y dos kilos.', '他七十二公斤。'),
      Q('¿Cuánto mide Luis?', 'Mide un metro setenta y cinco.', '他一百七十五公分。'),
      Q('¿Cuántas veces al día tiene que tomar el jarabe?', 'Tres veces al día.', '一天三次。'),
      Q('¿Cuánto dura el tratamiento?', 'Dura cinco días.', '療程五天。'),
      Q('¿Cuánta agua tiene que beber al día?', 'Dos litros de agua al día.', '每天兩公升的水。'),
    ],
  },
];

export const esMeasureReading = {
  id: 'es-r12',
  level: 'A2',
  theme: '數量句子',
  source: '學習單第 8 頁＋我的手寫句',
  title: 'Taiwán en números',
  titleZh: '數字看台灣（含手寫句修正）',
  text:
    'Me llamo Mei y vivo en Taipéi, la capital de Taiwán. ' +
    'Taiwán es una isla pequeña, pero tiene unos veintitrés {{millones de|millones de}} habitantes. ' +
    'Taipéi tiene unos {{dos millones cuatrocientos mil|dos millones cuatrocientos mil}} habitantes y {{Nuevo Taipéi|Nuevo Taipéi}}, la ciudad de al lado, tiene unos cuatro millones de habitantes. ' +
    'De Taipéi a Kaohsiung {{hay|haber}} unos trescientos sesenta kilómetros. En tren de alta velocidad, el viaje {{dura|durar}} una hora y media. ' +
    'El edificio más famoso de Taipéi es el Taipéi 101: {{mide|medir}} quinientos ocho metros. ' +
    'La montaña más alta de Taiwán es el monte Jade, que mide casi cuatro mil metros. ' +
    'En verano hace mucho calor: a veces hay treinta y cinco {{grados|grados}}. Por eso siempre llevo una botella de dos {{litros|litros}} de agua. ' +
    'En el mercado nocturno compro {{medio kilo|medio kilo}} de mangos: ¡en Taiwán son muy dulces!',
  vocab: {
    'millones de': { lemma: 'millones de＋名詞', pos: '數量', zh: '整數百萬後面接名詞要加 de：veintitrés millones de habitantes' },
    'dos millones cuatrocientos mil': { lemma: 'dos millones cuatrocientos mil', pos: '數字', zh: '2,400,000（兩百四十萬）。millones 後面還有數字，就不加 de：…cuatrocientos mil habitantes' },
    'Nuevo Taipéi': { lemma: 'Nuevo Taipéi', pos: '地名', zh: '新北市（城市名當陽性：Nuevo，不是 Nueva）' },
    haber: { lemma: 'haber（hay）', pos: '動詞', zh: '有（距離）：hay trescientos sesenta kilómetros' },
    durar: { lemma: 'durar', pos: '動詞', zh: '持續多久：el viaje dura una hora y media' },
    medir: { lemma: 'medir（e→i）', pos: '動詞', zh: '量起來有多長／多高：mide quinientos ocho metros' },
    grados: { lemma: 'el grado', pos: '名詞（陽性）', zh: '度（溫度）：hay treinta y cinco grados' },
    litros: { lemma: 'el litro', pos: '名詞（陽性）', zh: '公升：una botella de dos litros de agua' },
    'medio kilo': { lemma: 'medio kilo', pos: '數量', zh: '半公斤（medio 前面不加 un）' },
  },
  analysis: [
    { text: 'Taiwán es una isla pequeña, pero tiene unos veintitrés millones de habitantes.', zh: '台灣是個小島，但有大約兩千三百萬人。', note: 'unos／unas＋數字＝大約；整數百萬＋de＋名詞。' },
    { text: 'Taipéi tiene unos dos millones cuatrocientos mil habitantes y Nuevo Taipéi, la ciudad de al lado, tiene unos cuatro millones de habitantes.', zh: '台北大約有兩百四十萬人，旁邊的新北大約有四百萬人。', note: '修正手寫句：milliones → millones（一個 l）；dos millones cuatrocientos mil 後面不加 de；Nueva Taipei → Nuevo Taipéi（Taipéi 有重音）。' },
    { text: 'De Taipéi a Kaohsiung hay unos trescientos sesenta kilómetros.', zh: '台北到高雄大約三百六十公里。', note: '距離用 hay：De A a B hay…kilómetros。' },
    { text: 'En tren de alta velocidad, el viaje dura una hora y media.', zh: '搭高鐵要一個半小時。', note: 'durar＝持續；hora 是陰性 → una hora y media。' },
    { text: 'El edificio más famoso de Taipéi es el Taipéi 101: mide quinientos ocho metros.', zh: '台北最有名的建築是台北 101：高五百零八公尺。', note: '高度、長度用 medir：mide＋數字＋metros。' },
    { text: 'En verano hace mucho calor: a veces hay treinta y cinco grados.', zh: '夏天很熱：有時候三十五度。', note: '天氣用 hacer；溫度用 hay…grados（義文 ci sono…gradi）。' },
    { text: 'Por eso siempre llevo una botella de dos litros de agua.', zh: '所以我總是帶一瓶兩公升的水。', note: 'una botella de dos litros de agua（義文用 da：una bottiglia d’acqua da due litri）。' },
    { text: 'En el mercado nocturno compro medio kilo de mangos: ¡en Taiwán son muy dulces!', zh: '我在夜市買半公斤芒果：台灣的芒果很甜！', note: 'medio kilo（不說 un medio kilo）。' },
  ],
  grammar: [
    {
      title: '手寫句修正',
      points: [
        '✗ Taipei tiene unos dos milliones cuatrocientos mil de habitantes. → ✓ Taipéi tiene unos dos millones cuatrocientos mil habitantes.',
        '拼法：millón／millones 是 m-i-ll-o-n，ll 後面直接接 o，沒有 i（✗ milliones）；複數 millones 不寫重音。',
        '加不加 de：數字「剛好停在 millones」才加 de（cuatro millones de habitantes）；後面還接 mil、百位數就不加（dos millones cuatrocientos mil habitantes）。',
        '✗ Nueva Taipei → ✓ Nuevo Taipéi：城市名一般當陽性；西文拼法 Taipéi 有重音。',
      ],
    },
    {
      title: '數量句型總整理',
      points: ['hay＋數字＋名詞（距離、人數）', 'durar：el viaje dura una hora y media', 'medir：mide quinientos ocho metros／mido un metro setenta', 'hay treinta y cinco grados；tiene treinta y nueve grados（發燒）', 'una botella de dos litros de agua；medio kilo de mangos'],
    },
  ],
  questions: [
    { type: 'mc', q: '¿Cuántos habitantes tiene Taipéi?', qZh: '台北有多少人口？', options: ['Unos dos millones cuatrocientos mil', 'Unos cuatro millones', 'Unos veintitrés millones'], answer: 0, explain: '「Taipéi tiene unos dos millones cuatrocientos mil habitantes」；四百萬是新北，兩千三百萬是全台灣。' },
    { type: 'tf', q: 'El viaje de Taipéi a Kaohsiung en tren de alta velocidad dura tres horas.', qZh: '台北到高雄搭高鐵要三小時。', answer: false, explain: '「el viaje dura una hora y media」：一個半小時。' },
    { type: 'mc', q: '¿Cuánto mide el Taipéi 101?', qZh: '台北 101 多高？', options: ['Quinientos ocho metros', 'Cuatro mil metros', 'Trescientos sesenta metros'], answer: 0, explain: '「mide quinientos ocho metros」；將近四千公尺的是玉山。' },
    { type: 'mc', q: '¿Qué compra Mei en el mercado nocturno?', qZh: '美在夜市買什麼？', options: ['Medio kilo de mangos', 'Un kilo de fresas', 'Dos litros de agua'], answer: 0, explain: '「compro medio kilo de mangos」。' },
  ],
};

export const esMeasureExercises = [
  { id: 'es-mz-e1', level: 'A1', type: 'choice', prompt: 'Taipéi tiene unos dos millones cuatrocientos mil ___ habitantes.', options: ['（不加）', 'de'], answer: 0, explain: 'millones 後面還有數字（cuatrocientos mil），不加 de：…cuatrocientos mil habitantes。' },
  { id: 'es-mz-e2', level: 'A1', type: 'choice', prompt: 'Nuevo Taipéi tiene unos cuatro millones ___ habitantes.', options: ['de', '（不加）'], answer: 0, explain: '數字剛好停在 millones，後面接名詞要加 de：cuatro millones de habitantes。' },
  { id: 'es-mz-e3', level: 'A1', type: 'choice', prompt: '「兩百萬」的正確拼法：', options: ['dos millones', 'dos milliones', 'dos millónes'], answer: 0, explain: 'millón → millones：ll 後面直接接 o（不是 milliones），複數不寫重音。' },
  { id: 'es-mz-e4', level: 'A1', type: 'reorder', words: ['El', 'Taipéi', '101', 'mide', 'quinientos', 'ocho', 'metros.'], zh: '台北 101 高五百零八公尺。', explain: '高度用 medir：mide＋數字＋metros。' },
  { id: 'es-mz-e5', level: 'A1', type: 'choice', prompt: '醫生問病人（usted）：「您多高？」', options: ['¿Cuánto mide?', '¿Cuánto mides?', '¿Cuánto pesa?'], answer: 0, explain: '對 usted 用第三人稱：¿Cuánto mide?；對朋友 ¿Cuánto mides?；pesa 是問體重。' },
  { id: 'es-mz-e6', level: 'A1', type: 'conjugation', sentence: 'El tratamiento ___ cinco días.', verb: 'durar', answers: ['dura'], explain: '「療程持續五天」：el tratamiento dura cinco días。' },
];

// ---------------- 義大利文 ----------------
export const itMeasureDialogues = [
  {
    id: 'it-mz1',
    level: 'A1',
    title: 'Quanti abitanti ha Taipei?',
    titleZh: '台北有多少人口？',
    scene: '數量・介紹台灣',
    source: '改編自學習單第 8 頁〈Misure〉',
    note: '人口：ha circa ventitré milioni di abitanti（整數百萬＋di）；due milioni e quattrocentomila abitanti 不加 di。建築或山的高度用 essere alto/a（西文 medir）：è alto cinquecentootto metri。距離 ci sono…chilometri、溫度 ci sono…gradi。',
    lines: [
      L('Marco', 'Mei, quanti abitanti ha Taiwan?', '美，台灣有多少人口？'),
      L('Mei', 'Ha circa ventitré milioni di abitanti.', '大約兩千三百萬人。'),
      L('Marco', 'E Taipei? È molto grande?', '那台北呢？很大嗎？'),
      L('Mei', 'Taipei ha circa due milioni e quattrocentomila abitanti, ma Nuova Taipei ne ha circa quattro milioni.', '台北大約兩百四十萬人，不過新北大約有四百萬人。'),
      L('Marco', 'Più di Roma! Quanti chilometri ci sono da Taipei a Kaohsiung?', '比羅馬還多！台北到高雄有幾公里？'),
      L('Mei', "Ci sono circa trecentosessanta chilometri. Con il treno ad alta velocità il viaggio dura un'ora e mezza.", '大約三百六十公里。搭高鐵要一個半小時。'),
      L('Marco', "Che veloce! E che tempo fa d'estate?", '好快！那夏天天氣怎麼樣？'),
      L('Mei', 'Fa molto caldo. A volte ci sono trentacinque gradi.', '很熱。有時候三十五度。'),
      L('Marco', 'Mamma mia! E quanto è alto il Taipei 101?', '我的天！那台北 101 有多高？'),
      L('Mei', 'È alto cinquecentootto metri. Da lassù si vede tutta la città.', '五百零八公尺。從上面可以看到整個城市。'),
      L('Marco', 'E la montagna più alta di Taiwan?', '那台灣最高的山呢？'),
      L('Mei', 'È il Monte Jade. È alto quasi quattromila metri.', '是玉山。將近四千公尺高。'),
      L('Marco', "Voglio andare a Taiwan quest'estate!", '我今年夏天想去台灣！'),
      L('Mei', "Ma porta sempre una bottiglia d'acqua da due litri!", '那你要隨身帶一瓶兩公升的水喔！'),
    ],
    questions: [
      Q('Quanti abitanti ha Taiwan?', 'Ha circa ventitré milioni di abitanti.', '大約兩千三百萬人。'),
      Q('Quanti abitanti ha Taipei?', 'Ha circa due milioni e quattrocentomila abitanti.', '大約兩百四十萬人。'),
      Q('Quanti chilometri ci sono da Taipei a Kaohsiung?', 'Ci sono circa trecentosessanta chilometri.', '大約三百六十公里。'),
      Q('Quanto dura il viaggio con il treno ad alta velocità?', "Dura un'ora e mezza.", '要一個半小時。'),
      Q("Quanti gradi ci sono a volte d'estate?", 'A volte ci sono trentacinque gradi.', '有時候三十五度。'),
      Q('Quanto è alto il Taipei 101?', 'È alto cinquecentootto metri.', '五百零八公尺。'),
    ],
  },
  {
    id: 'it-mz2',
    level: 'A1',
    title: 'Dal medico',
    titleZh: '看醫生：量體溫、體重、身高',
    scene: '數量・看醫生',
    source: '改編自學習單第 8 頁〈Misure〉',
    note: '醫生對病人用 Lei：Quanto pesa? Quanto è alto?（對朋友用 tu：Quanto pesi? Quanto sei alto?）。發燒：ha trentanove di febbre（西文 tiene treinta y nueve grados）；身高：sono alto un metro e settantacinque（義文要加 e）。',
    lines: [
      L('Dottoressa', 'Buongiorno, Luca. Che cosa si sente?', '早安，Luca。您哪裡不舒服？'),
      L('Luca', 'Mi sento male. Credo di avere la febbre.', '我覺得不舒服。我想我發燒了。'),
      L('Dottoressa', 'Vediamo… Ha trentanove di febbre.', '我們來看看……您發燒三十九度。'),
      L('Luca', 'Trentanove! Ecco perché ho mal di testa.', '三十九度！難怪我頭痛。'),
      L('Dottoressa', 'Quanto pesa?', '您體重多少？'),
      L('Luca', 'Peso settantadue chili.', '我七十二公斤。'),
      L('Dottoressa', 'E quanto è alto?', '身高呢？'),
      L('Luca', 'Sono alto un metro e settantacinque.', '我一百七十五公分。'),
      L('Dottoressa', 'Bene. Prenda questo sciroppo tre volte al giorno. La cura dura cinque giorni.', '好的。這個糖漿一天吃三次。療程五天。'),
      L('Luca', 'Posso andare al lavoro?', '我可以去上班嗎？'),
      L('Dottoressa', "No, resti a casa e beva due litri d'acqua al giorno.", '不行，在家休息，每天喝兩公升的水。'),
      L('Luca', 'Grazie mille, dottoressa.', '非常謝謝您，醫生。'),
    ],
    questions: [
      Q('Quanta febbre ha Luca?', 'Ha trentanove di febbre.', '他發燒三十九度。'),
      Q('Quanto pesa Luca?', 'Pesa settantadue chili.', '他七十二公斤。'),
      Q('Quanto è alto Luca?', 'È alto un metro e settantacinque.', '他一百七十五公分。'),
      Q('Quante volte al giorno deve prendere lo sciroppo?', 'Tre volte al giorno.', '一天三次。'),
      Q('Quanto dura la cura?', 'Dura cinque giorni.', '療程五天。'),
      Q('Quanta acqua deve bere al giorno?', "Due litri d'acqua al giorno.", '每天兩公升的水。'),
    ],
  },
];

export const itMeasureReading = {
  id: 'it-r14',
  level: 'A2',
  theme: '數量句子',
  source: '學習單第 8 頁＋我的手寫句（義文版）',
  title: 'Taiwan in numeri',
  titleZh: '數字看台灣',
  text:
    'Mi chiamo Mei e abito a Taipei, la capitale di Taiwan. ' +
    "Taiwan è un'isola piccola, ma ha circa ventitré {{milioni di|milioni di}} abitanti. " +
    'Taipei ha circa {{due milioni e quattrocentomila|due milioni e quattrocentomila}} abitanti e {{Nuova Taipei|Nuova Taipei}}, la città vicina, ha circa quattro milioni di abitanti. ' +
    'Da Taipei a Kaohsiung {{ci sono|esserci}} circa trecentosessanta chilometri. Con il treno ad alta velocità il viaggio {{dura|durare}} un\'ora e mezza. ' +
    "L'edificio più famoso di Taipei è il Taipei 101: {{è alto|essere alto}} cinquecentootto metri. " +
    'La montagna più alta di Taiwan è il Monte Jade, alto quasi quattromila metri. ' +
    "D'estate fa molto caldo: a volte ci sono trentacinque {{gradi|gradi}}. Per questo porto sempre una bottiglia d'acqua {{da due litri|da due litri}}. " +
    'Al mercato notturno compro {{mezzo chilo|mezzo chilo}} di mango: a Taiwan sono dolcissimi!',
  vocab: {
    'milioni di': { lemma: 'milioni di＋名詞', pos: '數量', zh: '整數百萬後面接名詞要加 di：ventitré milioni di abitanti' },
    'due milioni e quattrocentomila': { lemma: 'due milioni e quattrocentomila', pos: '數字', zh: '2,400,000（兩百四十萬）；後面還有數字就不加 di' },
    'Nuova Taipei': { lemma: 'Nuova Taipei', pos: '地名', zh: '新北市（義文用陰性 Nuova，城市 la città）' },
    esserci: { lemma: 'esserci（ci sono）', pos: '動詞', zh: '有（距離）：ci sono trecentosessanta chilometri' },
    durare: { lemma: 'durare', pos: '動詞', zh: '持續多久：il viaggio dura un’ora e mezza' },
    'essere alto': { lemma: 'essere alto/a', pos: '片語', zh: '有多高：è alto cinquecentootto metri（西文 mide）' },
    gradi: { lemma: 'il grado', pos: '名詞（陽性）', zh: '度：ci sono trentacinque gradi' },
    'da due litri': { lemma: 'da due litri', pos: '片語', zh: '兩公升裝的（容量用 da；西文 de dos litros）' },
    'mezzo chilo': { lemma: 'mezzo chilo', pos: '數量', zh: '半公斤（mezzo 前面不加 un）' },
  },
  analysis: [
    { text: "Taiwan è un'isola piccola, ma ha circa ventitré milioni di abitanti.", zh: '台灣是個小島，但有大約兩千三百萬人。', note: 'circa＋數字＝大約（西文 unos）；milioni di＋名詞。' },
    { text: 'Taipei ha circa due milioni e quattrocentomila abitanti e Nuova Taipei, la città vicina, ha circa quattro milioni di abitanti.', zh: '台北大約有兩百四十萬人，旁邊的新北大約有四百萬人。', note: '義文百萬後面接數字常加 e：due milioni e quattrocentomila；quattrocentomila 連在一起寫。' },
    { text: "Da Taipei a Kaohsiung ci sono circa trecentosessanta chilometri.", zh: '台北到高雄大約三百六十公里。', note: '距離用 ci sono：Da A a B ci sono…chilometri。' },
    { text: "Con il treno ad alta velocità il viaggio dura un'ora e mezza.", zh: '搭高鐵要一個半小時。', note: "un'ora e mezza（西文 una hora y media）。" },
    { text: "L'edificio più famoso di Taipei è il Taipei 101: è alto cinquecentootto metri.", zh: '台北最有名的建築是台北 101：高五百零八公尺。', note: '高度用 essere alto/a；cinquecentootto 連寫（508）。' },
    { text: "D'estate fa molto caldo: a volte ci sono trentacinque gradi.", zh: '夏天很熱：有時候三十五度。', note: '天氣用 fare；溫度用 ci sono…gradi。' },
    { text: "Per questo porto sempre una bottiglia d'acqua da due litri.", zh: '所以我總是帶一瓶兩公升的水。', note: '容量用 da（西文 de）。' },
    { text: 'Al mercato notturno compro mezzo chilo di mango: a Taiwan sono dolcissimi!', zh: '我在夜市買半公斤芒果：台灣的芒果超甜！', note: 'mango 複數不變；dolcissimi＝非常甜（-issimo）。' },
  ],
  grammar: [
    {
      title: '西義對照（人口與數量）',
      points: [
        '西 Taipéi tiene unos dos millones cuatrocientos mil habitantes. ↔ 義 Taipei ha circa due milioni e quattrocentomila abitanti.',
        '西 millones de ↔ 義 milioni di；後面還有數字時兩種語言都不加 de／di。',
        '西 Nuevo Taipéi ↔ 義 Nuova Taipei。',
        '高度：西 mide 508 metros ↔ 義 è alto 508 metri。',
        '容量：西 una botella de dos litros de agua ↔ 義 una bottiglia d’acqua da due litri。',
      ],
    },
  ],
  questions: [
    { type: 'mc', q: 'Quanti abitanti ha Taipei?', qZh: '台北有多少人口？', options: ['Circa due milioni e quattrocentomila', 'Circa quattro milioni', 'Circa ventitré milioni'], answer: 0, explain: '「Taipei ha circa due milioni e quattrocentomila abitanti」；四百萬是新北。' },
    { type: 'tf', q: 'Il viaggio da Taipei a Kaohsiung con il treno ad alta velocità dura tre ore.', qZh: '台北到高雄搭高鐵要三小時。', answer: false, explain: "「il viaggio dura un'ora e mezza」：一個半小時。" },
    { type: 'mc', q: 'Quanto è alto il Taipei 101?', qZh: '台北 101 多高？', options: ['Cinquecentootto metri', 'Quattromila metri', 'Trecentosessanta metri'], answer: 0, explain: '「è alto cinquecentootto metri」。' },
    { type: 'mc', q: 'Che cosa compra Mei al mercato notturno?', qZh: '美在夜市買什麼？', options: ['Mezzo chilo di mango', 'Un chilo di fragole', "Due litri d'acqua"], answer: 0, explain: '「compro mezzo chilo di mango」。' },
  ],
};

export const itMeasureExercises = [
  { id: 'it-mz-e1', level: 'A1', type: 'choice', prompt: 'Nuova Taipei ha circa quattro milioni ___ abitanti.', options: ['di', '（不加）'], answer: 0, explain: '整數百萬＋di＋名詞：quattro milioni di abitanti。' },
  { id: 'it-mz-e2', level: 'A1', type: 'choice', prompt: '「新北市」義文怎麼說？', options: ['Nuova Taipei', 'Nuovo Taipei', 'Nueva Taipei'], answer: 0, explain: '義文用陰性 Nuova Taipei（西文 Nuevo Taipéi）。' },
  { id: 'it-mz-e3', level: 'A1', type: 'choice', prompt: '「台北 101 高五百零八公尺。」', options: ['Il Taipei 101 è alto cinquecentootto metri.', 'Il Taipei 101 ha cinquecentootto metri.', 'Il Taipei 101 fa cinquecentootto metri.'], answer: 0, explain: '高度用 essere alto/a（西文 mide）。' },
  { id: 'it-mz-e4', level: 'A1', type: 'reorder', words: ['Ha', 'trentanove', 'di', 'febbre.'], zh: '您發燒三十九度。', explain: '發燒：avere＋數字＋di febbre。' },
  { id: 'it-mz-e5', level: 'A1', type: 'choice', prompt: '醫生問病人（Lei）：「您多高？」', options: ['Quanto è alto?', 'Quanto sei alto?', 'Quanto pesa?'], answer: 0, explain: '對 Lei 用第三人稱：Quanto è alto/a?；對朋友 Quanto sei alto/a?' },
  { id: 'it-mz-e6', level: 'A1', type: 'conjugation', sentence: 'La cura ___ cinque giorni.', verb: 'durare', answers: ['dura'], explain: '「療程持續五天」：la cura dura cinque giorni。' },
];

// ---------------- 一人獨白 ----------------
export const measureMonologues = {
  'es-mz1': {
    speaker: 'Mei',
    voice: 'F',
    lines: [
      M('Me llamo Mei y soy de Taipéi.', '我叫美，來自台北。'),
      M('Taiwán tiene unos veintitrés millones de habitantes.', '台灣大約有兩千三百萬人。'),
      M('Taipéi tiene unos dos millones cuatrocientos mil habitantes y Nuevo Taipéi tiene unos cuatro millones.', '台北大約兩百四十萬人，新北大約四百萬人。'),
      M('De Taipéi a Kaohsiung hay unos trescientos sesenta kilómetros.', '台北到高雄大約三百六十公里。'),
      M('En tren de alta velocidad, el viaje dura una hora y media.', '搭高鐵要一個半小時。'),
      M('El Taipéi 101 mide quinientos ocho metros.', '台北 101 高五百零八公尺。'),
      M('En verano a veces hay treinta y cinco grados, así que siempre llevo dos litros de agua.', '夏天有時候三十五度，所以我總是帶兩公升的水。'),
    ],
  },
  'es-mz2': {
    speaker: 'Luis',
    voice: 'M',
    lines: [
      M('Hoy fui al médico porque me sentía mal.', '今天我去看醫生，因為我不舒服。'),
      M('Tenía treinta y nueve grados de fiebre y me dolía la cabeza.', '我發燒三十九度，而且頭痛。'),
      M('La doctora me preguntó cuánto peso y cuánto mido.', '醫生問我體重和身高。'),
      M('Peso setenta y dos kilos y mido un metro setenta y cinco.', '我七十二公斤，一百七十五公分。'),
      M('Tengo que tomar un jarabe tres veces al día.', '我要一天吃三次糖漿。'),
      M('El tratamiento dura cinco días.', '療程五天。'),
      M('Ahora descanso en casa y bebo dos litros de agua al día.', '現在我在家休息，每天喝兩公升的水。'),
    ],
  },
  'it-mz1': {
    speaker: 'Mei',
    voice: 'F',
    lines: [
      M('Mi chiamo Mei e sono di Taipei.', '我叫美，來自台北。'),
      M('Taiwan ha circa ventitré milioni di abitanti.', '台灣大約有兩千三百萬人。'),
      M('Taipei ha circa due milioni e quattrocentomila abitanti e Nuova Taipei circa quattro milioni.', '台北大約兩百四十萬人，新北大約四百萬人。'),
      M('Da Taipei a Kaohsiung ci sono circa trecentosessanta chilometri.', '台北到高雄大約三百六十公里。'),
      M("Con il treno ad alta velocità il viaggio dura un'ora e mezza.", '搭高鐵要一個半小時。'),
      M('Il Taipei 101 è alto cinquecentootto metri.', '台北 101 高五百零八公尺。'),
      M("D'estate a volte ci sono trentacinque gradi, quindi porto sempre due litri d'acqua.", '夏天有時候三十五度，所以我總是帶兩公升的水。'),
    ],
  },
  'it-mz2': {
    speaker: 'Luca',
    voice: 'M',
    lines: [
      M('Oggi sono andato dal medico perché mi sentivo male.', '今天我去看醫生，因為我不舒服。'),
      M('Avevo trentanove di febbre e mal di testa.', '我發燒三十九度，還頭痛。'),
      M('La dottoressa mi ha chiesto quanto peso e quanto sono alto.', '醫生問我體重和身高。'),
      M('Peso settantadue chili e sono alto un metro e settantacinque.', '我七十二公斤，一百七十五公分。'),
      M('Devo prendere uno sciroppo tre volte al giorno.', '我要一天吃三次糖漿。'),
      M('La cura dura cinque giorni.', '療程五天。'),
      M("Adesso resto a casa e bevo due litri d'acqua al giorno.", '現在我在家休息，每天喝兩公升的水。'),
    ],
  },
};
