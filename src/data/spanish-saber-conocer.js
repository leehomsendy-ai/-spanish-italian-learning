/**
 * 講義：Saber vs Conocer（2026-11-28 簡報，實用文法系列 A1~A2）
 * - saberConocerVerbs：動詞表模組的主題
 * - saberConocerExercises：依講義例句與「情境測驗」出的題目（講義沒有附解答，答案由我判斷）
 */

const SOURCE = '講義：Saber vs Conocer';
const P = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];

export const saberConocerVerbs = [
  {
    id: 'es-v4',
    level: 'A1',
    source: SOURCE,
    title: 'Saber vs. Conocer',
    titleZh: '知道與認識',
    intro:
      'saber 和 conocer 中文都可以翻成「知道」，但用法不同。Saber 是「大腦裡的資料夾」：事實、資訊和學會的技能；Conocer 是「互動」：見過面的人、去過的地方、讀過的東西。',
    tables: [
      {
        title: '動詞變化：現在式與簡單過去式',
        headers: ['原型', '時態・意思', ...P],
        rows: [
          ['saber', '現在式：知道、會', 'sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
          ['saber', '過去式：得知、發現', 'supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
          ['conocer', '現在式：認識、熟悉', 'conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
          ['conocer', '過去式：（第一次）遇見', 'conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'],
        ],
        note: '兩個動詞的 yo 都不規則：sé（有重音，和代名詞 se 區分）、conozco（-zco）。過去式意思會改變：supe = 得知、發現；conocí = 第一次遇見。',
      },
      {
        title: 'I. Saber：事實、資訊與技能',
        headers: ['句型', '說明', '例句'],
        rows: [
          ['Saber + que + 子句', '知道某件事', 'Sé que eres profesor.'],
          ['Saber + 名詞', '知道某項資訊', 'No sé su número de teléfono.'],
          ['Saber + 疑問詞', 'dónde／qué／cuál／quién／cómo／cuándo／cuánto', 'No sé a qué hora sale el tren.'],
          ['Saber + 疑問詞', '看了菜單還是不知道點什麼', 'He leído el menú dos veces y todavía no sé qué pedir.'],
          ['Saber + 原形動詞', '會（技能）：nadar 游泳、tocar el piano 彈鋼琴', '¿Sabes cocinar? Yo sé hablar español.'],
          ['Supe（過去式）', '得知、發現', 'Ayer supe que hoy es el cumpleaños de Ana.'],
        ],
      },
      {
        title: 'II. Conocer：人、地點與事物',
        headers: ['句型', '說明', '例句'],
        rows: [
          ['Conocer a + 人', '認識：見過面、有過互動（只知道名字用 saber）。人前面要加 a', 'Yo conozco a tu hermano.'],
          ['Conocí（過去式）', '第一次遇見', 'Conocí a Juan la semana pasada.'],
          ['Conocer + 地方', '去過、很熟', 'Yo conozco muy bien Barcelona. He estado allí tres veces.'],
          ['Conocer + 地方', '問對方去過沒有', '¿Conoces el barrio de Triana? Sí, estuve allí el año pasado y vi un espectáculo de flamenco.'],
        ],
      },
      {
        title: '快速記憶',
        headers: ['重點', '記法'],
        rows: [
          ['Saber', '大腦裡的資料夾：事實、訊息、學會的技能'],
          ['Conocer', '互動：見過面、去過那裡、讀過它'],
          ['Saber + infinitivo', '唯一表達「會」的用法'],
          ['Conocer a + persona', '對人時不要忘記介係詞 a'],
        ],
      },
    ],
  },
];

export const saberConocerExercises = [
  // 講義「情境測驗」
  { id: 'es-sc1', level: 'A1', type: 'conjugation', sentence: 'Yo ___ tocar la guitarra.（我會彈吉他）', verb: 'saber', answers: ['sé'], explain: '「會」做某件事＝saber＋原形動詞：sé tocar la guitarra。注意 sé 有重音。（講義・情境測驗）' },
  { id: 'es-sc2', level: 'A1', type: 'choice', prompt: '你知道我的住址嗎？ ¿___ mi dirección?', options: ['Sabes', 'Conoces'], answer: 0, explain: '住址是一項資訊（事實），用 saber：¿Sabes mi dirección?（講義・情境測驗）' },
  { id: 'es-sc3', level: 'A1', type: 'conjugation', sentence: 'Sí, ___ dónde vives.（我知道你住哪）', verb: 'saber', answers: ['sé'], explain: 'saber＋疑問詞 dónde 引導的子句：sé dónde vives。（講義・情境測驗）' },
  { id: 'es-sc4', level: 'A1', type: 'choice', prompt: '你熟悉馬德里嗎？ ¿___ Madrid?', options: ['Conoces', 'Sabes'], answer: 0, explain: '對地方熟不熟、去過沒有，用 conocer：¿Conoces Madrid?（講義・情境測驗）' },
  { id: 'es-sc5', level: 'A1', type: 'conjugation', sentence: 'Estuve allí, pero no la ___ muy bien.（我去過，但不是很熟）', verb: 'conocer', answers: ['conozco'], explain: 'conocer 的 yo 不規則：conozco。la 指的是 Madrid。（講義・情境測驗）' },
  {
    id: 'es-sc6', level: 'A2', type: 'reorder',
    words: ['Hoy', 'conocí', 'a', 'una', 'persona', 'que', 'sabe', 'hablar', 'cinco', 'idiomas.'],
    zh: '我今天認識了一個會說 5 種語言的人。',
    explain: '講義最後的造句題：「認識（第一次見到）」用 conocí a＋人；「會說」用 sabe＋原形 hablar。',
  },
  // 講義例句
  { id: 'es-sc7', level: 'A1', type: 'conjugation', sentence: 'No ___ a qué hora sale el tren.', verb: 'saber', answers: ['sé'], explain: 'saber＋疑問詞（a qué hora）：不知道某項資訊。' },
  { id: 'es-sc8', level: 'A1', type: 'choice', prompt: 'Yo conozco ___ tu hermano.', options: ['a', '（不加）', 'de'], answer: 0, explain: 'conocer 的受詞是人時，前面要加介係詞 a：conozco a tu hermano。' },
  { id: 'es-sc9', level: 'A2', type: 'conjugation', sentence: 'Ayer ___ que hoy es el cumpleaños de Ana.', verb: 'saber，過去式 yo', answers: ['supe'], explain: 'saber 的簡單過去式意思變成「得知、發現」：supe, supiste, supo…' },
  { id: 'es-sc10', level: 'A2', type: 'conjugation', sentence: '___ a Juan la semana pasada.', verb: 'conocer，過去式 yo', answers: ['conocí'], explain: 'conocer 的簡單過去式＝第一次遇見：conocí a Juan。' },
  {
    id: 'es-sc11', level: 'A1', type: 'choice',
    prompt: '「我只知道他的名字，沒見過他。」哪一句正確？',
    options: ['Sé cómo se llama, pero no lo conozco.', 'Conozco cómo se llama, pero no lo sé.', 'Sé cómo se llama, pero no lo sé.'],
    answer: 0,
    explain: '知道名字（資訊）用 saber；見過面、有互動才用 conocer。所以：Sé cómo se llama, pero no lo conozco.',
  },
  { id: 'es-sc12', level: 'A1', type: 'reorder', words: ['Yo', 'conozco', 'muy', 'bien', 'Barcelona.'], zh: '我對巴塞隆納非常熟悉。', explain: 'conocer＋地方：去過、很熟。地名前不用加 a。' },
];
