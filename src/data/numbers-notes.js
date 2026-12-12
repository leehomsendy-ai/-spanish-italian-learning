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
