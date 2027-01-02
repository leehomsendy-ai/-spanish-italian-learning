/**
 * 旅遊建議對話：塞維亞（Mei 與 Miguel）、葡萄牙（Lucía／Giulia 與 João），西義對照
 *   sv1–sv4 塞維亞（出發前、景點、美食、行程）、pt1–pt2 葡萄牙（景點、美食與波多）
 *   動詞表 es-v-tr／it-v-tr（句型、時態、講義例句、葡萄牙語實用句）、題庫 *-trip-e*
 * 內容與講義 PDF 相同；由 spanish.js、italian.js、monologues.js、topic-vocab.js 併入網站。
 */

const qa = (q, a, zh) => ({ q, a, zh });
const L = (text, zh) => ({ text, zh });

// [0 提問的女生／1 給建議的男生, 西文, 義文, 中文]
const SV1 = [
  [0, "¡Hola, Miguel! ¿Sabes qué? ¡En abril voy a viajar a Sevilla!", "Ciao, Miguel! Sai una cosa? Ad aprile vado a Siviglia!", "嗨，Miguel！你知道嗎？我四月要去塞維亞旅行！"],
  [1, "¡Qué bien! Sevilla es una ciudad preciosa y muy alegre. ¿Has estado alguna vez en Andalucía?", "Che bello! Siviglia è una città bellissima e molto allegra. Sei mai stata in Andalusia?", "太好了！塞維亞是一座美麗又歡樂的城市。你去過安達魯西亞嗎？"],
  [0, "Sí, he estado en Granada. Fui hace diez años, en invierno, en febrero. Visité la Alhambra y me encantó, pero todavía no he ido a Sevilla. ¿Y tú?", "Sì, sono stata a Granada. Ci sono andata dieci anni fa, in inverno, a febbraio. Ho visitato l'Alhambra e mi è piaciuta molto, ma non sono ancora andata a Siviglia. E tu?", "有，我去過格拉納達。我是十年前的冬天、二月去的。我參觀了阿爾罕布拉宮，非常喜歡，但還沒去過塞維亞。你呢？"],
  [1, "Hombre, ¡claro! He ido muchas veces. La última vez fue hace dos años.", "Certo! Ci sono andato molte volte. L'ultima volta è stata due anni fa.", "那當然！我去過很多次。上一次是兩年前。"],
  [0, "¿Cuántos días estuviste? ¿Y con quién fuiste?", "Quanti giorni sei rimasto? E con chi sei andato?", "你待了幾天？跟誰去的？"],
  [1, "Estuve cuatro días con mi hermana. Lo pasamos muy bien.", "Sono rimasto quattro giorni con mia sorella. Ci siamo divertiti molto.", "我和我姊姊待了四天，我們玩得很開心。"],
  [0, "¿Qué tiempo hace en abril?", "Che tempo fa ad aprile?", "四月天氣怎麼樣？"],
  [1, "En primavera hace muy buen tiempo. En verano, en cambio, hace muchísimo calor.", "In primavera fa molto bello. In estate, invece, fa caldissimo.", "春天天氣很好。夏天就不一樣了，非常熱。"],
];
const SV2 = [
  [0, "Solo tengo tres días. ¿Qué lugares me recomiendas?", "Ho solo tre giorni. Quali posti mi consigli?", "我只有三天。你推薦我去哪些地方？"],
  [1, "Primero, tienes que ver la Catedral. Es enorme y tiene una torre famosa llamada la Giralda.", "Prima di tutto devi vedere la Cattedrale. È enorme e ha una torre famosa chiamata Giralda.", "首先，你一定要看大教堂。它非常巨大，還有一座名叫吉拉達的著名塔樓。"],
  [0, "¿Se puede subir a la torre?", "Si può salire sulla torre?", "塔樓可以上去嗎？"],
  [1, "Sí. Yo subí hace dos años y me encantaron las vistas.", "Sì. Io ci sono salito due anni fa e il panorama mi è piaciuto moltissimo.", "可以。我兩年前上去過，很喜歡上面的景色。"],
  [0, "¿Y el Real Alcázar? He visto muchas fotos en internet.", "E il Real Alcázar? Ho visto molte foto su internet.", "那王宮呢？我在網路上看過很多照片。"],
  [1, "Es un palacio antiguo con jardines preciosos. Eso sí, compra la entrada con antelación, porque siempre hay mucha gente.", "È un palazzo antico con giardini bellissimi. Però compra il biglietto in anticipo, perché c'è sempre molta gente.", "那是一座古老的宮殿，花園很美。不過記得提前買票，因為人總是很多。"],
  [0, "Vale. También me gustaría ver azulejos.", "Va bene. Mi piacerebbe anche vedere gli azulejos.", "好。我也想看花磚。"],
  [1, "Entonces tienes que ir a la Plaza de España. Allí hay azulejos de las diferentes provincias de España.", "Allora devi andare in Plaza de España. Lì ci sono gli azulejos delle diverse province della Spagna.", "那你一定要去西班牙廣場。那裡有西班牙各省的花磚。"],
  [0, "¡Qué maravilla! ¿Y por la tarde?", "Che meraviglia! E nel pomeriggio?", "太棒了！那下午呢？"],
  [1, "Puedes pasear por el barrio de Santa Cruz, que tiene calles estrechas y muy bonitas, o dar un paseo en barco por el río Guadalquivir.", "Puoi passeggiare nel quartiere di Santa Cruz, che ha strade strette e molto belle, o fare un giro in barca sul fiume Guadalquivir.", "你可以在聖十字區散步，那裡的街道狹窄又漂亮；也可以在瓜達幾維河搭船遊覽。"],
];
const SV3 = [
  [0, "Ahora, lo más importante: ¡la comida! ¿Qué desayuna la gente en Sevilla?", "Adesso la cosa più importante: il cibo! Che cosa mangia la gente a colazione a Siviglia?", "現在來談最重要的：吃的！塞維亞人早餐吃什麼？"],
  [1, "Pan con tomate, aceite de oliva y jamón, y un zumo de naranja natural. Y si te gusta el dulce, churros con chocolate.", "Pane con pomodoro, olio d'oliva e prosciutto, e una spremuta d'arancia. E se ti piacciono i dolci, churros con la cioccolata calda.", "麵包配番茄、橄欖油和火腿，再來一杯現榨柳橙汁。如果你喜歡甜食，可以吃吉拿棒配熱巧克力。"],
  [0, "¡Ay, me encantan los churros! ¿Y para comer?", "Ah, adoro i churros! E a pranzo?", "啊，我超愛吉拿棒！那午餐呢？"],
  [1, "Si hace calor, pide gazpacho o salmorejo.", "Se fa caldo, ordina il gazpacho o il salmorejo.", "天氣熱的話，就點番茄冷湯或番茄濃冷湯。"],
  [0, "¿Qué diferencia hay?", "Che differenza c'è?", "有什麼不同？"],
  [1, "Los dos son sopas frías de tomate, pero el salmorejo es más espeso y lleva huevo duro y jamón por encima.", "Sono tutte e due zuppe fredde di pomodoro, ma il salmorejo è più denso e sopra ha uovo sodo e prosciutto.", "兩種都是番茄冷湯，但 salmorejo 比較濃稠，上面會放水煮蛋和火腿。"],
  [0, "¿Hay algún plato sin carne?", "C'è qualche piatto senza carne?", "有沒有不含肉的菜？"],
  [1, "Sí, las espinacas con garbanzos. Son muy típicas de Sevilla. Pero pregunta antes, porque a veces llevan chorizo.", "Sì, gli spinaci con i ceci. Sono molto tipici di Siviglia. Ma chiedi prima, perché a volte c'è il chorizo.", "有，菠菜燉鷹嘴豆，是很道地的塞維亞菜。不過要先問一下，因為有時候會加西班牙香腸。"],
  [0, "¿Y de pescado?", "E di pesce?", "那魚類料理呢？"],
  [1, "El pescaíto frito, con limón y una cerveza muy fría. ¡Está riquísimo! Y si te gusta la carne, prueba la carrillada de cerdo.", "Il pescaíto frito, cioè pesciolini fritti, con il limone e una birra molto fredda. È buonissimo! E se ti piace la carne, assaggia la guancia di maiale.", "炸小魚，配檸檬和冰涼的啤酒，好吃極了！如果你喜歡吃肉，就嚐嚐燉豬頰肉。"],
];
const SV4 = [
  [0, "¿Dónde puedo tomar tapas?", "Dove posso mangiare le tapas?", "我可以去哪裡吃 tapas？"],
  [1, "En Triana, al otro lado del río. Es un barrio con bares tradicionales y un mercado donde venden jamón ibérico, queso y fruta.", "A Triana, dall'altra parte del fiume. È un quartiere con bar tradizionali e un mercato dove vendono prosciutto iberico, formaggio e frutta.", "去河對岸的特里亞納區。那一區有傳統酒吧，還有一個市場，賣伊比利火腿、起司和水果。"],
  [0, "¿Es caro comer allí?", "È caro mangiare lì?", "在那裡吃飯貴嗎？"],
  [1, "Hombre, barato barato no, pero vaya, tampoco es muy caro. Puedes comer bien por unos quince euros.", "Beh, proprio economico no, ma non è neanche molto caro. Puoi mangiare bene con circa quindici euro.", "嗯，說便宜也沒有很便宜，不過也不算太貴。大約十五歐元就能吃得不錯。"],
  [0, "¿Y qué puedo hacer por la noche?", "E che cosa posso fare la sera?", "那晚上可以做什麼？"],
  [1, "¡Ver flamenco! En Sevilla a la gente le gusta mucho bailar y ver flamenco. En Triana puedes ver un espectáculo.", "Vedere il flamenco! A Siviglia alla gente piace molto ballare e vedere il flamenco. A Triana puoi vedere uno spettacolo.", "看佛朗明哥舞！塞維亞人很喜歡跳舞和看佛朗明哥舞。你可以在特里亞納區看一場表演。"],
  [0, "Perfecto. El primer día voy a visitar la Catedral y el Real Alcázar; el segundo, la Plaza de España y el río; y el tercero, Triana.", "Perfetto. Il primo giorno visito la Cattedrale e il Real Alcázar; il secondo, Plaza de España e il fiume; e il terzo, Triana.", "太好了。第一天我要參觀大教堂和王宮；第二天去西班牙廣場和河邊；第三天去特里亞納區。"],
  [1, "¡Qué buen plan! Te va a encantar.", "Che bel programma! Ti piacerà moltissimo.", "真是個好計畫！你一定會喜歡的。"],
  [0, "¡Muchas gracias, Miguel! ¿Qué te traigo de Sevilla?", "Grazie mille, Miguel! Che cosa ti porto da Siviglia?", "太謝謝你了，Miguel！要我從塞維亞帶什麼給你？"],
  [1, "Una botella de aceite de oliva... ¡y muchas fotos!", "Una bottiglia di olio d'oliva... e tante foto!", "一瓶橄欖油……還有很多照片！"],
];
const PT1 = [
  [0, "¡Hola, João! Tengo buenas noticias: en mayo voy a viajar a Portugal. ¿Me ayudas con el viaje?", "Ciao, João! Ho una bella notizia: a maggio vado in Portogallo. Mi aiuti con il viaggio?", "嗨，João！我有好消息：五月我要去葡萄牙旅行。你可以幫我規劃嗎？"],
  [1, "¡Qué alegría! Claro que sí. Yo soy de Oporto. ¿Has estado alguna vez en Portugal?", "Che bello! Certo. Io sono di Porto. Sei mai stata in Portogallo?", "太開心了！當然可以。我是波多人。你去過葡萄牙嗎？"],
  [0, "No, nunca he estado allí. El año pasado fui a Sevilla y me encantó.", "No, non ci sono mai stata. L'anno scorso sono andata a Siviglia e mi è piaciuta molto.", "沒有，我從來沒去過。去年我去了塞維亞，非常喜歡。"],
  [1, "¿Cuántos días vas a estar?", "Quanti giorni resti?", "你要待幾天？"],
  [0, "Una semana. ¿Qué ciudades me recomiendas?", "Una settimana. Quali città mi consigli?", "一個星期。你推薦我去哪些城市？"],
  [1, "Te recomiendo cuatro días en Lisboa, con una excursión a Sintra, y tres días en Oporto.", "Ti consiglio quattro giorni a Lisbona, con una gita a Sintra, e tre giorni a Porto.", "我建議你在里斯本待四天，其中一天去辛特拉，然後在波多待三天。"],
  [0, "¿Qué tengo que ver en Lisboa?", "Che cosa devo vedere a Lisbona?", "在里斯本一定要看什麼？"],
  [1, "Primero, tienes que ir al barrio de Belém. Allí están la Torre de Belém y el Monasterio de los Jerónimos. Compra las entradas por internet, porque suele haber cola.", "Prima devi andare nel quartiere di Belém. Lì ci sono la Torre di Belém e il Monastero dos Jerónimos. Compra i biglietti online, perché spesso c'è la fila.", "首先你要去貝倫區，那裡有貝倫塔和傑羅尼莫斯修道院。門票先上網買，因為常常要排隊。"],
  [0, "¿Y el famoso tranvía amarillo?", "E il famoso tram giallo?", "那有名的黃色電車呢？"],
  [1, "Es el tranvía veintiocho. Pasa por las calles estrechas de Alfama, el barrio más antiguo. Súbete temprano, porque siempre va lleno. ¡Y cuidado con la cartera!", "È il tram ventotto. Passa per le strade strette di Alfama, il quartiere più antico. Prendilo presto, perché è sempre pieno. E attenta al portafoglio!", "那是 28 號電車，會經過阿爾法瑪的狹窄街道，那是最古老的一區。要早點去搭，因為車上總是很擠。還要小心錢包！"],
  [0, "¿Dónde puedo ver la puesta de sol?", "Dove posso vedere il tramonto?", "在哪裡可以看夕陽？"],
  [1, "En el mirador de Senhora do Monte. Las vistas son preciosas. Por la noche, puedes escuchar fado en Alfama.", "Dal belvedere di Senhora do Monte. Il panorama è bellissimo. La sera puoi ascoltare il fado ad Alfama.", "在 Senhora do Monte 觀景臺，景色非常美。晚上你可以在阿爾法瑪聽法朵（fado）。"],
  [0, "¿Cómo se va a Sintra?", "Come si arriva a Sintra?", "去辛特拉要怎麼去？"],
  [1, "En tren, desde la estación de Rossio. Se tarda unos cuarenta minutos. Reserva antes la entrada al interior del Palacio da Pena, porque es con hora fija.", "In treno, dalla stazione di Rossio. Ci vogliono circa quaranta minuti. Prenota prima il biglietto per l'interno del Palácio da Pena, perché l'ingresso è a orario fisso.", "搭火車，從 Rossio 車站出發，大約四十分鐘。佩納宮內部的門票要提前預訂，因為是限定時段入場。"],
];
const PT2 = [
  [0, "¡Qué bien! Ahora, lo más importante: ¿qué se come en Portugal?", "Che bello! Adesso la cosa più importante: che cosa si mangia in Portogallo?", "太好了！現在問最重要的：在葡萄牙要吃什麼？"],
  [1, "Mucho bacalao. Prueba el bacalhau à Brás: lleva bacalao, huevo y patatas fritas muy finas.", "Tanto baccalà. Assaggia il bacalhau à Brás: ci sono baccalà, uova e patatine fritte molto sottili.", "吃很多鱈魚。你嚐嚐 bacalhau à Brás：裡面有鱈魚、蛋和很細的炸薯絲。"],
  [0, "¡Qué rico! ¿Y de postre?", "Che buono! E come dolce?", "聽起來好好吃！那甜點呢？"],
  [1, "Un pastel de nata con canela y un café. Los más famosos son los de Pastéis de Belém, una pastelería que abrió en mil ochocientos treinta y siete.", "Un pastel de nata con la cannella e un caffè. I più famosi sono quelli di Pastéis de Belém, una pasticceria che ha aperto nel milleottocentotrentasette.", "葡式蛋塔，撒上肉桂粉，配一杯咖啡。最有名的是 Pastéis de Belém 這家店，1837 年開業。"],
  [0, "¿Cómo se va de Lisboa a Oporto?", "Come si va da Lisbona a Porto?", "從里斯本到波多怎麼去？"],
  [1, "En tren rápido. Se tarda unas tres horas. Tienes que reservar el asiento.", "Con il treno veloce. Ci vogliono circa tre ore. Devi prenotare il posto.", "搭快速火車，大約三小時。你必須預訂座位。"],
  [0, "¿Qué hay que ver en Oporto?", "Che cosa bisogna vedere a Porto?", "在波多要看什麼？"],
  [1, "Pasea por la Ribeira, junto al río Duero, y cruza a pie el puente de Don Luis Primero. Al otro lado están las bodegas de vino de Oporto.", "Passeggia nella Ribeira, lungo il fiume Douro, e attraversa a piedi il ponte Dom Luís Primo. Dall'altra parte ci sono le cantine del vino Porto.", "沿著斗羅河畔的 Ribeira 區散步，再走路過路易一世大橋。對岸就是波特酒的酒窖。"],
  [0, "¿Qué plato típico me recomiendas?", "Quale piatto tipico mi consigli?", "你推薦哪一道特色菜？"],
  [1, "La francesinha: un sándwich con varias carnes, queso fundido y una salsa un poco picante. ¡Es enorme! La semana pasada comí una y no pude cenar.", "La francesinha: un panino con vari tipi di carne, formaggio fuso e una salsa un po' piccante. È enorme! La settimana scorsa ne ho mangiata una e non ho potuto cenare.", "Francesinha：夾了好幾種肉的三明治，有融化的起司和微辣的醬汁。份量超大！我上星期吃了一個，晚餐就吃不下了。"],
  [0, "¡Ja, ja! ¿Algún consejo para los restaurantes?", "Ah, ah! Qualche consiglio per i ristoranti?", "哈哈！在餐廳有什麼要注意的嗎？"],
  [1, "Sí. El pan y las aceitunas de la mesa normalmente no son gratis. Si no los quieres, di: «Não, obrigada».", "Sì. Il pane e le olive sul tavolo di solito non sono gratis. Se non li vuoi, di': «Não, obrigada».", "有。桌上的麵包和橄欖通常不是免費的。如果不想要，就說「Não, obrigada」。"],
  [0, "¿Cómo se dice «la cuenta, por favor» en portugués?", "Come si dice «il conto, per favore» in portoghese?", "「請結帳」用葡萄牙文怎麼說？"],
  [1, "«A conta, por favor». Es muy fácil.", "«A conta, por favor». È facilissimo.", "「A conta, por favor」。很簡單。"],
  [0, "¡Obrigada, João! Me has ayudado mucho.", "Obrigada, João! Mi hai aiutato molto.", "Obrigada，João！你幫了我很多忙。"],
  [1, "¡De nada! ¡Buen viaje! Mándame fotos.", "Prego! Buon viaggio! Mandami le foto.", "不客氣！旅途愉快！記得傳照片給我。"],
];

const build = (rows, i, names) => rows.map((r) => ({ speaker: names[r[0]], text: r[1 + i], zh: r[3] }));
const SV_SOURCE = '講義：塞維亞旅遊美食對話';
const PT_SOURCE = '講義：葡萄牙旅遊對話';
// [id, 資料, 來源, 情境, 中文標題, 西文標題, 義文標題]
const SETS = [
  ['sv1', SV1, SV_SOURCE, '行前', '塞維亞旅遊 1：出發之前', 'Sevilla: antes del viaje', 'Siviglia: prima del viaggio'],
  ['sv2', SV2, SV_SOURCE, '景點', '塞維亞旅遊 2：景點建議', 'Sevilla: ¿qué puedo ver?', 'Siviglia: che cosa posso vedere?'],
  ['sv3', SV3, SV_SOURCE, '美食', '塞維亞旅遊 3：美食建議', 'Sevilla: ¿qué puedo comer?', 'Siviglia: che cosa posso mangiare?'],
  ['sv4', SV4, SV_SOURCE, '行程', '塞維亞旅遊 4：Tapas、佛朗明哥與行程', 'Sevilla: tapas, flamenco y el plan', 'Siviglia: tapas, flamenco e programma'],
  ['pt1', PT1, PT_SOURCE, '景點', '葡萄牙旅遊 1：里斯本與辛特拉', 'Portugal: Lisboa y Sintra', 'Portogallo: Lisbona e Sintra'],
  ['pt2', PT2, PT_SOURCE, '美食', '葡萄牙旅遊 2：美食與波多', 'Portugal: la comida y Oporto', 'Portogallo: il cibo e Porto'],
];

const NOTES = {
  es: {
    sv1: '問經驗用現在完成式（¿Has estado alguna vez…?）；說出明確時間或追問細節，就改用簡單過去式（fue hace dos años、estuviste）。',
    sv2: '給建議：tienes que＋原形（強烈建議）、puedes＋原形（提供選項）、命令式 compra。me gustaría＋原形＝我想要……（禮貌）。',
    sv3: '點餐建議用 tú 命令式：pide（pedir，e→i）、prueba（probar，o→ue）、pregunta。llevar 在這裡是「含有（食材）」。',
    sv4: 'Hombre 是緩衝語氣，不是指「男人」；barato barato 重複一次表示強調；vaya 修正前面的說法。ir a＋原形＝計畫。',
    pt1: '¿Cómo se va?＝怎麼去？、se tarda＝要花（多少時間），都是 se＋第三人稱，不指定是誰。hora fija＝限定時段。',
    pt2: 'hay que＋原形＝應該要（不指定人）；tienes que＋原形＝你必須。bacalhau à Brás、«Não, obrigada»、«A conta, por favor» 是葡萄牙文，音檔由西文語音念，發音僅供參考。',
  },
  it: {
    sv1: '義文的經驗和過去的事都用近過去式：Sei mai stata…?、L\'ultima volta è stata due anni fa。用 essere 時，過去分詞要配合性別：女生 stata、andata，男生 rimasto、andato。',
    sv2: '給建議：devi＋原形（強烈建議）、puoi＋原形（提供選項）、命令式 compra。mi piacerebbe＋原形＝我想要……（禮貌）。',
    sv3: '點餐建議用 tu 命令式：ordina、assaggia、chiedi。西文 pedir 和 preguntar，義文都可以用 chiedere。',
    sv4: '西文 barato barato no，義文說 proprio economico no。義文常直接用現在式說計畫：Il primo giorno visito…',
    pt1: 'Come si arriva?＝怎麼去？；ci vogliono＋複數時間＝要花（多久），單數用 ci vuole un\'ora。a orario fisso＝限定時段。',
    pt2: 'bisogna＋原形＝應該要（不指定人）；devi＋原形＝你必須。bacalhau à Brás、«Não, obrigada»、«A conta, por favor» 是葡萄牙文，音檔由義文語音念，發音僅供參考。',
  },
};

const QUESTIONS = {
  es: {
    sv1: [
      qa('¿Cuándo va a viajar Mei a Sevilla?', 'Va a viajar en abril.', '她四月要去。'),
      qa('¿Cuándo fue Mei a Granada y qué visitó?', 'Fue hace diez años, en febrero, y visitó la Alhambra.', '她十年前的二月去的，參觀了阿爾罕布拉宮。'),
      qa('¿Cuántos días estuvo Miguel en Sevilla la última vez?', 'Estuvo cuatro días.', '他待了四天。'),
      qa('¿Qué tiempo hace en verano?', 'Hace muchísimo calor.', '非常熱。'),
    ],
    sv2: [
      qa('¿Cómo se llama la torre de la Catedral?', 'Se llama la Giralda.', '叫做吉拉達塔。'),
      qa('¿Por qué hay que comprar la entrada del Alcázar con antelación?', 'Porque siempre hay mucha gente.', '因為人總是很多。'),
      qa('¿Dónde hay azulejos de las provincias de España?', 'En la Plaza de España.', '在西班牙廣場。'),
    ],
    sv3: [
      qa('¿Qué diferencia hay entre el gazpacho y el salmorejo?', 'El salmorejo es más espeso y lleva huevo duro y jamón por encima.', 'salmorejo 比較濃稠，上面放水煮蛋和火腿。'),
      qa('¿Qué plato sin carne recomienda Miguel?', 'Recomienda las espinacas con garbanzos.', '他推薦菠菜燉鷹嘴豆。'),
    ],
    sv4: [
      qa('¿Dónde está Triana?', 'Está al otro lado del río.', '在河對岸。'),
      qa('¿Cuánto cuesta comer bien allí?', 'Cuesta unos quince euros.', '大約十五歐元。'),
      qa('¿Qué quiere Miguel de Sevilla?', 'Quiere una botella de aceite de oliva y muchas fotos.', '他想要一瓶橄欖油和很多照片。'),
    ],
    pt1: [
      qa('¿Cuántos días va a estar Lucía en Portugal?', 'Va a estar una semana.', '她要待一個星期。'),
      qa('¿Qué tranvía pasa por Alfama?', 'El tranvía veintiocho.', '28 號電車。'),
      qa('¿Desde qué estación sale el tren a Sintra?', 'Desde la estación de Rossio.', '從 Rossio 車站。'),
    ],
    pt2: [
      qa('¿Cuánto se tarda de Lisboa a Oporto en tren rápido?', 'Se tarda unas tres horas.', '大約三小時。'),
      qa('¿Qué lleva la francesinha?', 'Lleva varias carnes, queso fundido y una salsa un poco picante.', '有好幾種肉、融化的起司和微辣的醬汁。'),
      qa('¿Son gratis el pan y las aceitunas?', 'No, normalmente no son gratis.', '不是，通常要收費。'),
    ],
  },
  it: {
    sv1: [
      qa('Quando va Mei a Siviglia?', 'Ci va ad aprile.', '她四月要去。'),
      qa('Quando è andata Mei a Granada e che cosa ha visitato?', "Ci è andata dieci anni fa, a febbraio, e ha visitato l'Alhambra.", '她十年前的二月去的，參觀了阿爾罕布拉宮。'),
      qa("Quanti giorni è rimasto Miguel a Siviglia l'ultima volta?", 'È rimasto quattro giorni.', '他待了四天。'),
      qa('Che tempo fa in estate?', 'Fa caldissimo.', '非常熱。'),
    ],
    sv2: [
      qa('Come si chiama la torre della Cattedrale?', 'Si chiama Giralda.', '叫做吉拉達塔。'),
      qa("Perché bisogna comprare in anticipo il biglietto dell'Alcázar?", "Perché c'è sempre molta gente.", '因為人總是很多。'),
      qa('Dove sono gli azulejos delle province della Spagna?', 'Sono in Plaza de España.', '在西班牙廣場。'),
    ],
    sv3: [
      qa("Che differenza c'è tra il gazpacho e il salmorejo?", 'Il salmorejo è più denso e sopra ha uovo sodo e prosciutto.', 'salmorejo 比較濃稠，上面放水煮蛋和火腿。'),
      qa('Quale piatto senza carne consiglia Miguel?', 'Consiglia gli spinaci con i ceci.', '他推薦菠菜燉鷹嘴豆。'),
    ],
    sv4: [
      qa("Dov'è Triana?", "È dall'altra parte del fiume.", '在河對岸。'),
      qa('Quanto costa mangiare bene lì?', 'Costa circa quindici euro.', '大約十五歐元。'),
      qa('Che cosa vuole Miguel da Siviglia?', "Vuole una bottiglia di olio d'oliva e tante foto.", '他想要一瓶橄欖油和很多照片。'),
    ],
    pt1: [
      qa('Quanti giorni resta Giulia in Portogallo?', 'Resta una settimana.', '她要待一個星期。'),
      qa('Quale tram passa per Alfama?', 'Il tram ventotto.', '28 號電車。'),
      qa('Da quale stazione parte il treno per Sintra?', 'Dalla stazione di Rossio.', '從 Rossio 車站。'),
    ],
    pt2: [
      qa('Quanto ci vuole da Lisbona a Porto con il treno veloce?', 'Ci vogliono circa tre ore.', '大約三小時。'),
      qa("Che cosa c'è nella francesinha?", "Ci sono vari tipi di carne, formaggio fuso e una salsa un po' piccante.", '有好幾種肉、融化的起司和微辣的醬汁。'),
      qa('Il pane e le olive sono gratis?', 'No, di solito non sono gratis.', '不是，通常要收費。'),
    ],
  },
};

const dialoguesOf = (lang) =>
  SETS.map(([id, rows, source, scene, titleZh, esTitle, itTitle]) => ({
    id: `${lang}-${id}`,
    level: 'A2',
    source,
    title: lang === 'es' ? esTitle : itTitle,
    titleZh,
    scene,
    note: NOTES[lang][id],
    lines: build(rows, lang === 'es' ? 0 : 1, id.startsWith('sv') ? ['Mei', 'Miguel'] : [lang === 'es' ? 'Lucía' : 'Giulia', 'João']),
    questions: QUESTIONS[lang][id],
  }));
export const tripDialogues = { es: dialoguesOf('es'), it: dialoguesOf('it') };

/** 一人獨白：[角色, 聲音, [西文, 義文, 中文]…] */
const MONO = {
  sv1: ['Mei', 'F', [
    ['En abril voy a viajar a Sevilla.', 'Ad aprile vado a Siviglia.', '四月我要去塞維亞旅行。'],
    ['Fui a Granada hace diez años, en invierno, y visité la Alhambra.', "Sono andata a Granada dieci anni fa, in inverno, e ho visitato l'Alhambra.", '十年前的冬天我去了格拉納達，參觀了阿爾罕布拉宮。'],
    ['Todavía no he ido a Sevilla.', 'Non sono ancora andata a Siviglia.', '我還沒去過塞維亞。'],
    ['Mi amigo Miguel ha ido muchas veces a Sevilla.', 'Il mio amico Miguel è andato molte volte a Siviglia.', '我的朋友 Miguel 去過塞維亞很多次。'],
    ['La última vez estuvo cuatro días con su hermana.', "L'ultima volta è rimasto quattro giorni con sua sorella.", '上一次他和他姊姊待了四天。'],
    ['En primavera hace muy buen tiempo.', 'In primavera fa molto bello.', '春天天氣很好。'],
  ]],
  sv2: ['Mei', 'F', [
    ['Solo tengo tres días en Sevilla.', 'Ho solo tre giorni a Siviglia.', '我在塞維亞只有三天。'],
    ['Quiero ver la Catedral y subir a la Giralda.', 'Voglio vedere la Cattedrale e salire sulla Giralda.', '我想看大教堂，還要登上吉拉達塔。'],
    ['Tengo que comprar la entrada del Alcázar con antelación.', "Devo comprare in anticipo il biglietto dell'Alcázar.", '王宮的門票我必須提前買。'],
    ['En la Plaza de España voy a ver los azulejos.', 'In Plaza de España vedrò gli azulejos.', '在西班牙廣場我要看花磚。'],
    ['Por la tarde quiero dar un paseo en barco por el río.', 'Nel pomeriggio voglio fare un giro in barca sul fiume.', '下午我想在河上搭船遊覽。'],
  ]],
  sv3: ['Miguel', 'M', [
    ['En Sevilla desayunamos pan con tomate, aceite de oliva y jamón.', "A Siviglia a colazione mangiamo pane con pomodoro, olio d'oliva e prosciutto.", '在塞維亞，我們早餐吃番茄麵包配橄欖油和火腿。'],
    ['Cuando hace calor, tomamos gazpacho o salmorejo.', 'Quando fa caldo, mangiamo gazpacho o salmorejo.', '天氣熱的時候，我們喝番茄冷湯或番茄濃冷湯。'],
    ['Las espinacas con garbanzos son muy típicas.', 'Gli spinaci con i ceci sono molto tipici.', '菠菜燉鷹嘴豆是很道地的菜。'],
    ['A mí me encanta el pescaíto frito con limón.', 'Io adoro il pescaíto frito con il limone.', '我超愛炸小魚配檸檬。'],
  ]],
  sv4: ['Mei', 'F', [
    ['El primer día voy a visitar la Catedral y el Real Alcázar.', 'Il primo giorno visito la Cattedrale e il Real Alcázar.', '第一天我要參觀大教堂和王宮。'],
    ['El segundo día voy a ir a la Plaza de España y al río.', 'Il secondo giorno vado in Plaza de España e al fiume.', '第二天我要去西班牙廣場和河邊。'],
    ['El tercer día voy a tomar tapas en Triana.', 'Il terzo giorno mangio le tapas a Triana.', '第三天我要在特里亞納區吃 tapas。'],
    ['Por la noche voy a ver un espectáculo de flamenco.', 'La sera vedo uno spettacolo di flamenco.', '晚上我要看一場佛朗明哥舞表演。'],
    ['A Miguel le voy a traer una botella de aceite de oliva.', "A Miguel porto una bottiglia di olio d'oliva.", '我要帶一瓶橄欖油給 Miguel。'],
  ]],
  pt1: [['Lucía', 'Giulia'], 'F', [
    ['En mayo voy a estar una semana en Portugal.', 'A maggio resto una settimana in Portogallo.', '五月我要在葡萄牙待一個星期。'],
    ['En Lisboa quiero ver la Torre de Belém y el Monasterio de los Jerónimos.', 'A Lisbona voglio vedere la Torre di Belém e il Monastero dos Jerónimos.', '在里斯本我想看貝倫塔和傑羅尼莫斯修道院。'],
    ['Voy a tomar temprano el tranvía veintiocho, porque siempre va lleno.', 'Prendo presto il tram ventotto, perché è sempre pieno.', '我會早點去搭 28 號電車，因為總是很擠。'],
    ['Por la noche quiero escuchar fado en Alfama.', 'La sera voglio ascoltare il fado ad Alfama.', '晚上我想在阿爾法瑪聽法朵。'],
    ['A Sintra se va en tren y se tarda unos cuarenta minutos.', 'A Sintra si va in treno e ci vogliono circa quaranta minuti.', '去辛特拉搭火車，大約四十分鐘。'],
  ]],
  pt2: ['João', 'M', [
    ['Soy de Oporto y me encanta la comida de mi ciudad.', 'Sono di Porto e adoro il cibo della mia città.', '我是波多人，很愛我們城市的美食。'],
    ['En Portugal se come mucho bacalao.', 'In Portogallo si mangia tanto baccalà.', '在葡萄牙吃很多鱈魚。'],
    ['De postre, tomo un pastel de nata con canela y un café.', 'Come dolce, prendo un pastel de nata con la cannella e un caffè.', '甜點我吃一個撒肉桂粉的葡式蛋塔，配一杯咖啡。'],
    ['La semana pasada comí una francesinha enorme y no pude cenar.', 'La settimana scorsa ho mangiato una francesinha enorme e non ho potuto cenare.', '上星期我吃了一個超大的 francesinha，晚餐就吃不下了。'],
    ['Al otro lado del río están las bodegas de vino de Oporto.', "Dall'altra parte del fiume ci sono le cantine del vino Porto.", '河對岸是波特酒的酒窖。'],
  ]],
};
export const tripMonologues = Object.fromEntries(
  ['es', 'it'].flatMap((lang, i) =>
    Object.entries(MONO).map(([id, [who, voice, rows]]) => [
      `${lang}-${id}`,
      { speaker: Array.isArray(who) ? who[i] : who, voice, lines: rows.map((r) => L(r[i], r[2])) },
    ]),
  ),
);

/** 主題字彙：[分類（西／義）, [[西文, 義文, 中文]…]] */
const VOCAB = {
  sv1: [[['談旅行經驗 Experiencias', 'Esperienze'], [
    ['¿Has estado alguna vez en…?', 'Sei mai stata in…?', '你去過……嗎？'],
    ['He ido muchas veces.', 'Ci sono andato molte volte.', '我去過很多次。'],
    ['hace diez años', 'dieci anni fa', '十年前'],
    ['todavía no', 'non… ancora', '還沒'],
    ['la Alhambra', "l'Alhambra", '阿爾罕布拉宮（在格拉納達 Granada）'],
    ['la última vez', "l'ultima volta", '上一次'],
  ]]],
  sv2: [[['景點 Los lugares', 'I luoghi'], [
    ['la Catedral y la Giralda', 'la Cattedrale e la Giralda', '大教堂與吉拉達塔'],
    ['el Real Alcázar', 'il Real Alcázar', '塞維亞王宮'],
    ['la Plaza de España', 'Plaza de España', '西班牙廣場'],
    ['el barrio de Santa Cruz', 'il quartiere di Santa Cruz', '聖十字區'],
    ['el río Guadalquivir', 'il fiume Guadalquivir', '瓜達幾維河'],
    ['el azulejo', "l'azulejo", '花磚'],
  ]], [['可以做什麼 Actividades', 'Attività'], [
    ['subir a la torre', 'salire sulla torre', '登上塔樓'],
    ['ver los jardines', 'vedere i giardini', '看花園'],
    ['ver los azulejos', 'vedere gli azulejos', '看花磚'],
    ['dar un paseo en barco', 'fare un giro in barca', '搭船遊覽'],
    ['con antelación', 'in anticipo', '提前'],
  ]]],
  sv3: [[['塞維亞美食 La comida', 'Il cibo'], [
    ['el pan con tomate', 'il pane con pomodoro', '番茄麵包（早餐，淋橄欖油，可加火腿）'],
    ['los churros con chocolate', 'i churros con la cioccolata calda', '吉拿棒配熱巧克力（傳統上早上吃）'],
    ['el gazpacho', 'il gazpacho', '番茄冷湯（番茄、小黃瓜、青椒、麵包打成）'],
    ['el salmorejo', 'il salmorejo', '番茄濃冷湯（較濃稠，放水煮蛋和火腿）'],
    ['el ajo blanco', "l'ajo blanco", '杏仁大蒜冷湯（白色，配葡萄，不含番茄）'],
    ['las espinacas con garbanzos', 'gli spinaci con i ceci', '菠菜燉鷹嘴豆（有些版本會加 chorizo）'],
    ['el pescaíto frito', 'il pescaíto frito', '炸小魚（配檸檬和啤酒）'],
    ['la carrillada de cerdo', 'la guancia di maiale', '燉豬頰肉（用雪莉酒燉，冬天常見）'],
    ['el jamón ibérico', 'il prosciutto iberico', '伊比利火腿（菜單上可找 bellota，橡實）'],
    ['el queso manchego', 'il formaggio manchego', '曼切戈起司（綿羊奶，產自 La Mancha）'],
  ]]],
  sv4: [[['Tapas 與行程 El plan', 'Il programma'], [
    ['tomar tapas', 'mangiare le tapas', '吃 tapas'],
    ['ver flamenco', 'vedere il flamenco', '看佛朗明哥舞'],
    ['el espectáculo', 'lo spettacolo', '表演'],
    ['al otro lado del río', "dall'altra parte del fiume", '在河對岸'],
    ['¡Te va a encantar!', 'Ti piacerà moltissimo!', '你一定會喜歡！'],
  ]]],
  pt1: [[['葡萄牙景點 En Portugal', 'In Portogallo'], [
    ['la excursión', 'la gita', '行程、小旅行'],
    ['la entrada', 'il biglietto', '門票'],
    ['la cola', 'la fila', '排隊'],
    ['el tranvía', 'il tram', '電車'],
    ['el barrio', 'il quartiere', '區、街區'],
    ['el mirador', 'il belvedere', '觀景臺'],
    ['la puesta de sol', 'il tramonto', '夕陽'],
    ['la hora fija', "l'orario fisso", '限定時段'],
  ]]],
  pt2: [[['葡萄牙美食 La comida', 'Il cibo'], [
    ['el bacalao', 'il baccalà', '鱈魚'],
    ['la canela', 'la cannella', '肉桂'],
    ['el queso fundido', 'il formaggio fuso', '融化的起司'],
    ['la aceituna', "l'oliva", '橄欖'],
    ['la cuenta', 'il conto', '帳單'],
    ['la bodega', 'la cantina', '酒窖'],
    ['el asiento', 'il posto', '座位'],
  ]]],
};
export const tripVocab = Object.fromEntries(
  ['es', 'it'].flatMap((lang, i) =>
    Object.entries(VOCAB).map(([id, groups]) => [
      `${lang}-${id}`,
      groups.map(([t, rows]) => [i ? `${t[0].split(' ')[0]} ${t[1]}` : t[0], rows.map((r) => [r[i], r[2]])]),
    ]),
  ),
);

const PORTUGUESE = (i) => ({
  title: '現場用得到的葡萄牙語（沒有音檔）',
  speak: false,
  headers: ['Português', '中文', i ? '義文' : '西文'],
  rows: [
    ['Olá! / Bom dia!', '你好！／早安！', ['¡Hola! / ¡Buenos días!', 'Ciao! / Buongiorno!'][i]],
    ['Obrigada（女生說）/ Obrigado（男生說）', '謝謝', ['Gracias', 'Grazie'][i]],
    ['Quanto custa?', '多少錢？', ['¿Cuánto cuesta?', 'Quanto costa?'][i]],
    ['Onde fica a estação?', '車站在哪裡？', ['¿Dónde está la estación?', "Dov'è la stazione?"][i]],
    ['A conta, por favor.', '請結帳。', ['La cuenta, por favor.', 'Il conto, per favore.'][i]],
  ],
});

/** 動詞表：問建議、給建議 */
export const tripVerbs = {
  es: [{
    id: 'es-v-tr',
    level: 'A2',
    source: '講義：塞維亞、葡萄牙旅遊對話',
    title: 'Pedir y dar consejos de viaje',
    titleZh: '旅遊：問建議、給建議',
    intro: '塞維亞和葡萄牙旅遊對話的重點句型。對話在「情境對話」。',
    tables: [
      { title: '問建議與給建議', stacked: true, headers: ['例句', '中文', '句型'], rows: [
        ['¿Qué lugares me recomiendas?', '你推薦我去哪些地方？', '¿Qué (me) recomiendas?＝請對方推薦'],
        ['Tienes que ver la Catedral.', '你一定要看大教堂。', 'tienes que＋原形＝強烈建議、必須'],
        ['¿Qué hay que ver en Oporto?', '在波多要看什麼？', 'hay que＋原形＝應該要（不指定人）'],
        ['Puedes pasear por Santa Cruz.', '你可以在聖十字區散步。', 'puedes＋原形＝提供選項'],
        ['Prueba la carrillada de cerdo.', '嚐嚐燉豬頰肉。', 'tú 命令式：compra、reserva、pide、prueba、pregunta、di'],
        ['Voy a visitar la Catedral.', '我要參觀大教堂。', 'ir a＋原形＝計畫'],
        ['Me gustaría ver azulejos.', '我想看花磚。', 'me gustaría＋原形＝禮貌表達願望'],
        ['¿Cómo se va a Sintra?', '去辛特拉要怎麼去？', 'se＋第三人稱＝不指定是誰'],
        ['Se tarda unos cuarenta minutos.', '大約要四十分鐘。', 'se tarda＝要花（多少時間）'],
      ] },
      { title: '兩種過去的分工', stacked: true, headers: ['例句', '中文', '時態'], rows: [
        ['¿Has estado alguna vez en Portugal?', '你去過葡萄牙嗎？', '現在完成式：談經驗，不說明確時間'],
        ['He ido muchas veces.', '我去過很多次。', '現在完成式：haber＋過去分詞'],
        ['Fui hace diez años, en febrero.', '我是十年前的二月去的。', '簡單過去式：hace＋時間＝……之前'],
        ['El año pasado fui a Sevilla.', '去年我去了塞維亞。', '簡單過去式：有明確的過去時間'],
        ['Estuve cuatro días con mi hermana.', '我和我姊姊待了四天。', '簡單過去式：說細節'],
      ] },
      PORTUGUESE(0),
    ],
  }],
  it: [{
    id: 'it-v-tr',
    level: 'A2',
    source: '講義：塞維亞、葡萄牙旅遊對話',
    title: 'Chiedere e dare consigli di viaggio',
    titleZh: '旅遊：問建議、給建議',
    intro: '塞維亞和葡萄牙旅遊對話的重點句型。對話在「情境對話」。',
    tables: [
      { title: '問建議與給建議', stacked: true, headers: ['例句', '中文', '句型'], rows: [
        ['Quali posti mi consigli?', '你推薦我去哪些地方？', 'Quali… mi consigli?＝請對方推薦'],
        ['Devi vedere la Cattedrale.', '你一定要看大教堂。', 'devi＋原形＝強烈建議、必須'],
        ['Che cosa bisogna vedere a Porto?', '在波多要看什麼？', 'bisogna＋原形＝應該要（不指定人）'],
        ['Puoi passeggiare a Santa Cruz.', '你可以在聖十字區散步。', 'puoi＋原形＝提供選項'],
        ['Assaggia la guancia di maiale.', '嚐嚐燉豬頰肉。', 'tu 命令式：compra、prenota、ordina、assaggia、chiedi、di\''],
        ['Il primo giorno visito la Cattedrale.', '第一天我要參觀大教堂。', '現在式＋時間＝計畫'],
        ['Mi piacerebbe vedere gli azulejos.', '我想看花磚。', 'mi piacerebbe＋原形＝禮貌表達願望'],
        ['Come si arriva a Sintra?', '去辛特拉要怎麼去？', 'si＋第三人稱＝不指定是誰'],
        ['Ci vogliono circa quaranta minuti.', '大約要四十分鐘。', 'ci vuole＋單數／ci vogliono＋複數'],
      ] },
      { title: '過去的事：都用近過去式', stacked: true, headers: ['例句', '中文', '重點'], rows: [
        ['Sei mai stata in Portogallo?', '你去過葡萄牙嗎？', '問女生用 stata，問男生用 stato'],
        ['Ci sono andato molte volte.', '我去過很多次。', 'ci＝那裡；男生說 andato，女生說 andata'],
        ['Ci sono andata dieci anni fa, a febbraio.', '我是十年前的二月去的。', '時間＋fa＝……之前；男生說 andato'],
        ["L'anno scorso sono andata a Siviglia.", '去年我去了塞維亞。', '有明確時間也用近過去式'],
        ['Sono rimasto quattro giorni con mia sorella.', '我和我姊姊待了四天。', 'rimanere → rimasto，用 essere'],
      ] },
      PORTUGUESE(1),
    ],
  }],
};

const fill = (lang) => (n, sentence, verb, answers, explain) => ({ id: `${lang}-trip-e${n}`, level: 'A2', type: 'conjugation', sentence, verb, answers, explain });
const pick = (lang) => (n, prompt, options, explain) => ({ id: `${lang}-trip-e${n}`, level: 'A2', type: 'choice', prompt, options, answer: 0, explain });
const order = (lang) => (n, words, zh, explain) => ({ id: `${lang}-trip-e${n}`, level: 'A2', type: 'reorder', words, zh, explain });
const [fe, pe, oe] = [fill('es'), pick('es'), order('es')];
const [fi, pi, oi] = [fill('it'), pick('it'), order('it')];
export const tripExercises = {
  es: [
    fe(1, '¿___ alguna vez en Sevilla?', 'estar，tú，現在完成式', ['Has estado'], '有 alguna vez，問經驗，用現在完成式。'),
    fe(2, 'Sí, ___ hace dos años.', 'ir，yo', ['fui'], '有 hace dos años，用簡單過去式。'),
    fe(3, 'Tienes que ___ el salmorejo.', 'probar', ['probar'], 'tener que＋原形動詞。'),
    fe(4, 'Mañana voy a ___ un paseo en barco.', 'dar', ['dar'], 'ir a＋原形動詞。'),
    fe(5, 'Si te gusta el pescado, ___ pescaíto frito.', 'pedir，tú 命令式', ['pide'], 'pedir 的 tú 命令式，e 變 i。'),
    fe(6, 'Me ___ ver flamenco en Triana.', 'gustar，我想要……', ['gustaría'], 'me gustaría＋原形＝禮貌表達願望。'),
    fe(7, 'El año pasado ___ a Sevilla.', 'ir，yo', ['fui'], '有 el año pasado，用簡單過去式。'),
    fe(8, 'Tienes ___ reservar el asiento.', '必須', ['que'], 'tener que＋原形＝必須。'),
    fe(9, 'En tren ___ tarda unos cuarenta minutos.', '要花（時間）', ['se'], 'se tarda＝要花（多少時間）。'),
    fe(10, '___ el bacalhau à Brás.', 'probar，tú 命令式', ['Prueba'], 'probar 的 tú 命令式，o 變 ue。'),
    pe(11, '想請對方推薦地方，可以說：', ['¿Qué lugares me recomiendas?', '¿Cuántos días estuviste?', '¿Qué te traigo?'], 'recomendar 的 tú 現在式是 recomiendas（e→ie）。'),
    oe(12, ['¿Qué', 'hay', 'que', 'ver', 'en', 'Oporto?'], '在波多要看什麼？', 'hay que＋原形＝應該要（不指定人）。'),
  ],
  it: [
    fi(1, '___ mai stata a Siviglia?', 'essere，tu', ['Sei'], 'essere 的近過去式用 essere：sei stata（問女生）。'),
    fi(2, 'Sì, ci sono ___ due anni fa.', 'andare，io，男生', ['andato'], '用 essere，過去分詞配合主詞：男生 andato、女生 andata。'),
    fi(3, 'Devi ___ il salmorejo.', 'assaggiare', ['assaggiare'], 'dovere＋原形動詞。'),
    fi(4, 'Domani voglio ___ un giro in barca.', 'fare', ['fare'], 'volere＋原形動詞；fare un giro in barca＝搭船遊覽。'),
    fi(5, 'Se ti piace il pesce, ___ il pescaíto frito.', 'ordinare，tu 命令式', ['ordina'], '-are 動詞的 tu 命令式結尾是 -a。'),
    fi(6, 'Mi ___ vedere il flamenco a Triana.', 'piacere，我想要……', ['piacerebbe'], 'mi piacerebbe＋原形＝禮貌表達願望。'),
    fi(7, "L'anno scorso sono ___ a Siviglia.", 'andare，io，女生', ['andata'], '女生說 sono andata。'),
    fi(8, '___ prenotare il posto.', 'dovere，tu', ['Devi'], 'devi＋原形＝你必須。'),
    fi(9, 'In treno ci ___ circa quaranta minuti.', '需要（時間）', ['vogliono'], '複數時間用 ci vogliono，單數用 ci vuole。'),
    fi(10, '___ il bacalhau à Brás.', 'assaggiare，tu 命令式', ['Assaggia'], '-are 動詞的 tu 命令式結尾是 -a。'),
    pi(11, '想請對方推薦地方，可以說：', ['Quali posti mi consigli?', 'Quanti giorni sei rimasto?', 'Che cosa ti porto?'], 'consigliare 的 tu 現在式是 consigli。'),
    oi(12, ['Che', 'cosa', 'bisogna', 'vedere', 'a', 'Porto?'], '在波多要看什麼？', 'bisogna＋原形＝應該要（不指定人）。'),
  ],
};
