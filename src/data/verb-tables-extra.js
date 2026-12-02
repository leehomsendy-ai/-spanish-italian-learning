/**
 * 動詞表補充
 *   it-v3：義大利文直陳式現在時（作業簿第 4 課 4.1～4.5 的動詞與解答＋常用不規則動詞）
 *   es-v5：西班牙文命令式（肯定、否定、代名詞位置；含講義「西文A1旅遊對話」的 usted 命令）
 *   es-v6：命令式・旅遊生活常用句（問路、餐廳、飯店、購物、交通、緊急、朋友、家裡與教室）
 * 表格設 speak: false 時不顯示朗讀按鈕（例如只有字尾的表）。
 */

const IT_P = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];

export const italianPresentVerbs = [
  {
    id: 'it-v3',
    level: 'A1',
    source: '學會A1-A2作業簿 第4課',
    title: "L'indicativo presente",
    titleZh: '直陳式現在時',
    intro:
      '義大利文動詞依原形字尾分成 -are、-ere、-ire 三組。去掉字尾，加上各人稱的現在時字尾即可。-ire 動詞有一部分要在 io、tu、lui/lei、loro 加 -isc-（例如 capire → capisco）。最常用的動詞多半不規則，要直接背。',
    tables: [
      {
        title: '規則字尾',
        speak: false,
        headers: ['動詞類型', ...IT_P],
        rows: [
          ['-are（parlare）', '-o', '-i', '-a', '-iamo', '-ate', '-ano'],
          ['-ere（prendere）', '-o', '-i', '-e', '-iamo', '-ete', '-ono'],
          ['-ire（dormire）', '-o', '-i', '-e', '-iamo', '-ite', '-ono'],
          ['-ire＋isc（capire）', '-isco', '-isci', '-isce', '-iamo', '-ite', '-iscono'],
        ],
        note: 'noi 三組都是 -iamo；-ere 和 -ire 只差在 voi（-ete／-ite）。',
      },
      {
        title: '作業簿 4.1：-are 動詞',
        headers: ['原型', '中文', ...IT_P],
        rows: [
          ['parlare', '說', 'parlo', 'parli', 'parla', 'parliamo', 'parlate', 'parlano'],
          ['pranzare', '吃午餐', 'pranzo', 'pranzi', 'pranza', 'pranziamo', 'pranzate', 'pranzano'],
          ['cenare', '吃晚餐', 'ceno', 'ceni', 'cena', 'ceniamo', 'cenate', 'cenano'],
          ['studiare', '念書', 'studio', 'studi', 'studia', 'studiamo', 'studiate', 'studiano'],
          ['suonare', '彈奏', 'suono', 'suoni', 'suona', 'suoniamo', 'suonate', 'suonano'],
          ['abitare', '住', 'abito', 'abiti', 'abita', 'abitiamo', 'abitate', 'abitano'],
          ['lavorare', '工作', 'lavoro', 'lavori', 'lavora', 'lavoriamo', 'lavorate', 'lavorano'],
          ['giocare', '玩、比賽', 'gioco', 'giochi', 'gioca', 'giochiamo', 'giocate', 'giocano'],
        ],
        note: 'studiare 的 tu 只有一個 i：studi。-care／-gare 動詞在 tu、noi 前加 h，保留硬音：giochi、giochiamo（pagare → paghi）。',
      },
      {
        title: '作業簿 4.2：-ere 動詞',
        headers: ['原型', '中文', ...IT_P],
        rows: [
          ['prendere', '拿、喝、搭', 'prendo', 'prendi', 'prende', 'prendiamo', 'prendete', 'prendono'],
          ['scrivere', '寫', 'scrivo', 'scrivi', 'scrive', 'scriviamo', 'scrivete', 'scrivono'],
          ['leggere', '閱讀', 'leggo', 'leggi', 'legge', 'leggiamo', 'leggete', 'leggono'],
          ['piangere', '哭', 'piango', 'piangi', 'piange', 'piangiamo', 'piangete', 'piangono'],
        ],
        note: 'leggere、piangere 拼寫不變，但發音會變：leggo、piango 是硬音 /g/，leggi、piangi 是軟音 /dʒ/。',
      },
      {
        title: '作業簿 4.3：-ire 動詞',
        headers: ['原型', '中文', ...IT_P],
        rows: [
          ['dormire', '睡覺', 'dormo', 'dormi', 'dorme', 'dormiamo', 'dormite', 'dormono'],
          ['aprire', '打開', 'apro', 'apri', 'apre', 'apriamo', 'aprite', 'aprono'],
          ['partire', '出發', 'parto', 'parti', 'parte', 'partiamo', 'partite', 'partono'],
          ['offrire', '請客', 'offro', 'offri', 'offre', 'offriamo', 'offrite', 'offrono'],
          ['capire', '懂（加 -isc-）', 'capisco', 'capisci', 'capisce', 'capiamo', 'capite', 'capiscono'],
          ['preferire', '比較喜歡（加 -isc-）', 'preferisco', 'preferisci', 'preferisce', 'preferiamo', 'preferite', 'preferiscono'],
        ],
      },
      {
        title: '常用不規則動詞',
        headers: ['原型', '中文', ...IT_P],
        rows: [
          ['essere', '是', 'sono', 'sei', 'è', 'siamo', 'siete', 'sono'],
          ['avere', '有', 'ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'],
          ['andare', '去（作業簿 4.5）', 'vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'],
          ['fare', '做', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'],
          ['stare', '待、處於', 'sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'],
          ['venire', '來', 'vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'],
          ['uscire', '出去', 'esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'],
          ['bere', '喝', 'bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'],
          ['dire', '說', 'dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'],
          ['volere', '想要', 'voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'],
          ['potere', '能夠', 'posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'],
          ['dovere', '必須', 'devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'],
        ],
        note: 'h 不發音：ho、hai、ha、hanno。è（是）有重音，e（和）沒有。sono 同時是 io 和 loro 的形式。',
      },
      {
        title: '作業簿 4.4：義大利人的吃飯習慣（解答）',
        headers: ['例句', '中文'],
        rows: [
          ['Gli italiani del nord cenano verso le sette, invece quelli del sud cenano dopo le otto.', '北義人 7 點左右吃晚餐，南義人 8 點以後吃。'],
          ['Gli italiani fanno colazione con cornetto e cappuccino.', '義大利人早餐吃可頌配卡布奇諾。'],
          ['Gli italiani dopo pranzo non bevono il cappuccino.', '義大利人午餐後不喝卡布奇諾。'],
          ['In Italia i bambini fanno merenda verso le quattro di pomeriggio con pane e Nutella.', '在義大利，孩子們下午 4 點左右吃點心：麵包配榛果巧克力醬。'],
          ['Gli italiani a pranzo non mangiano la pizza.', '義大利人午餐不吃披薩。'],
          ['Gli italiani la domenica pranzano a casa con la famiglia fino alle due di pomeriggio.', '義大利人星期天和家人在家吃午餐，一直到下午 2 點。'],
        ],
      },
    ],
  },
];

const ES_P = ['tú', 'usted', 'vosotros', 'ustedes'];

export const spanishImperativeVerbs = [
  {
    id: 'es-v5',
    level: 'A2',
    source: '講義：西文A1旅遊對話（usted 命令）',
    title: 'El imperativo',
    titleZh: '命令式（祈使句）',
    intro:
      '命令式用來下指令、提出請求或建議，例如問路、點餐時很常用。tú 的肯定命令＝現在式 él 的形式（habla）；usted／ustedes 的命令來自 yo 現在式：去掉 -o，-ar 動詞換成 -e，-er／-ir 動詞換成 -a（hablo → hable，como → coma）。vosotros 把原形的 -r 換成 -d（hablad）。',
    tables: [
      {
        title: '規則動詞：肯定命令',
        headers: ['原型', '中文', ...ES_P],
        rows: [
          ['hablar', '說', 'habla', 'hable', 'hablad', 'hablen'],
          ['comer', '吃', 'come', 'coma', 'comed', 'coman'],
          ['escribir', '寫', 'escribe', 'escriba', 'escribid', 'escriban'],
          ['girar', '轉彎', 'gira', 'gire', 'girad', 'giren'],
          ['perdonar', '原諒', 'perdona', 'perdone', 'perdonad', 'perdonen'],
        ],
        note: 'usted 用 -ar 換 -e、-er／-ir 換 -a，正好和現在式「對調」：usted habla（您說）→ ¡Hable!（請說！）',
      },
      {
        title: '規則動詞：否定命令（no＋…）',
        headers: ['原型', '中文', ...ES_P],
        rows: [
          ['hablar', '別說', 'no hables', 'no hable', 'no habléis', 'no hablen'],
          ['comer', '別吃', 'no comas', 'no coma', 'no comáis', 'no coman'],
          ['escribir', '別寫', 'no escribas', 'no escriba', 'no escribáis', 'no escriban'],
        ],
        note: '否定命令全部用虛擬式：-ar 動詞換成 -es、-éis、-en，-er／-ir 動詞換成 -as、-áis、-an。',
      },
      {
        title: 'yo 不規則 → usted 命令（講義對話裡的用法）',
        headers: ['原型', 'yo 現在式・中文', ...ES_P],
        rows: [
          ['seguir', 'sigo・繼續走', 'sigue', 'siga', 'seguid', 'sigan'],
          ['traer', 'traigo・帶來', 'trae', 'traiga', 'traed', 'traigan'],
          ['poner', 'pongo・放、給（點餐）', 'pon', 'ponga', 'poned', 'pongan'],
          ['tener', 'tengo・有、拿著', 'ten', 'tenga', 'tened', 'tengan'],
          ['hacer', 'hago・做', 'haz', 'haga', 'haced', 'hagan'],
          ['decir', 'digo・說', 'di', 'diga', 'decid', 'digan'],
          ['venir', 'vengo・來', 'ven', 'venga', 'venid', 'vengan'],
          ['salir', 'salgo・出去', 'sal', 'salga', 'salid', 'salgan'],
          ['ir', 'voy・去', 've', 'vaya', 'id', 'vayan'],
          ['ser', 'soy・是', 'sé', 'sea', 'sed', 'sean'],
        ],
        note: 'usted 命令照「yo 去 -o」的規則：sigo → siga、traigo → traiga、pongo → ponga。tú 的不規則要直接背：di, haz, ve, pon, sal, sé, ten, ven。ir 和 ser 的 usted 形式也不規則：vaya、sea。',
      },
      {
        title: '變音與拼寫變化',
        headers: ['原型', '說明', ...ES_P],
        rows: [
          ['cerrar', 'e→ie', 'cierra', 'cierre', 'cerrad', 'cierren'],
          ['volver', 'o→ue', 'vuelve', 'vuelva', 'volved', 'vuelvan'],
          ['pedir', 'e→i', 'pide', 'pida', 'pedid', 'pidan'],
          ['buscar', 'c→qu', 'busca', 'busque', 'buscad', 'busquen'],
          ['pagar', 'g→gu', 'paga', 'pague', 'pagad', 'paguen'],
          ['empezar', 'e→ie、z→c', 'empieza', 'empiece', 'empezad', 'empiecen'],
        ],
        note: 'vosotros 用原形，不變音：cerrad、volved。',
      },
      {
        title: '代名詞的位置',
        headers: ['用法', '說明', '例句'],
        rows: [
          ['肯定命令', '代名詞黏在動詞後面，常要補重音符號', 'Dígame. Tráigame la cuenta, por favor.'],
          ['肯定命令（點餐）', '講義對話：pónganos = ponga＋nos', 'Pónganos dos cafés con leche.'],
          ['否定命令', '代名詞放在動詞前面', 'No me diga. No se preocupe.'],
          ['反身動詞', 'usted 請坐／tú 請坐', 'Siéntese, por favor. Siéntate aquí.'],
          ['反身動詞（vosotros）', '去掉 -d 再加 os', 'Sentaos. Levantaos.'],
        ],
      },
    ],
  },

  {
    id: 'es-v6',
    level: 'A1',
    source: '命令式・旅遊生活',
    title: 'Frases con imperativo',
    titleZh: '命令式・旅遊生活常用句',
    intro:
      '旅行和日常生活中最常聽到、最常用的命令句。對陌生人、店員、司機、醫生用 usted（禮貌）；對朋友、家人、小孩用 tú；對一群人用 ustedes（西班牙對朋友群用 vosotros）。加上 por favor 會更有禮貌。變化規則請看「命令式（祈使句）」動詞表。',
    tables: [
      {
        title: '問路 Preguntar el camino',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['Perdone, ¿cómo voy a la estación?', '不好意思，車站怎麼走？', 'usted・perdonar（講義）'],
          ['Siga todo recto hasta el semáforo.', '一直走到紅綠燈。', 'usted・seguir'],
          ['Gire a la izquierda en la primera calle.', '在第一條街左轉。', 'usted・girar'],
          ['Cruce la plaza y tome la segunda calle a la derecha.', '穿過廣場，走右邊第二條街。', 'usted・cruzar（z→c）、tomar'],
          ['Coja el metro, línea uno, hasta Sol.', '搭地鐵一號線到 Sol 站。', 'usted・coger（g→j）'],
          ['Mire, está allí, al lado del banco.', '您看，就在那邊，銀行旁邊。', 'usted・mirar'],
          ['Repítalo más despacio, por favor.', '請再說一次，慢一點。', 'usted・repetir（e→i）＋lo'],
        ],
      },
      {
        title: '餐廳 En el restaurante',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['Tráiganos la carta, por favor.', '請給我們菜單。', 'usted・traer＋nos'],
          ['Póngame un café con leche.', '給我一杯拿鐵。', 'usted・poner＋me'],
          ['Pónganos dos cafés con leche y un té con limón.', '請給我們兩杯拿鐵和一杯檸檬茶。', 'usted・poner＋nos（講義）'],
          ['Traiga unos churros, por favor.', '請來一些吉拿棒。', 'usted・traer（講義）'],
          ['Recomiéndenos algo típico de aquí.', '推薦我們一些這裡的道地菜。', 'usted・recomendar（e→ie）＋nos'],
          ['No le ponga cebolla, por favor.', '請不要加洋蔥。', 'usted・poner（否定）'],
          ['Tráigame la cuenta, por favor.', '請給我帳單。', 'usted・traer＋me'],
          ['Cóbrese, por favor.', '請收錢（我要結帳）。', 'usted・cobrarse'],
        ],
      },
      {
        title: '飯店 En el hotel',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['Espere un momento, por favor.', '請稍等一下。', 'usted・esperar'],
          ['Rellene este formulario, por favor.', '請填這張表格。', 'usted・rellenar'],
          ['Firme aquí.', '請在這裡簽名。', 'usted・firmar'],
          ['Despiérteme a las siete, por favor.', '請七點叫我起床。', 'usted・despertar（e→ie）＋me'],
          ['Súbanos las maletas a la habitación.', '請把我們的行李送到房間。', 'usted・subir＋nos'],
          ['Llame a recepción si necesita algo.', '有需要請打給櫃台。', 'usted・llamar'],
          ['No deje objetos de valor en la habitación.', '請勿把貴重物品留在房間。', 'usted・dejar（否定）'],
        ],
      },
      {
        title: '購物 De compras',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['Enséñeme esa chaqueta, por favor.', '請給我看那件外套。', 'usted・enseñar＋me'],
          ['Déjeme ver.', '讓我看看。', 'usted・dejar＋me'],
          ['Pruébese la talla M.', '您試試 M 號。', 'usted・probarse（o→ue）'],
          ['Envuélvamelo para regalo, por favor.', '請幫我包成禮物。', 'usted・envolver（o→ue）＋me＋lo'],
          ['Pague en caja, por favor.', '請到收銀台付款。', 'usted・pagar（g→gu）'],
          ['Guarde el tique.', '請保留收據。', 'usted・guardar'],
        ],
      },
      {
        title: '交通 Transporte',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['Lléveme al aeropuerto, por favor.', '請載我到機場。', 'usted・llevar＋me'],
          ['Pare aquí, por favor.', '請在這裡停車。', 'usted・parar'],
          ['Abra el maletero, por favor.', '請打開後車廂。', 'usted・abrir'],
          ['Baje en la próxima parada.', '在下一站下車。', 'usted・bajar'],
          ['Valide el billete antes de subir.', '上車前請先打票。', 'usted・validar'],
          ['No se olvide del equipaje.', '別忘了您的行李。', 'usted・olvidarse（否定）'],
        ],
      },
      {
        title: '緊急與健康 Emergencias y salud',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['¡Ayúdeme, por favor!', '請幫幫我！', 'usted・ayudar＋me'],
          ['Llame a una ambulancia.', '請叫救護車。', 'usted・llamar'],
          ['¡Llamen a la policía!', '快報警！（對在場的人）', 'ustedes・llamar'],
          ['Tome esta pastilla cada ocho horas.', '這種藥每八小時吃一顆。', 'usted・tomar'],
          ['Abra la boca y diga «a».', '張開嘴巴說「啊」。', 'usted・abrir、decir'],
          ['No se preocupe, no es grave.', '別擔心，不嚴重。', 'usted・preocuparse（否定）'],
          ['Tenga cuidado.', '請小心。', 'usted・tener'],
        ],
      },
      {
        title: '朋友之間 Entre amigos（tú）',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['¡Ven aquí!', '過來！', 'tú・venir'],
          ['Mira esto.', '你看這個。', 'tú・mirar'],
          ['Espérame en la puerta.', '在門口等我。', 'tú・esperar＋me'],
          ['Dime la verdad.', '跟我說實話。', 'tú・decir＋me'],
          ['Pásame la sal, por favor.', '把鹽遞給我。', 'tú・pasar＋me'],
          ['Siéntate, por favor.', '請坐。', 'tú・sentarse'],
          ['No te preocupes.', '別擔心。', 'tú・preocuparse（否定）'],
          ['¡Diviértete!', '玩得開心！', 'tú・divertirse'],
          ['¡Pasadlo bien!', '你們玩得開心！（講義）', 'vosotros・pasarlo bien'],
        ],
      },
      {
        title: '家裡與教室 En casa y en clase',
        headers: ['例句', '中文', '人稱・原形'],
        rows: [
          ['Levántate, ¡ya son las ocho!', '起床，已經八點了！', 'tú・levantarse'],
          ['Lávate las manos antes de comer.', '吃飯前洗手。', 'tú・lavarse'],
          ['Cierra la ventana, por favor.', '把窗戶關上。', 'tú・cerrar（e→ie）'],
          ['Apaga la luz.', '把燈關掉。', 'tú・apagar'],
          ['Haz los deberes.', '去寫作業。', 'tú・hacer'],
          ['No hagas ruido.', '別吵。', 'tú・hacer（否定）'],
          ['Abrid los libros en la página diez.', '打開書翻到第十頁。（老師對全班）', 'vosotros・abrir'],
          ['Escuchad y repetid.', '聽，然後跟著念。', 'vosotros・escuchar、repetir'],
        ],
      },
    ],
  },
];

export const imperativeExercises = [
  { id: 'es-im1', level: 'A2', type: 'conjugation', sentence: '¡___ la verdad!', verb: 'decir，tú 命令', answers: ['di'], explain: 'decir 的 tú 命令不規則：di。其他要背的：haz, ve, pon, sal, sé, ten, ven。' },
  { id: 'es-im2', level: 'A2', type: 'conjugation', sentence: '___ los deberes ahora, por favor.', verb: 'hacer，tú 命令', answers: ['haz'], explain: 'hacer → haz（tú 肯定命令）。usted 是 haga。' },
  { id: 'es-im3', level: 'A2', type: 'conjugation', sentence: 'No ___ en clase, por favor.', verb: 'hablar，tú 否定命令', answers: ['hables'], explain: '否定命令用虛擬式：-ar 動詞 tú → -es：no hables。' },
  { id: 'es-im4', level: 'A2', type: 'conjugation', sentence: '___ un momento, por favor.', verb: 'esperar，usted 命令', answers: ['espere'], explain: 'usted 命令：espero → 去 -o → -ar 動詞換 -e：espere。' },
  { id: 'es-im5', level: 'A2', type: 'conjugation', sentence: 'Señores, ___ por aquí, por favor.', verb: 'venir，ustedes 命令', answers: ['vengan'], explain: 'vengo → venga（usted）→ vengan（ustedes）。' },
  { id: 'es-im6', level: 'A2', type: 'choice', prompt: '請（您）坐！', options: ['Siéntese.', 'Se siente.', 'Siéntase.'], answer: 0, explain: '肯定命令的代名詞黏在動詞後面：siente＋se，再補重音保留原本的重音位置：siéntese。Se siente 是現在式「他坐著／他覺得」。' },
  { id: 'es-im7', level: 'A2', type: 'choice', prompt: '「請您別擔心。」', options: ['No se preocupe.', 'No preocúpese.', 'Preocúpese no.'], answer: 0, explain: '否定命令的代名詞放在動詞前面：no se preocupe。' },
  { id: 'es-im9', level: 'A1', type: 'choice', prompt: '對計程車司機說「請在這裡停車」：', options: ['Pare aquí, por favor.', 'Para aquí, por favor.', 'Parad aquí, por favor.'], answer: 0, explain: '對陌生人（司機）用 usted：parar → paro → pare。Para 是 tú，Parad 是 vosotros。' },
  { id: 'es-im10', level: 'A1', type: 'conjugation', sentence: '___ la cuenta, por favor.（請給我帳單）', verb: 'traer＋me，usted 命令', answers: ['tráigame'], explain: 'traigo → traiga，再把 me 黏在後面，補重音：tráigame。' },
  { id: 'es-im11', level: 'A1', type: 'conjugation', sentence: 'No le ___ cebolla, por favor.', verb: 'poner，usted 否定命令', answers: ['ponga'], explain: '否定命令代名詞放前面：no le ponga。pongo → ponga。' },
  { id: 'es-im12', level: 'A1', type: 'conjugation', sentence: '___ la ventana, por favor, que hace frío.', verb: 'cerrar，tú 命令', answers: ['cierra'], explain: 'tú 肯定命令＝現在式 él 的形式：cierra（e→ie 變音）。' },
  { id: 'es-im13', level: 'A1', type: 'choice', prompt: '朋友要出門玩，你說「玩得開心！」：', options: ['¡Diviértete!', '¡Diviértase!', '¡Te diviertes!'], answer: 0, explain: '對朋友用 tú：divierte＋te → ¡Diviértete!。¡Diviértase! 是對 usted。' },
  { id: 'es-im14', level: 'A1', type: 'reorder', words: ['Siga', 'todo', 'recto', 'hasta', 'el', 'semáforo.'], zh: '一直走到紅綠燈。', explain: 'seguir → sigo → siga（usted）；todo recto = 一直往前。' },
  { id: 'es-im15', level: 'A1', type: 'reorder', words: ['Lléveme', 'al', 'aeropuerto,', 'por', 'favor.'], zh: '請載我到機場。', explain: 'llevar → lleve＋me → lléveme；a＋el = al。' },
  { id: 'es-im8', level: 'A2', type: 'choice', prompt: 'ir（去）的 tú 命令是：', options: ['ve', 'va', 'ves', 'vaya'], answer: 0, explain: 'ir → ve（tú）、vaya（usted）、id（vosotros）、vayan（ustedes）。' },
];

export const italianPresentExercises = [
  { id: 'it-pr1', level: 'A1', type: 'conjugation', sentence: 'Gli italiani ___ colazione con cornetto e cappuccino.', verb: 'fare', answers: ['fanno'], explain: 'fare 不規則：faccio, fai, fa, facciamo, fate, fanno。（作業簿 4.4）' },
  { id: 'it-pr2', level: 'A1', type: 'conjugation', sentence: 'Gli italiani dopo pranzo non ___ il cappuccino.', verb: 'bere', answers: ['bevono'], explain: 'bere 不規則（字根 bev-）：bevo, bevi, beve, beviamo, bevete, bevono。（作業簿 4.4）' },
  { id: 'it-pr3', level: 'A1', type: 'conjugation', sentence: 'Gli italiani a pranzo non ___ la pizza.', verb: 'mangiare', answers: ['mangiano'], explain: '-are 動詞 loro：-ano → mangiano。（作業簿 4.4）' },
  { id: 'it-pr4', level: 'A1', type: 'conjugation', sentence: 'Paolo, dove ___?', verb: 'andare', answers: ['vai'], explain: 'andare 不規則：vado, vai, va, andiamo, andate, vanno。（作業簿 4.5）' },
  { id: 'it-pr5', level: 'A1', type: 'conjugation', sentence: "Dove ___ in vacanza quest'anno? — Andiamo in Sicilia.", verb: 'andare，voi', answers: ['andate'], explain: 'voi：andate（規則）；只有 io, tu, lui, loro 不規則。（作業簿 4.5）' },
  { id: 'it-pr6', level: 'A1', type: 'conjugation', sentence: 'Io ___ otto ore ogni notte.', verb: 'dormire', answers: ['dormo'], explain: '-ire 動詞 io：-o → dormo。（作業簿 4.3）' },
  { id: 'it-pr7', level: 'A1', type: 'conjugation', sentence: 'Scusa, non ___. Puoi ripetere?', verb: 'capire，io', answers: ['capisco'], explain: 'capire 要加 -isc-：capisco, capisci, capisce, capiamo, capite, capiscono。' },
  { id: 'it-pr8', level: 'A1', type: 'conjugation', sentence: 'Tu ___ il calcio con gli amici?', verb: 'giocare', answers: ['giochi'], explain: '-care 動詞在 i 前加 h：giochi、giochiamo，保留 /k/ 音。' },
];
