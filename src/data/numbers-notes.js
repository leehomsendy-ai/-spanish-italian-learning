/**
 * 數字單元：課堂筆記例句、0–1000 對照表、陰陽性練習用的名詞。
 * 西班牙文例句來自手寫課堂筆記（101 樓），義大利文為對應翻譯。
 * 筆記裡的拼字小錯誤已在網站上改正，原寫法列在 CORRECTIONS。
 */

/** 0–1000 對照表（來源：數字對照表；900 原表寫 novecentos，已改正為 novecientos） */
export const NUMBER_TABLE = [
  { title: '0–20', rows: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] },
  { title: '整十', rows: [10, 20, 30, 40, 50, 60, 70, 80, 90] },
  { title: '整百與千', rows: [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000] },
];

/** 對照表裡的西班牙文特殊寫法（其餘用 toWords 產生） */
export const ES_TABLE_OVERRIDE = {
  100: 'cien / ciento',
  200: 'doscientos/-as',
  300: 'trescientos/-as',
  400: 'cuatrocientos/-as',
  500: 'quinientos/-as',
  600: 'seiscientos/-as',
  700: 'setecientos/-as',
  800: 'ochocientos/-as',
  900: 'novecientos/-as',
};

/** 課堂筆記重點（西班牙文） */
export const ES_NOTE_TIPS = [
  '31–99：十位＋y＋個位，例如 31＝treinta y uno、99＝noventa y nueve。',
  '注意拼法：70 setenta（不是 sietenta）、90 noventa（不是 nueventa）。',
  '100 剛好是 cien；101–199 用 ciento＋數字：101＝ciento uno（百位後面不加 y）。',
  '500 quinientos、700 setecientos、900 novecientos 是不規則的，要特別背。',
  '200–900 要配合名詞陰陽性：doscientos libros／doscientas páginas。',
  '當「數量」用、後面接名詞時，結尾的 uno 會變：陽性 un（ciento un pisos、cuarenta y un años），陰性 una（noventa y una manzanas）。',
  '單純說號碼時保持 uno：101 號＝el ciento uno。',
  '1000 以上：mil 沒有複數（dos mil）；un millón → dos millones；1 萬＝diez mil、10 萬＝cien mil。',
  '年份：2026＝dos mil veintiséis；「在某年」用 en：en mil novecientos noventa y nueve。',
];

export const IT_NOTE_TIPS = [
  '義大利文數字全部連成一個字：trentuno、centoventi、duemilaventisei。',
  '個位是 1 或 8 時，十位去掉最後的母音：ventuno、quarantotto；cento＋ottanta → centottanta。',
  '結尾是 3 要加重音：ventitré、centotré、duemilatré。',
  '百位不分陰陽性：duecento libri／duecento pagine（西班牙文才有 doscientos／doscientas）。',
  '接名詞時 -uno 常省略成 -un：quarantun anni（也可說 quarantuno anni）。',
  '1000＝mille，2000 以上用 -mila：duemila、diecimila；un milione → due milioni。',
  '年份前要加冠詞：il 2026；「在某年」用 nel：nel 1999。',
];

/** 課堂筆記例句：es 西班牙文、it 義大利文對應、zh 中文、vocab 補充單字 */
export const NOTE_SENTENCES = [
  { id: 'n1', n: 101, es: 'ciento un pisos', it: 'centouno piani', zh: '101 層樓（數量，piso 是陽性）' },
  { id: 'n2', n: 101, es: 'el ciento uno', it: 'il centouno', zh: '101 號（單純說號碼，保持 uno）' },
  { id: 'n3', n: 91, es: 'noventa y una manzanas', it: 'novantuno mele', zh: '91 個蘋果（manzana 是陰性）' },
  { id: 'n4', n: 41, es: 'Tengo cuarenta y un años.', it: 'Ho quarantun anni.', zh: '我 41 歲。' },
  { id: 'n5', n: 220, es: 'Este libro tiene doscientas veinte páginas.', it: 'Questo libro ha duecentoventi pagine.', zh: '這本書有 220 頁。', vocab: 'página 頁（陰性）→ doscientas' },
  { id: 'n6', n: 365, es: 'Un año tiene trescientos sesenta y cinco días.', it: 'Un anno ha trecentosessantacinque giorni.', zh: '一年有 365 天。' },
  { id: 'n7', n: 400, es: 'Esta escuela tiene cuatrocientos alumnos.', it: 'Questa scuola ha quattrocento alunni.', zh: '這間學校有 400 個學生。', vocab: 'alumno 學生（在學校裡上課的）；estudiante 學習者（只要在學習的人都算）' },
  { id: 'n8', n: 550, es: 'Esta catedral tiene quinientos cincuenta años.', it: 'Questa cattedrale ha cinquecentocinquanta anni.', zh: '這座大教堂有 550 年歷史。', vocab: 'catedral 大教堂' },
  { id: 'n9', n: 600, es: 'Este billete de avión cuesta seiscientos euros.', it: 'Questo biglietto aereo costa seicento euro.', zh: '這張機票要 600 歐元。', vocab: 'billete de avión 機票；costar 花費（cuesta）' },
  { id: 'n10', n: 2026, es: 'Este año es dos mil veintiséis.', it: "Quest'anno è il duemilaventisei.", zh: '今年是 2026 年。' },
  { id: 'n11', n: 1999, es: 'Fui a Japón en mil novecientos noventa y nueve.', it: 'Sono andato/a in Giappone nel millenovecentonovantanove.', zh: '我在 1999 年去了日本。', vocab: 'fui 我去了（ir 的過去式）' },
  { id: 'n12', n: 1985, es: 'Nací en mil novecientos ochenta y cinco.', it: 'Sono nato/a nel millenovecentottantacinque.', zh: '我在 1985 年出生。', vocab: 'nacer 出生 → nací 我出生了' },
];

/** 筆記裡的拼字小錯誤 → 網站上的正確寫法 */
export const CORRECTIONS = [
  ['Ciento y un pisos', 'ciento un pisos（百位後面不加 y）'],
  ['Tango', 'Tengo'],
  ['El libro … (這本書)', 'Este libro（libro 是陽性，用 este）'],
  ['ano', 'año'],
  ['sesents', 'sesenta'],
  ['catetral', 'catedral'],
  ['quininetos', 'quinientos'],
  ['Japon', 'Japón'],
  ['uneve', 'nueve'],
  ['Naci', 'Nací'],
  ['ventiseis', 'veintiséis'],
  ['novecentos（對照表）', 'novecientos'],
];

/** 陰陽性練習用的名詞（西班牙文） */
export const ES_NOUNS = [
  { w: 'años', zh: '歲／年', fem: false },
  { w: 'pisos', zh: '層樓', fem: false },
  { w: 'días', zh: '天', fem: false },
  { w: 'alumnos', zh: '學生', fem: false },
  { w: 'euros', zh: '歐元', fem: false },
  { w: 'libros', zh: '本書', fem: false },
  { w: 'manzanas', zh: '個蘋果', fem: true },
  { w: 'páginas', zh: '頁', fem: true },
  { w: 'personas', zh: '個人', fem: true },
  { w: 'casas', zh: '間房子', fem: true },
  { w: 'botellas', zh: '瓶', fem: true },
];

/** 陰陽性練習會出現的數字：結尾是 1（21 除外的十位＋1、百位＋1）或 200–900 */
export const ES_AGREE_NUMBERS = [
  21, 31, 41, 51, 61, 71, 81, 91, 101, 121, 131, 141, 191, 200, 201, 220, 231, 300, 341, 365, 400, 450, 500, 521, 550, 600,
  700, 761, 800, 900, 991,
];

/**
 * 數字＋量詞（課堂筆記：Hay doscientas veinte personas en el cine…）
 * 每個動詞一組；gap 是練習題要挖空的字（es／it 各一個）。
 */
export const MEASURE_GROUPS = [
  {
    id: 'hay',
    verb: { es: 'hay', it: 'c’è／ci sono' },
    zh: '（某地）有…；距離',
    items: [
      { id: 'm1', es: 'Hay doscientas veinte personas en el cine.', esGap: 'Hay', it: 'Ci sono duecentoventi persone al cinema.', itGap: 'Ci sono', zh: '電影院裡有 220 個人。', note: 'persona 是陰性 → doscientas' },
      { id: 'm2', es: 'De Kaohsiung a Taipéi hay trescientos sesenta kilómetros.', esGap: 'hay', it: 'Da Kaohsiung a Taipei ci sono trecentosessanta chilometri.', itGap: 'ci sono', zh: '高雄到台北有 360 公里。', note: '距離：De A a B hay … kilómetros' },
    ],
  },
  {
    id: 'pesar',
    verb: { es: 'pesar', it: 'pesare' },
    zh: '重量、秤重',
    items: [
      { id: 'm3', es: 'Yo peso cincuenta y un kilos.', esGap: 'peso', it: 'Peso cinquantun chili.', itGap: 'Peso', zh: '我體重 51 公斤。', note: 'kilo 是陽性 → cincuenta y un kilos' },
      { id: 'm4', es: 'Quiero un kilo de fresas.', esGap: 'de', it: 'Vorrei un chilo di fragole.', itGap: 'di', zh: '我要一公斤的草莓。', note: '單位＋de＋名詞' },
      { id: 'm5', es: 'Quiero medio kilo de fresas.', esGap: 'medio', it: 'Vorrei mezzo chilo di fragole.', itGap: 'mezzo', zh: '我要半公斤的草莓。', note: 'medio 半（前面不加 un）' },
      { id: 'm6', es: 'un kilo y medio', esGap: 'medio', it: 'un chilo e mezzo', itGap: 'mezzo', zh: '1.5 公斤' },
      { id: 'm7', es: 'un kilo y seiscientos gramos', esGap: 'seiscientos', it: 'un chilo e seicento grammi', itGap: 'seicento', zh: '1 公斤 600 公克', note: 'gramo 是陽性 → seiscientos' },
    ],
  },
  {
    id: 'durar',
    verb: { es: 'durar', it: 'durare' },
    zh: '持續（多久時間）',
    items: [
      { id: 'm8', es: 'El viaje de Madrid a Sevilla dura una hora y media.', esGap: 'dura', it: 'Il viaggio da Madrid a Siviglia dura un’ora e mezza.', itGap: 'dura', zh: '從馬德里到塞維亞的旅程要一個半小時。', note: 'hora 是陰性 → una hora y media' },
    ],
  },
  {
    id: 'medir',
    verb: { es: 'medir', it: 'misurare／essere alto' },
    zh: '測量、長度、身高',
    items: [
      { id: 'm9', es: 'Esta regla mide ciento cincuenta centímetros.', esGap: 'mide', it: 'Questo righello misura centocinquanta centimetri.', itGap: 'misura', zh: '這把尺長 150 公分。', note: 'medir 是 e→i 變化：mido, mides, mide' },
      { id: 'm10', es: 'Mido un metro cincuenta y ocho.', esGap: 'Mido', it: 'Sono alto/a un metro e cinquantotto.', itGap: 'Sono alto/a', zh: '我身高 158 公分。', note: '也可以說 Mido uno con cincuenta y ocho（省略 metro 時用 uno con）' },
    ],
  },
  {
    id: 'grados',
    verb: { es: 'hacer／tener … grados', it: 'esserci／avere … gradi' },
    zh: '溫度、體溫',
    items: [
      { id: 'm11', es: 'Hace mucho calor.', esGap: 'Hace', it: 'Fa molto caldo.', itGap: 'Fa', zh: '天氣很熱。' },
      { id: 'm12', es: '¿Cuántos grados hace?', esGap: 'grados', it: 'Quanti gradi ci sono?', itGap: 'gradi', zh: '現在幾度？' },
      { id: 'm13', es: 'María tiene treinta y nueve grados.', esGap: 'tiene', it: 'Maria ha trentanove di febbre.', itGap: 'ha', zh: 'María 發燒 39 度。', note: '發燒用 tener … grados（也可說 tener fiebre）' },
    ],
  },
  {
    id: 'litros',
    verb: { es: 'litros', it: 'litri' },
    zh: '容量',
    items: [
      { id: 'm14', es: 'Quiero una botella de dos litros de agua.', esGap: 'litros', it: 'Vorrei una bottiglia d’acqua da due litri.', itGap: 'litri', zh: '我要一瓶兩公升的水。' },
      { id: 'm15', es: 'una botella de litro y medio', esGap: 'medio', it: 'una bottiglia da un litro e mezzo', itGap: 'mezzo', zh: '一瓶 1.5 公升的' },
    ],
  },
  {
    id: 'millones',
    verb: { es: 'millones de', it: 'milioni di' },
    zh: '居民人數',
    items: [
      { id: 'm16', es: 'Madrid tiene cinco millones de habitantes.', esGap: 'millones', it: 'Madrid ha cinque milioni di abitanti.', itGap: 'milioni', zh: '馬德里有五百萬居民。', note: 'millón 有複數，後面接名詞要加 de' },
    ],
  },
];

/** 這份筆記的拼字改正 */
export const MEASURE_CORRECTIONS = [
  ['fress', 'fresas'],
  ['gramss', 'gramos'],
  ['Darar', 'Durar'],
  ['Madid', 'Madrid'],
  ['El ___ de Madrid a Sevilla', 'El viaje de Madrid a Sevilla（補上空白的字）'],
  ['Knohsiung', 'Kaohsiung'],
  ['Taipei', 'Taipéi（西語拼法）'],
  ['kilometros／centimetros', 'kilómetros／centímetros'],
  ['Mido un metro y cincuenta y ocho', 'Mido un metro cincuenta y ocho（metro 後面通常不加 y）'],
  ['Maria … grades', 'María … grados'],
  ['agun', 'agua'],
  ['1.5 un litro y medio', 'litro y medio（una botella de litro y medio）'],
];

/** 動詞表「數字與數量單位」用的雙語表格：中文｜本語言｜另一語言對照 */
export function measureTable(lang) {
  const other = lang === 'es' ? 'it' : 'es';
  return {
    title: '數量句子（量詞筆記）',
    headers: ['中文', lang === 'es' ? 'Español' : 'Italiano', lang === 'es' ? '義文對照' : '西文對照'],
    rows: MEASURE_GROUPS.flatMap((g) => g.items.map((i) => [i.zh, i[lang], i[other]])),
    note:
      lang === 'es'
        ? '動詞：hay（有、距離）、pesar（重量）、durar（時間）、medir → mido／mide（長度、身高）、hace／tiene … grados（溫度、發燒）。medio 前不加 un；hora 是陰性 → una hora y media。筆記訂正：fress → fresas；gramss → gramos；Darar → Durar；Madid → Madrid；Knohsiung → Kaohsiung；grades → grados；agun → agua。'
        : '西義對照：y ↔ e；medio ↔ mezzo（un chilo e mezzo、un’ora e mezza）；hay ↔ ci sono；西文 hace … grados ↔ 義文 ci sono … gradi；發燒 avere … di febbre；身高 essere alto/a。',
  };
}
