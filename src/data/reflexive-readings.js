/**
 * 主題短文：反身動詞（verbos reflexivos / verbi riflessivi）
 * es-r7（A1 現在式）、es-r8（A2 簡單過去式）、it-r8（A2 近過去時）
 * 義大利文 A1 的反身動詞短文 it-r6 在 italian-riflessivi.js。
 */

export const esReflexiveReadings = [
  {
    id: 'es-r7',
    level: 'A1',
    theme: '反身動詞',
    title: 'La rutina de Carmen',
    titleZh: 'Carmen 的一天',
    text:
      'Me llamo Carmen y vivo en Valencia con mi hermano Javier. ' +
      'De lunes a viernes {{me despierto|despertarse}} a las siete menos cuarto, pero no {{me levanto|levantarse}} enseguida: me quedo cinco minutos más en la cama. ' +
      'Después {{me ducho|ducharse}}, {{me visto|vestirse}} y desayuno un café con tostadas. ' +
      'Javier es muy lento: {{se afeita|afeitarse}}, {{se peina|peinarse}} y {{se mira|mirarse}} en el espejo durante veinte minutos. Por eso siempre llega tarde al trabajo. ' +
      'Yo trabajo en una farmacia hasta las tres. Por la tarde voy al gimnasio y después {{me relajo|relajarse}} en el sofá con un libro. ' +
      'Javier y yo cenamos juntos a las nueve y media. ' +
      'Normalmente {{me acuesto|acostarse}} a las once y media, pero los viernes salimos con amigos y {{nos divertimos|divertirse}} mucho. ' +
      '¡Ese día nos acostamos muy tarde!',
    vocab: {
      despertarse: { lemma: 'despertarse', pos: '反身動詞（e→ie，yo）', zh: '醒來：me despierto, te despiertas, se despierta…' },
      levantarse: { lemma: 'levantarse', pos: '反身動詞（yo）', zh: '起床' },
      ducharse: { lemma: 'ducharse', pos: '反身動詞（yo）', zh: '淋浴、洗澡' },
      vestirse: { lemma: 'vestirse', pos: '反身動詞（e→i，yo）', zh: '穿衣服：me visto, te vistes, se viste…' },
      afeitarse: { lemma: 'afeitarse', pos: '反身動詞（él）', zh: '刮鬍子' },
      peinarse: { lemma: 'peinarse', pos: '反身動詞（él）', zh: '梳頭髮' },
      mirarse: { lemma: 'mirarse', pos: '反身動詞（él）', zh: '看自己；mirarse en el espejo = 照鏡子' },
      relajarse: { lemma: 'relajarse', pos: '反身動詞（yo）', zh: '放鬆' },
      acostarse: { lemma: 'acostarse', pos: '反身動詞（o→ue，yo）', zh: '上床睡覺：me acuesto, te acuestas, se acuesta…' },
      divertirse: { lemma: 'divertirse', pos: '反身動詞（e→ie，nosotros）', zh: '玩得開心：nos divertimos' },
    },
    questions: [
      {
        type: 'mc',
        q: '¿A qué hora se despierta Carmen de lunes a viernes?',
        qZh: 'Carmen 平日幾點醒來？',
        options: ['A las siete menos cuarto（6:45）', 'A las siete y cuarto（7:15）', 'A las siete y media（7:30）'],
        answer: 0,
        explain: '「me despierto a las siete menos cuarto」= 差一刻七點，也就是 6:45。注意 despertarse 是 e→ie 變音：me despierto。',
      },
      {
        type: 'tf',
        q: 'Javier se prepara muy rápido por la mañana.',
        qZh: 'Javier 早上準備得很快。',
        answer: false,
        explain: '他很慢：se afeita, se peina y se mira en el espejo durante veinte minutos，所以總是遲到。',
      },
      {
        type: 'mc',
        q: '¿Qué hacen Carmen y Javier los viernes?',
        qZh: 'Carmen 和 Javier 星期五做什麼？',
        options: ['Se acuestan temprano（早睡）', 'Salen con amigos y se divierten（和朋友出去玩）', 'Van al gimnasio juntos（一起去健身房）'],
        answer: 1,
        explain: '「los viernes salimos con amigos y nos divertimos mucho」，所以那天很晚睡（nos acostamos muy tarde）。',
      },
    ],
  },
  {
    id: 'es-r8',
    level: 'A2',
    theme: '反身動詞',
    title: 'Un día de vacaciones en Granada',
    titleZh: '格拉納達的假期（過去式）',
    text:
      'El verano pasado mi amiga Lucía y yo fuimos a Granada. ' +
      'El primer día {{nos levantamos|levantarse}} muy temprano porque teníamos entradas para la Alhambra a las ocho y media. ' +
      'Yo {{me duché|ducharse}} rápido, pero Lucía {{se maquilló|maquillarse}} con calma y casi perdimos el autobús. ' +
      'En la Alhambra {{nos quedamos|quedarse}} cuatro horas: los jardines del Generalife son preciosos. ' +
      'Al mediodía hacía mucho calor y yo {{me sentí|sentirse}} un poco mal, así que {{nos sentamos|sentarse}} a la sombra y bebimos mucha agua. ' +
      'Por la tarde volvimos al hotel y {{me eché la siesta|echarse la siesta}}. ' +
      'Por la noche {{nos vestimos|vestirse}} elegantes y fuimos a ver flamenco en el Sacromonte. ' +
      '¡{{Nos divertimos|divertirse}} muchísimo! Esa noche {{me acosté|acostarse}} a las dos, muy cansada pero feliz.',
    vocab: {
      levantarse: { lemma: 'levantarse', pos: '反身動詞・過去式（nosotros）', zh: '起床：nos levantamos' },
      ducharse: { lemma: 'ducharse', pos: '反身動詞・過去式（yo）', zh: '淋浴：me duché' },
      maquillarse: { lemma: 'maquillarse', pos: '反身動詞・過去式（ella）', zh: '化妝：se maquilló' },
      quedarse: { lemma: 'quedarse', pos: '反身動詞・過去式（nosotros）', zh: '待、停留：nos quedamos' },
      sentirse: { lemma: 'sentirse', pos: '反身動詞・過去式（yo）', zh: '感覺（身體）：me sentí mal = 我覺得不舒服' },
      sentarse: { lemma: 'sentarse', pos: '反身動詞・過去式（nosotros）', zh: '坐下：nos sentamos' },
      'echarse la siesta': { lemma: 'echarse la siesta', pos: '反身動詞片語・過去式（yo）', zh: '睡午覺：me eché la siesta' },
      vestirse: { lemma: 'vestirse', pos: '反身動詞・過去式（nosotros）', zh: '穿衣服：nos vestimos elegantes = 穿得很正式' },
      divertirse: { lemma: 'divertirse', pos: '反身動詞・過去式（nosotros）', zh: '玩得開心：nos divertimos' },
      acostarse: { lemma: 'acostarse', pos: '反身動詞・過去式（yo）', zh: '上床睡覺：me acosté（過去式不變音）' },
    },
    questions: [
      {
        type: 'mc',
        q: '¿Por qué se levantaron muy temprano el primer día?',
        qZh: '第一天她們為什麼很早起床？',
        options: ['Porque tenían entradas para la Alhambra a las 8:30（有 8:30 的阿蘭布拉宮門票）', 'Porque hacía mucho calor（天氣很熱）', 'Porque el hotel era ruidoso（飯店很吵）'],
        answer: 0,
        explain: '「nos levantamos muy temprano porque teníamos entradas para la Alhambra a las ocho y media」。反身動詞的過去式：代名詞照樣放前面，nos levantamos。',
      },
      {
        type: 'tf',
        q: 'Lucía se maquilló muy rápido.',
        qZh: 'Lucía 化妝化得很快。',
        answer: false,
        explain: '她「se maquilló con calma」慢慢化，所以她們差點錯過公車（casi perdimos el autobús）。',
      },
      {
        type: 'mc',
        q: '¿Qué hizo la narradora por la tarde?',
        qZh: '敘述者下午做了什麼？',
        options: ['Se echó la siesta（睡午覺）', 'Fue a la playa（去海邊）', 'Se quedó en la Alhambra（留在阿蘭布拉宮）'],
        answer: 0,
        explain: '「Por la tarde volvimos al hotel y me eché la siesta」。轉述第三人稱：me eché → se echó。',
      },
    ],
  },
];

export const itReflexiveReadingA2 = {
  id: 'it-r8',
  level: 'A2',
  theme: '反身動詞',
  title: 'Una domenica diversa',
  titleZh: '不一樣的星期天（近過去時）',
  text:
    'Domenica scorsa Giulia {{si è svegliata|svegliata}} alle sei, anche se non doveva lavorare. ' +
    'Perché? Perché lei e il suo ragazzo, Marco, avevano un treno per Venezia alle sette e mezza. ' +
    'Giulia {{si è alzata|alzata}} subito, {{si è lavata|lavata}} e {{si è vestita|vestita}} in dieci minuti. ' +
    'Marco invece {{si è addormentato|addormentato}} di nuovo! Giulia l\'ha chiamato tre volte e alla fine sono arrivati in stazione di corsa. ' +
    'A Venezia {{si sono divertiti|divertiti}} molto: hanno fatto un giro in gondola e hanno mangiato le sarde in saor. ' +
    'Nel pomeriggio {{si sono riposati|riposati}} in un caffè in Piazza San Marco. ' +
    'La sera, sul treno del ritorno, Marco ha detto: «Scusa per stamattina. La prossima volta {{mi sveglio|sveglio}} io per primo!». ' +
    'Giulia ha riso: «Va bene, ma {{ricordati|ricordati}} la sveglia!»',
  vocab: {
    svegliata: { lemma: 'svegliarsi', pos: '反身動詞・近過去時（lei）', zh: '醒來：si è svegliata（主詞是女性，分詞用 -a）' },
    alzata: { lemma: 'alzarsi', pos: '反身動詞・近過去時（lei）', zh: '起床：si è alzata' },
    lavata: { lemma: 'lavarsi', pos: '反身動詞・近過去時（lei）', zh: '洗（自己）：si è lavata' },
    vestita: { lemma: 'vestirsi', pos: '反身動詞・近過去時（lei）', zh: '穿衣服：si è vestita' },
    addormentato: { lemma: 'addormentarsi', pos: '反身動詞・近過去時（lui）', zh: '睡著：si è addormentato（主詞是男性，分詞用 -o）' },
    divertiti: { lemma: 'divertirsi', pos: '反身動詞・近過去時（loro）', zh: '玩得開心：si sono divertiti（複數 -i）' },
    riposati: { lemma: 'riposarsi', pos: '反身動詞・近過去時（loro）', zh: '休息：si sono riposati' },
    sveglio: { lemma: 'svegliarsi', pos: '反身動詞・現在時（io）', zh: '醒來：mi sveglio（口語用現在時說未來的事）' },
    ricordati: { lemma: 'ricordarsi', pos: '反身動詞・命令式（tu）', zh: '記得！命令式的代名詞接在動詞後面：ricorda＋ti' },
  },
  questions: [
    {
      type: 'mc',
      q: 'Perché Giulia si è svegliata presto?',
      qZh: 'Giulia 為什麼很早起床？',
      options: ['Perché avevano un treno per Venezia（要搭火車去威尼斯）', 'Perché doveva lavorare（要上班）', 'Perché Marco l\'ha chiamata（Marco 打電話給她）'],
      answer: 0,
      explain: '「avevano un treno per Venezia alle sette e mezza」。反身動詞的近過去時用 essere：si è svegliata，分詞配合主詞陰陽性與單複數。',
    },
    {
      type: 'tf',
      q: 'Marco si è alzato subito.',
      qZh: 'Marco 一醒來就馬上起床。',
      answer: false,
      explain: '「Marco invece si è addormentato di nuovo!」他又睡著了，Giulia 叫了他三次。',
    },
    {
      type: 'mc',
      q: 'Dove si sono riposati nel pomeriggio?',
      qZh: '他們下午在哪裡休息？',
      options: ['In un caffè in Piazza San Marco（聖馬可廣場的咖啡館）', 'In albergo（旅館）', 'Sul treno（火車上）'],
      answer: 0,
      explain: '「Nel pomeriggio si sono riposati in un caffè in Piazza San Marco」。兩個人（Giulia e Marco）→ si sono riposati。',
    },
  ],
};
