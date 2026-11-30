/**
 * 義大利文：sapere vs conoscere
 * 來源（使用者上傳）：
 *   - 講義「DUE RUOTE PER L'ITALIA — 核心句型」（sapere vs conoscere 重點對比）
 *   - 課本對話 Libro 1 – L9 – traccia 54「Due ruote per l'Italia」
 *   - 老師投影片：Conosco bene Roma. / Hai conosciuto Maria? / So parlare italiano. / Sai dove si trova la stazione?
 *   - 作業 10c Completa le frasi con il verbo giusto（Libro 1 – L9 – pag. 121；只有第 1 題附答案 sa，其餘答案由我判斷）
 */

const SOURCE = '講義：Due ruote per l’Italia';
const P = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];

export const sapereConoscereVerbs = [
  {
    id: 'it-v2',
    level: 'A1',
    source: SOURCE,
    title: 'Sapere vs. Conoscere',
    titleZh: '知道與認識',
    intro:
      'conoscere 和 sapere 都可以表示「知道」或「了解」。conoscere：對某個人、地方或事物有認識或了解，例如認識一個人、去過某個地方。sapere：知道某個事實或會做某件事，比較是知識層面的了解。',
    tables: [
      {
        title: '動詞變位 Coniugazione（現在時）',
        headers: ['原型', '中文', ...P],
        rows: [
          ['sapere', '知道、會', 'so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'],
          ['conoscere', '認識、熟悉', 'conosco', 'conosci', 'conosce', 'conosciamo', 'conoscete', 'conoscono'],
        ],
        note: 'sapere 是不規則動詞（so, sai, sa, sappiamo, sapete, sanno）。conoscere 規則，但注意發音：conosco、conoscono 念 /sk/，conosci、conosce 念 /ʃ/。',
      },
      {
        title: 'sapere：知道事實／會做某事',
        headers: ['句型', '說明', '例句'],
        rows: [
          ['sapere + 子句', '知道某件事', "Sai dov'è Marsala?"],
          ['sapere + 子句', '你知道嗎……（引起話題）', "Sai… domani parto in moto per un viaggio lungo tutta l'Italia!"],
          ['sapere + 子句', '已經知道多久了嗎', 'Ma già sapete quanti giorni dura il viaggio?'],
          ['sapere + 原形動詞', '會做某件事（能力）', 'Alonso non sa guidare la moto.'],
          ['sapere + 原形動詞', '老師的例句', 'So parlare italiano.'],
          ['sapere + 疑問詞', '老師的例句', 'Sai dove si trova la stazione?'],
          ['non lo so', 'lo 代替前面提到的那件事，比單說 non so 更自然', 'No… non lo so!'],
        ],
      },
      {
        title: 'conoscere：認識人／熟悉地方或事物',
        headers: ['句型', '說明', '例句'],
        rows: [
          ['conoscere + 人', '認識某人（li = 他們）', 'Li conosci, vero? Sì, certo… li conosco!'],
          ['conoscere + 地方', '去過、熟悉某地', 'Conosco bene Roma.'],
          ['conoscere + 地方／事物', '不認識這座城市，但知道這種酒', 'Non conosco la città, però conosco il vino Marsala!'],
          ['conoscere（近過去時）', '認識了、見過（第一次見面）', 'Hai conosciuto Maria?'],
        ],
      },
      {
        title: '其他重點句型 Frasi chiave',
        headers: ['句型', '說明', '例句'],
        rows: [
          ['fare varie tappe', '沿途停靠好幾站（fare una tappa = 停一站；il percorso = 路線）', 'Partiamo da Marsala e facciamo varie tappe durante il percorso.'],
          ['fermarsi a…', '在……停留', 'Ci fermiamo a Messina, Reggio Calabria, Napoli, Roma… fino ad arrivare a casa a Milano.'],
          ['Posso chiederti…?', '我可以請你幫個忙嗎？', 'Posso chiederti un favore?'],
          ['Puoi comprarmi…?', 'mi = 給我，接在原形動詞後面', 'Puoi comprarmi a Roma un portachiavi con il Colosseo?'],
        ],
      },
    ],
  },
];

export const dueRuoteDialogue = {
  id: 'it-d8',
  level: 'A1',
  source: 'Libro 1 – L9 – traccia 54',
  title: "Due ruote per l'Italia",
  titleZh: '騎摩托車環遊義大利',
  scene: 'sapere／conoscere',
  note: 'sapere：知道事實、會做某事（Sai dov’è? / non sa guidare）。conoscere：認識人、熟悉地方或事物（li conosco / non conosco la città）。',
  lines: [
    { speaker: 'Marco', text: "Ciao, Paul! Sai… domani parto in moto per un viaggio lungo tutta l'Italia con Luke e Alonso: li conosci, vero?", zh: '嗨，Paul！你知道嗎……我明天要和 Luke、Alonso 騎摩托車環遊義大利：你認識他們吧？' },
    { speaker: 'Paul', text: 'Sì, certo… li conosco! Ma che bello! Quindi partite con tre moto?', zh: '當然……我認識他們！太棒了！所以你們騎三台摩托車出發？' },
    { speaker: 'Marco', text: 'No, con due: Alonso non sa guidare la moto… viene con me.', zh: '不，兩台：Alonso 不會騎摩托車……他和我一起坐。' },
    { speaker: 'Paul', text: 'Da dove partite?', zh: '你們從哪裡出發？' },
    { speaker: 'Marco', text: 'Partiamo da Marsala e facciamo varie tappe durante il percorso…', zh: '我們從 Marsala 出發，沿途停好幾站……' },
    { speaker: 'Paul', text: 'Marsala?', zh: 'Marsala？' },
    { speaker: 'Marco', text: "Sì… sai dov'è?", zh: '對……你知道在哪裡嗎？' },
    { speaker: 'Paul', text: 'No… non lo so!', zh: '不……我不知道！' },
    { speaker: 'Marco', text: 'È in Sicilia, in provincia di Trapani.', zh: '在西西里島，Trapani 省。' },
    { speaker: 'Paul', text: 'Ah… ho capito! Non conosco la città, però conosco il vino Marsala… quali altre città visitate?', zh: '啊……懂了！我不知道這座城市，但我知道 Marsala 葡萄酒……你們還去哪些城市？' },
    { speaker: 'Marco', text: 'Molte! Ci fermiamo a Messina, Reggio Calabria, Napoli, Roma… fino ad arrivare a casa a Milano.', zh: '很多！我們會在墨西拿、雷焦卡拉布里亞、拿坡里、羅馬停留……一直到回米蘭的家。' },
    { speaker: 'Paul', text: 'Ma già sapete quanti giorni dura il viaggio?', zh: '你們已經知道旅程要多少天了嗎？' },
    { speaker: 'Marco', text: 'Mah… pensiamo un mese!', zh: '嗯……我們想大概一個月吧！' },
    { speaker: 'Paul', text: 'Posso chiederti un favore?', zh: '我可以請你幫個忙嗎？' },
    { speaker: 'Marco', text: 'Certo!', zh: '當然！' },
    { speaker: 'Paul', text: 'Puoi comprarmi a Roma un portachiavi con il Colosseo?', zh: '你可以在羅馬幫我買一個有競技場的鑰匙圈嗎？' },
    { speaker: 'Marco', text: 'Va bene!', zh: '好啊！' },
  ],
  questions: [
    { q: 'Con chi parte Marco?', a: 'Parte con Luke e Alonso.', zh: '他和 Luke、Alonso 一起出發。' },
    { q: 'Perché partono con due moto?', a: 'Perché Alonso non sa guidare la moto.', zh: '因為 Alonso 不會騎摩托車。' },
    { q: "Paul sa dov'è Marsala?", a: 'No, non lo sa. Marsala è in Sicilia, in provincia di Trapani.', zh: '不知道。Marsala 在西西里島的 Trapani 省。' },
    { q: 'Che cosa conosce Paul?', a: 'Conosce il vino Marsala, ma non conosce la città.', zh: '他知道 Marsala 葡萄酒，但不知道這座城市。' },
    { q: 'Quanto dura il viaggio?', a: 'Pensano un mese.', zh: '他們想大概一個月。' },
    { q: 'Che cosa vuole Paul da Roma?', a: 'Vuole un portachiavi con il Colosseo.', zh: '他想要一個有競技場的鑰匙圈。' },
  ],
};

export const sapereConoscereVocab = {
  'it-d8': [
    ['旅行 Il viaggio', [
      ['partire in moto', '騎摩托車出發'],
      ['fare varie tappe', '沿途停好幾站'],
      ['il percorso', '路線'],
      ['fermarsi a…', '在……停留'],
      ['in provincia di Trapani', '在 Trapani 省'],
      ['un portachiavi', '鑰匙圈'],
    ]],
    ['sapere／conoscere', [
      ['Li conosci?', '你認識他們嗎？'],
      ["Sai dov'è?", '你知道在哪裡嗎？'],
      ['Non lo so!', '我不知道！'],
      ['non sa guidare', '不會騎（開）車'],
      ['Conosco il vino Marsala.', '我知道 Marsala 葡萄酒。'],
    ]],
  ],
};

// 作業 10c（Libro 1 – L9 – pag. 121）＋對話句子
const hw = (n, sentence, answer, explain, extra = {}) => ({
  id: `it-sc${n}`,
  level: 'A1',
  type: 'conjugation',
  sentence,
  verb: 'sapere o conoscere?',
  answers: [answer],
  explain,
  ...extra,
});

export const sapereConoscereExercises = [
  hw(1, 'Matteo non ___ sciare.', 'sa', '會不會做某件事（滑雪）用 sapere＋原形：non sa sciare。（作業 10c-1，課本附的答案）'),
  hw(2, '___ Eri, la ragazza giapponese che lavora nel negozio di Gucci?', 'conosci', '認識某個人用 conoscere：Conosci Eri?（作業 10c-2）'),
  hw(3, 'Scusa, ___ che ore sono?', 'sai', '知道一項資訊（現在幾點）用 sapere。對朋友說 scusa，所以用 tu：sai。（作業 10c-3）'),
  hw(4, 'No, mi dispiace, non lo ___!', 'so', 'non lo so＝我不知道（lo 代替「現在幾點」這件事）。（作業 10c-3）'),
  hw(5, "Ragazzi, ___ dov'è Roberto?", 'sapete', '問「你們知道……在哪裡嗎」用 sapere＋子句；ragazzi 是 voi：sapete。（作業 10c-4）'),
  hw(6, 'I miei nonni non ___ gli Stati Uniti.', 'conoscono', '去沒去過、熟不熟悉一個地方用 conoscere；主詞 i miei nonni 是 loro：conoscono。（作業 10c-5）'),
  hw(7, 'Carlotta ___ bene la cucina regionale siciliana.', 'conosce', '熟悉某種事物（西西里料理）用 conoscere：conosce bene。（作業 10c-6）'),
  hw(8, 'Ginevra non ___ parlare bene inglese.', 'sa', '會不會說一種語言用 sapere＋原形：non sa parlare。（作業 10c-7）'),
  hw(9, 'Noi non ___ la moglie di Ugo.', 'conosciamo', '認識人用 conoscere；noi：conosciamo。（作業 10c-8）'),
  hw(10, 'Dove pensate di andare la prossima estate? — Non lo ___ ancora!', 'sappiamo', '對方問「你們」（pensate），所以用 noi 回答：non lo sappiamo ancora。（作業 10c-9）'),
  hw(11, 'Simone e Giorgia non hanno ancora ___ i miei fratelli.', 'conosciuto', '作業 10c-10 有兩個空格，是近過去時：non hanno ancora conosciuto（還沒見過）。conoscere 的過去分詞是 conosciuto，就像投影片的 Hai conosciuto Maria?', { level: 'A2', verb: 'conoscere，過去分詞' }),
  hw(12, 'Alonso non ___ guidare la moto.', 'sa', '對話原句：不會騎摩托車＝non sa guidare。'),
  hw(13, 'Non ___ la città, però conosco il vino Marsala!', 'conosco', '對話原句：不熟悉這座城市用 conoscere。'),
  {
    id: 'it-sc14', level: 'A1', type: 'choice',
    prompt: '「Sai dov’è Marsala?」的回答，哪一句最自然？',
    options: ['No, non lo so!', 'No, non lo conosco!', 'No, non so lo!'],
    answer: 0,
    explain: '問的是資訊（在哪裡），用 sapere；代名詞 lo 放在動詞前面：non lo so。',
  },
  {
    id: 'it-sc15', level: 'A1', type: 'choice',
    prompt: '「我很了解羅馬。」',
    options: ['Conosco bene Roma.', 'So bene Roma.', 'Conosco bene a Roma.'],
    answer: 0,
    explain: '熟悉一個地方用 conoscere，後面直接接地名，不加 a（和西班牙文 conocer a＋人不同）。（老師投影片）',
  },
  { id: 'it-sc16', level: 'A1', type: 'reorder', words: ['Posso', 'chiederti', 'un', 'favore?'], zh: '我可以請你幫個忙嗎？', explain: 'potere＋原形；ti（你）接在原形 chiedere 後面：chiederti。' },
  { id: 'it-sc17', level: 'A1', type: 'reorder', words: ['Sai', 'dove', 'si', 'trova', 'la', 'stazione?'], zh: '你知道車站在哪裡嗎？', explain: 'sapere＋疑問詞 dove 引導的子句。（老師投影片）' },
];
