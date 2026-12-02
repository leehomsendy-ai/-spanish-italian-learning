/**
 * 西班牙文動詞表：反身動詞 Los verbos reflexivos（es-v7）＋練習題
 * 例句部分取自網站短文〈La rutina de Carmen〉（es-r7）、〈Un día de vacaciones en Granada〉（es-r8）
 * 與講義「西文A1旅遊對話」（¡Pasadlo bien!、Siéntese）。
 */

const P = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];

export const spanishReflexiveVerbs = [
  {
    id: 'es-v7',
    level: 'A1',
    source: '短文 es-r7、es-r8',
    title: 'Los verbos reflexivos',
    titleZh: '反身動詞',
    intro:
      '反身動詞表示動作回到主詞自己身上，例如 lavar 是「洗（別的東西）」，lavarse 是「洗自己」→ me lavo。原形以 -arse、-erse、-irse 結尾。變化方法：去掉 -se，照一般動詞變化（變音動詞照樣變音），再在前面加上反身代名詞 me, te, se, nos, os, se。',
    tables: [
      {
        title: '反身代名詞（以 levantarse 起床為例）',
        headers: ['人稱', '反身代名詞', '動詞變化', '中文'],
        rows: [
          ['yo', 'me', 'me levanto', '我起床'],
          ['tú', 'te', 'te levantas', '你起床'],
          ['él / ella / usted', 'se', 'se levanta', '他／她／您起床'],
          ['nosotros', 'nos', 'nos levantamos', '我們起床'],
          ['vosotros', 'os', 'os levantáis', '你們起床'],
          ['ellos / ustedes', 'se', 'se levantan', '他們／您們起床'],
        ],
        note: '代名詞放在變位動詞「前面」：me levanto。否定時 no 放在代名詞前面：No me levanto temprano. 注意 él／ella／usted 和 ellos／ustedes 都用 se。',
      },
      {
        title: '日常作息：現在式',
        headers: ['原型', '中文', ...P],
        rows: [
          ['despertarse', '醒來（e→ie）', 'me despierto', 'te despiertas', 'se despierta', 'nos despertamos', 'os despertáis', 'se despiertan'],
          ['levantarse', '起床', 'me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'os levantáis', 'se levantan'],
          ['ducharse', '淋浴', 'me ducho', 'te duchas', 'se ducha', 'nos duchamos', 'os ducháis', 'se duchan'],
          ['lavarse los dientes', '刷牙', 'me lavo los dientes', 'te lavas los dientes', 'se lava los dientes', 'nos lavamos los dientes', 'os laváis los dientes', 'se lavan los dientes'],
          ['afeitarse', '刮鬍子', 'me afeito', 'te afeitas', 'se afeita', 'nos afeitamos', 'os afeitáis', 'se afeitan'],
          ['peinarse', '梳頭髮', 'me peino', 'te peinas', 'se peina', 'nos peinamos', 'os peináis', 'se peinan'],
          ['maquillarse', '化妝', 'me maquillo', 'te maquillas', 'se maquilla', 'nos maquillamos', 'os maquilláis', 'se maquillan'],
          ['vestirse', '穿衣服（e→i）', 'me visto', 'te vistes', 'se viste', 'nos vestimos', 'os vestís', 'se visten'],
          ['ponerse', '穿上、戴上（yo -go）', 'me pongo', 'te pones', 'se pone', 'nos ponemos', 'os ponéis', 'se ponen'],
          ['acostarse', '上床睡覺（o→ue）', 'me acuesto', 'te acuestas', 'se acuesta', 'nos acostamos', 'os acostáis', 'se acuestan'],
          ['dormirse', '睡著（o→ue）', 'me duermo', 'te duermes', 'se duerme', 'nos dormimos', 'os dormís', 'se duermen'],
        ],
        note: '變音動詞的 nosotros、vosotros 不變音：nos despertamos、nos acostamos、nos vestimos。',
      },
      {
        title: '其他常用反身動詞：現在式',
        headers: ['原型', '中文', ...P],
        rows: [
          ['llamarse', '名叫', 'me llamo', 'te llamas', 'se llama', 'nos llamamos', 'os llamáis', 'se llaman'],
          ['sentarse', '坐下（e→ie）', 'me siento', 'te sientas', 'se sienta', 'nos sentamos', 'os sentáis', 'se sientan'],
          ['sentirse', '感覺（e→ie）', 'me siento', 'te sientes', 'se siente', 'nos sentimos', 'os sentís', 'se sienten'],
          ['divertirse', '玩得開心（e→ie）', 'me divierto', 'te diviertes', 'se divierte', 'nos divertimos', 'os divertís', 'se divierten'],
          ['relajarse', '放鬆', 'me relajo', 'te relajas', 'se relaja', 'nos relajamos', 'os relajáis', 'se relajan'],
          ['quedarse', '待、留下', 'me quedo', 'te quedas', 'se queda', 'nos quedamos', 'os quedáis', 'se quedan'],
          ['irse', '離開', 'me voy', 'te vas', 'se va', 'nos vamos', 'os vais', 'se van'],
          ['preocuparse', '擔心', 'me preocupo', 'te preocupas', 'se preocupa', 'nos preocupamos', 'os preocupáis', 'se preocupan'],
        ],
        note: '小心 me siento：可能是 sentarse（我坐下）也可能是 sentirse（我覺得），要看上下文。Me siento aquí. 我坐這裡；Me siento mal. 我覺得不舒服。',
      },
      {
        title: '簡單過去式（短文〈Un día de vacaciones en Granada〉）',
        headers: ['原型', '中文', ...P],
        rows: [
          ['levantarse', '起床', 'me levanté', 'te levantaste', 'se levantó', 'nos levantamos', 'os levantasteis', 'se levantaron'],
          ['acostarse', '上床睡覺', 'me acosté', 'te acostaste', 'se acostó', 'nos acostamos', 'os acostasteis', 'se acostaron'],
          ['vestirse', '穿衣服', 'me vestí', 'te vestiste', 'se vistió', 'nos vestimos', 'os vestisteis', 'se vistieron'],
          ['divertirse', '玩得開心', 'me divertí', 'te divertiste', 'se divirtió', 'nos divertimos', 'os divertisteis', 'se divirtieron'],
          ['sentirse', '感覺', 'me sentí', 'te sentiste', 'se sintió', 'nos sentimos', 'os sentisteis', 'se sintieron'],
        ],
        note: '過去式的代名詞一樣放前面：me levanté。-ar／-er 的變音動詞在過去式不變音（me acosté）；-ir 的變音動詞只有第三人稱變：se vistió、se divirtió、se sintió。',
      },
      {
        title: '同一個動詞：反身 vs. 非反身',
        headers: ['非反身', '意思', '反身', '意思', '例句'],
        rows: [
          ['lavar', '洗（別的東西）', 'lavarse', '洗自己', 'Lavo el coche. ／ Me lavo las manos.'],
          ['despertar', '叫醒（別人）', 'despertarse', '自己醒來', 'Despierto a los niños. ／ Me despierto a las siete.'],
          ['llamar', '打電話、叫', 'llamarse', '名叫', 'Llamo a Carmen. ／ Me llamo Carmen.'],
          ['acostar', '讓（別人）躺下', 'acostarse', '自己上床睡覺', 'Acuesto al bebé. ／ Me acuesto a las once.'],
          ['ir', '去', 'irse', '離開', 'Voy al cine. ／ Me voy, ¡adiós!'],
          ['dormir', '睡覺', 'dormirse', '睡著', 'Duermo ocho horas. ／ Me duermo en el sofá.'],
        ],
      },
      {
        title: '代名詞的位置',
        headers: ['用法', '說明', '例句'],
        rows: [
          ['一般句子', '放在變位動詞前面', 'Me ducho por la mañana.'],
          ['否定句', 'no＋代名詞＋動詞', 'Javier no se levanta temprano.'],
          ['原形動詞', '黏在原形後面，或放到變位動詞前面，兩種都對', 'Tengo que levantarme temprano. = Me tengo que levantar temprano.'],
          ['進行式', '黏在副動詞後面（補重音），或放到 estar 前面', 'Estoy duchándome. = Me estoy duchando.'],
          ['肯定命令', '黏在動詞後面（補重音）', 'Siéntese, por favor. Levántate.'],
          ['否定命令', '放在動詞前面', 'No te preocupes. No se siente ahí.'],
          ['vosotros 肯定命令', '去掉 -d 再加 os', 'Sentaos. ¡Divertíos!'],
          ['身體部位', '用定冠詞，不用所有格', 'Me lavo las manos.（不說 mis manos）'],
        ],
      },
      {
        title: '用反身動詞說一天的作息',
        headers: ['例句', '中文', '出處'],
        rows: [
          ['De lunes a viernes me despierto a las siete menos cuarto.', '我平日 6 點 45 分醒來。', '短文 es-r7'],
          ['Después me ducho, me visto y desayuno un café con tostadas.', '然後我淋浴、穿衣服，早餐喝咖啡配吐司。', '短文 es-r7'],
          ['Javier se afeita, se peina y se mira en el espejo durante veinte minutos.', 'Javier 刮鬍子、梳頭、照鏡子要二十分鐘。', '短文 es-r7'],
          ['Por la tarde me relajo en el sofá con un libro.', '下午我在沙發上看書放鬆。', '短文 es-r7'],
          ['Normalmente me acuesto a las once y media.', '我通常十一點半上床睡覺。', '短文 es-r7'],
          ['El primer día nos levantamos muy temprano.', '第一天我們很早起床。', '短文 es-r8'],
          ['Al mediodía me sentí un poco mal.', '中午我覺得有點不舒服。', '短文 es-r8'],
          ['¡Nos divertimos muchísimo!', '我們玩得超開心！', '短文 es-r8'],
        ],
        note: '換你說：用 me＋動詞說說你自己的一天，例如 Me despierto a las siete, me ducho…',
      },
    ],
  },
];

export const spanishReflexiveExercises = [
  { id: 'es-rf1', level: 'A1', type: 'conjugation', sentence: 'Yo ___ a las siete todos los días.', verb: 'levantarse', answers: ['me levanto'], explain: 'yo：me＋levanto。反身代名詞放在動詞前面。' },
  { id: 'es-rf2', level: 'A1', type: 'conjugation', sentence: '¿A qué hora ___ (tú)?', verb: 'despertarse', answers: ['te despiertas'], explain: 'despertarse 是 e→ie 變音：te despiertas。' },
  { id: 'es-rf3', level: 'A1', type: 'conjugation', sentence: 'Mis hijos ___ a las nueve.', verb: 'acostarse', answers: ['se acuestan'], explain: 'acostarse 是 o→ue 變音；ellos：se acuestan。' },
  { id: 'es-rf4', level: 'A1', type: 'conjugation', sentence: 'Nosotros ___ muy rápido por la mañana.', verb: 'vestirse', answers: ['nos vestimos'], explain: 'nosotros 不變音：nos vestimos（yo 是 me visto）。' },
  { id: 'es-rf5', level: 'A1', type: 'conjugation', sentence: '¿Cómo ___ tu hermana?', verb: 'llamarse', answers: ['se llama'], explain: '問第三人稱的名字：¿Cómo se llama…?' },
  { id: 'es-rf6', level: 'A2', type: 'conjugation', sentence: 'Ayer ___ a las dos de la mañana.', verb: 'acostarse，過去式 yo', answers: ['me acosté'], explain: '過去式 -ar 動詞不變音：me acosté。（短文 es-r8）' },
  { id: 'es-rf7', level: 'A2', type: 'conjugation', sentence: 'En la fiesta Lucía ___ mucho.', verb: 'divertirse，過去式', answers: ['se divirtió'], explain: '-ir 變音動詞的過去式只有第三人稱變 e→i：se divirtió。' },
  { id: 'es-rf8', level: 'A1', type: 'choice', prompt: '「Javier 不早起。」哪一句正確？', options: ['Javier no se levanta temprano.', 'Javier se no levanta temprano.', 'Javier se levanta no temprano.'], answer: 0, explain: '否定句：no＋反身代名詞＋動詞。' },
  { id: 'es-rf9', level: 'A1', type: 'choice', prompt: 'Mañana tengo que ___ temprano.', options: ['levantarme', 'me levantar', 'levantarse', 'levanto'], answer: 0, explain: '原形動詞的代名詞黏在後面，且要跟主詞一致（yo → me）：levantarme。也可以說 me tengo que levantar。' },
  { id: 'es-rf10', level: 'A1', type: 'choice', prompt: '「Me siento mal.」的意思是：', options: ['我覺得不舒服。', '我坐得不好。', '我坐下了。'], answer: 0, explain: 'me siento 可以是 sentarse（坐下）或 sentirse（覺得）；後面接 mal、bien 等感覺時是 sentirse。' },
  { id: 'es-rf11', level: 'A1', type: 'choice', prompt: '「我洗手。」', options: ['Me lavo las manos.', 'Me lavo mis manos.', 'Lavo me las manos.'], answer: 0, explain: '身體部位用定冠詞 las，不用所有格 mis。' },
  { id: 'es-rf12', level: 'A1', type: 'reorder', words: ['Me', 'ducho,', 'me', 'visto', 'y', 'desayuno.'], zh: '我淋浴、穿衣服，然後吃早餐。', explain: '每個反身動詞前都要有自己的代名詞；desayunar 不是反身動詞。' },
];
