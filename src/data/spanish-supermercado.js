/**
 * 西班牙文：超市購物的數量與量詞——義文單元 italian-supermercato.js（課本 Unità 7）的西文對應版。
 * 對話、短文依義文內容改寫成自然的西文；西班牙超市用 usted 對客人說話，重量用 gramos／cuarto de kilo（沒有 etto）。
 * 數字寫成文字，方便朗讀；中文翻譯用數字對照。
 */

const SOURCE = '義文超市單元的西文對應版';
const line = (speaker) => (text, zh) => ({ speaker, text, zh });
const qa = (q, a, zh) => ({ q, a, zh });
const D = line('Dependienta');
const F = line('Fátima');
const C = line('Dependiente');
const L = line('Lucas');
const K = line('Cajera');

export const supermercadoDialogues = [
  {
    id: 'es-sm1',
    level: 'A1',
    source: SOURCE,
    title: 'En el supermercado',
    titleZh: '在超市：食品櫃臺和收銀台',
    scene: '超市購物',
    note: '和義文「Al supermercato」對照。重點：¿A quién le toca?（輪到誰？）、doscientos cincuenta gramos（250 克；義文說 due etti e mezzo）、seis euros el kilo（每公斤 6 歐；義文說 al chilo）。',
    lines: [
      D('¿A quién le toca? ¿Quién tiene el número treinta y cuatro?', '輪到誰了？誰是 34 號？'),
      F('Me toca a mí. Póngame doscientos cincuenta gramos de pan y un pollo asado. ¿Cuánto cuesta el pollo?', '輪到我了。請給我 250 克麵包和一隻烤雞。雞多少錢？'),
      D('El pollo asado cuesta seis euros el kilo.', '烤雞每公斤 6 歐元。'),
      F('Entonces, un pollo entero, por favor.', '那麼請給我一整隻雞。'),
      D('¿Algo más?', '還需要別的嗎？'),
      F('No, gracias, nada más.', '不用了，謝謝，這樣就夠了。'),
      D('¿Tiene la tarjeta de cliente?', '（在收銀台）您有會員卡嗎？'),
      F('No, no la tengo. ¿Cuánto es?', '沒有，我沒有。總共多少錢？'),
      D('Son seis euros con cincuenta.', '總共 6 歐元 50 分。'),
      F('Aquí tiene diez euros.', '這裡是 10 歐元。'),
      D('Aquí tiene el cambio y el tique. ¡Hasta luego!', '這是找零和收據。再見！'),
    ],
    questions: [
      qa('¿Qué número tiene Fátima?', 'Tiene el número treinta y cuatro.', '她是 34 號。'),
      qa('¿Cuánto pan compra?', 'Compra doscientos cincuenta gramos de pan.', '她買 250 克麵包。'),
      qa('¿Cuánto cuesta el pollo asado?', 'Cuesta seis euros el kilo.', '每公斤 6 歐元。'),
      qa('¿Fátima tiene la tarjeta de cliente?', 'No, no la tiene.', '她沒有會員卡。'),
      qa('¿Cuánto es el cambio?', 'El cambio es de tres euros con cincuenta.', '找零 3 歐 50 分（10 − 6,50）。'),
    ],
  },
  {
    id: 'es-sm2',
    level: 'A1',
    source: SOURCE,
    title: 'En la charcutería',
    titleZh: '在熟食櫃臺買火腿和起司',
    scene: '超市購物',
    note: '計算：200 克火腿 × 24 €/kg ＝ 4,80 €；半公斤莫札瑞拉 ＝ 5 €；合計 9,80 €，付 20 € 找 10,20 €。Póngame…＝請給我……（在櫃臺點東西）。',
    lines: [
      C('¿A quién le toca? ¿Quién tiene el número cincuenta y ocho?', '輪到誰了？誰是 58 號？'),
      L('Me toca a mí. Póngame doscientos gramos de jamón, por favor.', '輪到我了。請給我 200 克火腿。'),
      C('Aquí tiene. El jamón cuesta veinticuatro euros el kilo. ¿Algo más?', '好了。火腿每公斤 24 歐元。還需要別的嗎？'),
      L('Sí, medio kilo de mozzarella.', '要，半公斤莫札瑞拉起司。'),
      C('¿Quiere algo más?', '還要別的嗎？'),
      L('No, gracias, eso es todo.', '不用了，謝謝，就這些。'),
      K('¿Tiene la tarjeta de cliente?', '（在收銀台）您有會員卡嗎？'),
      L('Sí, aquí está. ¿Cuánto es?', '有，在這裡。多少錢？'),
      K('Son nueve euros con ochenta.', '9 歐元 80 分。'),
      L('Aquí tiene veinte euros.', '這裡是 20 歐元。'),
      K('Su cambio, diez euros con veinte, y el tique. ¡Hasta luego!', '找您 10 歐 20 分，還有收據。再見！'),
    ],
    questions: [
      qa('¿Cuánto jamón compra Lucas?', 'Compra doscientos gramos de jamón.', '他買 200 克火腿。'),
      qa('¿Cuánto cuesta el kilo de jamón?', 'Cuesta veinticuatro euros.', '每公斤 24 歐元。'),
      qa('¿Lucas tiene la tarjeta de cliente?', 'Sí, la tiene.', '他有會員卡。'),
      qa('¿Cuánto es el cambio?', 'El cambio es de diez euros con veinte.', '找零 10 歐 20 分。'),
    ],
  },
];

export const supermercadoMonologue = {
  'es-sm1': {
    speaker: 'Fátima',
    voice: 'F',
    lines: [
      { text: 'Hoy voy al supermercado a hacer la compra.', zh: '今天我去超市買東西。' },
      { text: 'En el mostrador cojo un número: tengo el treinta y cuatro.', zh: '在食品櫃臺我抽了號碼牌：我是 34 號。' },
      { text: 'Cuando me toca, compro doscientos cincuenta gramos de pan y un pollo asado entero.', zh: '輪到我的時候，我買了 250 克麵包和一整隻烤雞。' },
      { text: 'El pollo asado cuesta seis euros el kilo.', zh: '烤雞每公斤 6 歐元。' },
      { text: 'En la caja me piden la tarjeta de cliente, pero no la tengo.', zh: '在收銀台，店員問我有沒有會員卡，但我沒有。' },
      { text: 'Pago seis euros con cincuenta con un billete de diez y recojo el cambio y el tique.', zh: '我用 10 歐元鈔票付 6 歐 50 分，拿了找零和收據。' },
    ],
  },
};

export const supermercadoVocab = {
  'es-sm1': [
    ['超市常用句 Frases útiles', [
      ['¿A quién le toca? – Me toca a mí.', '輪到誰？－輪到我了。'],
      ['Póngame doscientos gramos de jamón, por favor.', '請給我 200 克火腿。（對店員用 usted）'],
      ['¿Cuánto cuesta? / ¿Cuánto es?', '多少錢？（問單價）／總共多少錢？'],
      ['¿Algo más?', '還需要別的嗎？'],
      ['No, gracias, nada más.', '不用了，謝謝，這樣就夠了。'],
      ['¿Tiene la tarjeta de cliente? – No, no la tengo.', '您有會員卡嗎？－沒有。'],
      ['Aquí tiene el cambio y el tique.', '這是找零和收據。'],
    ]],
    ['在超市 En el supermercado', [
      ['el mostrador', '櫃臺'],
      ['la charcutería', '熟食櫃臺'],
      ['el pollo asado / el pollo entero', '烤雞／整隻雞'],
      ['la caja', '收銀台'],
      ['la tarjeta de cliente', '會員卡'],
      ['el cambio', '找零（也說 la vuelta）'],
      ['el tique', '收據（也寫 el ticket）'],
      ['hacer la compra', '買菜、採買日用品（ir de compras＝逛街購物）'],
    ]],
  ],
};

export const supermercadoReading = {
  id: 'es-sm-r1',
  level: 'A1',
  theme: '超市購物',
  source: SOURCE,
  title: 'La compra de Marcos',
  titleZh: 'Marcos 的採買',
  text:
    'El sábado por la mañana Marcos va al supermercado con la {{lista de la compra}}. Esta noche hace una {{fiesta}} en casa con sus amigos. ' +
    'Primero va al {{mostrador}}. Coge el número cincuenta y dos y {{espera}}. Cuando le toca, compra {{trescientos gramos}} de jamón cocido y {{medio kilo}} de queso. ' +
    'Luego coge {{un paquete}} de pasta, {{dos botes}} de tomate y {{una botella}} de aceite. ' +
    'En la {{sección}} de frutas y verduras compra {{un kilo y medio}} de manzanas, dos kilos de patatas y una {{sandía}}. ' +
    'Después coge {{dos litros}} de leche, {{una caja}} de galletas y {{seis latas}} de cerveza para la fiesta. No compra vino porque {{ya}} tiene en casa. ' +
    'En la caja, la cajera pregunta: «¿Tiene la {{tarjeta de cliente}}?». Marcos dice que sí. El {{total}} es de treinta y ocho euros con cuarenta. Marcos paga con cincuenta euros y recoge el {{cambio}} y el tique.',
  vocab: {
    'lista de la compra': { lemma: 'la lista de la compra', pos: '名詞（陰性）', zh: '購物清單（義文 la lista della spesa）' },
    fiesta: { lemma: 'la fiesta', pos: '名詞（陰性）', zh: '派對' },
    mostrador: { lemma: 'el mostrador', pos: '名詞（陽性）', zh: '櫃臺（秤重買火腿、起司的地方）' },
    espera: { lemma: 'esperar', pos: '動詞', zh: '等待' },
    'trescientos gramos': { lemma: 'un gramo → trescientos gramos', pos: '重量單位', zh: '300 克（義文 tre etti）' },
    'medio kilo': { lemma: 'medio kilo', pos: '重量單位', zh: '半公斤＝500 克（前面不加 un）' },
    'un paquete': { lemma: 'un paquete de…', pos: '包裝量詞', zh: '一包' },
    'dos botes': { lemma: 'un bote de…', pos: '包裝量詞', zh: '一罐（罐頭、玻璃罐）' },
    'una botella': { lemma: 'una botella de…', pos: '包裝量詞', zh: '一瓶' },
    sección: { lemma: 'la sección', pos: '名詞（陰性）', zh: '（超市的）區、部門' },
    'un kilo y medio': { lemma: 'un kilo y medio', pos: '重量單位', zh: '一公斤半＝1,5 kg' },
    sandía: { lemma: 'la sandía', pos: '名詞（陰性）', zh: '西瓜（可數，直接說 una sandía）' },
    'dos litros': { lemma: 'un litro → dos litros', pos: '容量單位', zh: '兩公升' },
    'una caja': { lemma: 'una caja de…', pos: '包裝量詞', zh: '一盒（la caja 也是「收銀台」）' },
    'seis latas': { lemma: 'una lata de…', pos: '包裝量詞', zh: '一罐（易開罐、金屬罐）' },
    ya: { lemma: 'ya', pos: '副詞', zh: '已經' },
    'tarjeta de cliente': { lemma: 'la tarjeta de cliente', pos: '名詞（陰性）', zh: '會員卡' },
    total: { lemma: 'el total', pos: '名詞（陽性）', zh: '總額' },
    cambio: { lemma: 'el cambio', pos: '名詞（陽性）', zh: '找零' },
  },
  analysis: [
    { text: 'El sábado por la mañana Marcos va al supermercado con la lista de la compra.', zh: '星期六早上 Marcos 帶著購物清單去超市。', note: '星期幾前面用 el：el sábado（在星期六）。' },
    { text: 'Esta noche hace una fiesta en casa con sus amigos.', zh: '今晚他要在家和朋友開派對。' },
    { text: 'Primero va al mostrador. Coge el número cincuenta y dos y espera.', zh: '他先去食品櫃臺，抽了 52 號等待。', note: 'coger＝拿（西班牙用法）；拉丁美洲改用 tomar。' },
    { text: 'Cuando le toca, compra trescientos gramos de jamón cocido y medio kilo de queso.', zh: '輪到他時，他買了 300 克熟火腿和半公斤起司。', note: 'le toca＝輪到他；義文 tocca a lui。' },
    { text: 'Luego coge un paquete de pasta, dos botes de tomate y una botella de aceite.', zh: '然後他拿了一包義大利麵、兩罐番茄和一瓶油。', note: '小心假朋友：西文 el aceite 是「油」，義文 l’aceto 是「醋」。' },
    { text: 'En la sección de frutas y verduras compra un kilo y medio de manzanas, dos kilos de patatas y una sandía.', zh: '在蔬果區他買了一公斤半的蘋果、兩公斤馬鈴薯和一顆西瓜。', note: '可數的東西直接加數字：una sandía。' },
    { text: 'Después coge dos litros de leche, una caja de galletas y seis latas de cerveza para la fiesta.', zh: '之後他拿了兩公升牛奶、一盒餅乾和六罐啤酒，派對要用。' },
    { text: 'No compra vino porque ya tiene en casa.', zh: '他沒買酒，因為家裡已經有了。' },
    { text: 'En la caja, la cajera pregunta: «¿Tiene la tarjeta de cliente?». Marcos dice que sí.', zh: '在收銀台，收銀員問：「您有會員卡嗎？」Marcos 說有。' },
    { text: 'El total es de treinta y ocho euros con cuarenta.', zh: '總共 38 歐 40 分。', note: '價格的小數用 con：con cuarenta（義文用 e）。' },
    { text: 'Marcos paga con cincuenta euros y recoge el cambio y el tique.', zh: 'Marcos 用 50 歐付錢，拿了找零和收據。', note: '找零：50 − 38,40 ＝ 11,60 €。' },
  ],
  questions: [
    { type: 'tf', q: 'Marcos va al supermercado el domingo.', qZh: 'Marcos 星期天去超市。', answer: false, explain: '是 el sábado por la mañana（星期六早上）。' },
    { type: 'tf', q: 'Marcos compra trescientos gramos de jamón cocido.', qZh: 'Marcos 買了 300 克熟火腿。', answer: true, explain: 'trescientos gramos de jamón cocido。' },
    { type: 'tf', q: 'Marcos compra dos botellas de vino.', qZh: 'Marcos 買了兩瓶酒。', answer: false, explain: 'No compra vino porque ya tiene en casa.' },
    { type: 'mc', q: '¿Cuánto queso compra Marcos?', qZh: 'Marcos 買了多少起司？', options: ['500 gramos', '300 gramos', '1 kilo y medio'], answer: 0, explain: 'medio kilo＝500 g。' },
    { type: 'mc', q: '¿Cuántos kilos pesan las manzanas y las patatas juntas?', qZh: '蘋果和馬鈴薯加起來幾公斤？', options: ['Tres kilos y medio', 'Dos kilos y medio', 'Cuatro kilos'], answer: 0, explain: '1,5 + 2 = 3,5 kg。' },
    { type: 'mc', q: '¿Cuánto es el cambio?', qZh: '找零多少？', options: ['11 euros con 60', '12 euros con 40', '10 euros con 60'], answer: 0, explain: '50 − 38,40 = 11,60 €。' },
  ],
};

/** 表格：放在「動詞表」模組（es-v-sm） */
export const supermercadoVerbs = [
  {
    id: 'es-v-sm',
    level: 'A1',
    source: SOURCE,
    title: 'En el supermercado: cantidades',
    titleZh: '超市購物：數量與量詞',
    intro: '買東西時的重量、容量、包裝量詞和價格說法。句型：數量／量詞＋de＋名詞（de 後面不加冠詞）。對話「En el supermercado」在情境對話，短文「La compra de Marcos」在短文閱讀。',
    tables: [
      {
        title: '重量與容量 Las unidades de medida',
        headers: ['Español', '換算', '中文', '例子', '義文對照'],
        rows: [
          ['un gramo', '1 g', '一克', 'cien gramos de mantequilla', 'un grammo'],
          ['cien gramos', '100 g', '一百克', 'cien gramos de jamón', 'un etto'],
          ['un cuarto de kilo', '250 g', '四分之一公斤', 'un cuarto de kilo de pan', 'due etti e mezzo'],
          ['medio kilo', '500 g', '半公斤', 'medio kilo de tomates', 'mezzo chilo'],
          ['tres cuartos de kilo', '750 g', '四分之三公斤', 'tres cuartos de kilo de uvas', 'sette etti e mezzo'],
          ['un kilo', '1 kg = 1000 g', '一公斤', 'un kilo de manzanas', 'un chilo'],
          ['un kilo y medio', '1,5 kg', '一公斤半', 'un kilo y medio de carne picada', 'un chilo e mezzo'],
          ['medio litro', '½ l', '半公升', 'medio litro de leche', 'mezzo litro'],
          ['un litro', '1 l', '一公升', 'un litro de leche', 'un litro'],
        ],
        note: '西文沒有 etto 這個單位，直接說 cien／doscientos gramos。medio 放在單位前＝「半個」（medio kilo，不加 un）；y medio 放在後面＝「又一半」（un kilo y medio）。',
      },
      {
        title: '包裝量詞 Los envases（數量＋de＋名詞）',
        headers: ['Español', '複數', '中文量詞', '常搭配', '義文對照'],
        rows: [
          ['una botella de', 'botellas', '一瓶', 'vino, agua, aceite', 'una bottiglia di'],
          ['una lata de', 'latas', '一罐（易開罐、罐頭）', 'cerveza, atún', 'una lattina / una scatoletta di'],
          ['un bote de', 'botes', '一罐（玻璃罐、塑膠罐）', 'tomate, mermelada', 'un barattolo di'],
          ['un paquete de', 'paquetes', '一包', 'pasta, arroz', 'un pacco di'],
          ['una caja de', 'cajas', '一盒', 'galletas, bombones', 'una scatola / una confezione di'],
          ['un cartón de', 'cartones', '一盒（紙盒裝）', 'leche, huevos', 'un cartone di'],
          ['una bolsa de', 'bolsas', '一袋', 'patatas, naranjas', 'un sacchetto di'],
          ['una docena de', 'docenas', '一打（12 個）', 'huevos', 'una dozzina di'],
          ['una rebanada de', 'rebanadas', '一片（麵包）', 'pan', 'una fetta di'],
          ['una loncha de', 'lonchas', '一片（火腿、起司）', 'jamón, queso', 'una fetta di'],
          ['un trozo de', 'trozos', '一塊', 'queso, pizza', 'un pezzo di'],
        ],
        note: '義文的 una fetta 在西文分兩個字：麵包用 una rebanada，火腿、起司用 una loncha。',
      },
      {
        title: '價格 Los precios',
        headers: ['例句', '中文'],
        rows: [
          ['El pollo asado cuesta seis euros el kilo.', '烤雞每公斤 6 歐元。（用 el kilo，義文用 al chilo）'],
          ['La leche cuesta dos euros el litro.', '牛奶每公升 2 歐元。'],
          ['Son seis euros con cincuenta.', '總共 6 歐元 50 分（寫作 6,50 €）。'],
          ['¿Cuánto cuesta el pollo?', '雞多少錢？（問單價）'],
          ['¿Cuánto es?', '總共多少錢？（結帳）'],
        ],
      },
      {
        title: '核心句型 Frases clave',
        headers: ['例句', '中文', '重點'],
        rows: [
          ['¿A quién le toca? – Me toca a mí.', '輪到誰？－輪到我了。', 'tocarle a alguien：me／te／le toca'],
          ['Póngame un cuarto de kilo de pan.', '請給我 250 克麵包。', '對店員用 usted：póngame、deme；對朋友 tú：ponme、dame'],
          ['¿Algo más? – No, gracias, nada más.', '還需要別的嗎？－不用了，謝謝。', '也可以說 Eso es todo.（就這些）'],
          ['¿Tiene la tarjeta de cliente? – No, no la tengo.', '您有會員卡嗎？－沒有。', 'la＝la tarjeta；義文說 non ce l’ho'],
          ['Aquí tiene el cambio y el tique.', '這是找零和收據。', 'aquí tiene＝（遞東西時）給您'],
        ],
      },
    ],
  },
];

const fill = (n, sentence, hint, answers, explain) => ({ id: `es-sm-e${n}`, level: 'A1', type: 'conjugation', sentence, verb: hint, answers, explain });
const pick = (n, prompt, options, explain) => ({ id: `es-sm-e${n}`, level: 'A1', type: 'choice', prompt, options, answer: 0, explain });

export const supermercadoExercises = [
  fill(1, '500 g de queso = ___ de queso', '寫出西文', ['medio kilo'], 'medio 放在單位前＝半個，前面不加 un。'),
  fill(2, '1500 g de manzanas = ___ de manzanas', '寫出西文', ['un kilo y medio'], '1 kg = 1000 g → un kilo y medio。'),
  fill(3, '250 g de pan = ___ de pan', '寫出西文', ['un cuarto de kilo', 'doscientos cincuenta gramos'], '250 g＝un cuarto de kilo，也可以說 doscientos cincuenta gramos。'),
  fill(4, '½ l de leche = ___ de leche', '寫出西文', ['medio litro'], 'medio litro＝半公升。'),
  fill(5, 'una botella de agua → dos ___ de agua', '改成複數', ['botellas'], '母音結尾加 -s：botella → botellas。'),
  fill(6, 'un cartón de leche → dos ___ de leche', '改成複數', ['cartones'], '子音結尾加 -es，重音符號消失：cartón → cartones。'),
  fill(7, 'El pollo asado cuesta seis euros ___ kilo.', '每公斤', ['el'], '西文用 el kilo（義文用 al chilo）。'),
  fill(8, '¿A quién le toca? — ___ toca a mí.', '輪到我', ['me'], 'me toca a mí＝輪到我。'),
  fill(9, '¿Tiene la tarjeta de cliente? — No, no ___ tengo.', '代名詞（代替 la tarjeta）', ['la'], 'la tarjeta 是陰性單數 → la。'),
  pick(10, '「一罐啤酒」（易開罐）是：', ['una lata de cerveza', 'un bote de galletas', 'una caja de cerveza'], 'la lata＝金屬罐、易開罐。'),
  pick(11, '「一片火腿」是：', ['una loncha de jamón', 'una rebanada de jamón', 'una docena de jamón'], '火腿、起司用 loncha；麵包用 rebanada。'),
  pick(12, '「一打蛋」是：', ['una docena de huevos', 'un litro de huevos', 'una botella de huevos'], 'una docena＝12 個。'),
  pick(13, '店員問「¿Algo más?」，你不要別的了：', ['No, gracias, nada más.', 'Me toca a mí.', 'Aquí tiene diez euros.'], 'nada más＝這樣就好；也可以說 eso es todo。'),
  pick(14, '結帳時問「總共多少錢？」：', ['¿Cuánto es?', '¿A quién le toca?', '¿Algo más?'], '¿Cuánto es?＝總共多少錢；¿Cuánto cuesta?＝（這個）多少錢。'),
  { id: 'es-sm-e15', level: 'A1', type: 'reorder', words: ['Póngame', 'doscientos', 'gramos', 'de', 'jamón,', 'por', 'favor.'], zh: '請給我 200 克火腿。', explain: 'póngame＝poner 的 usted 命令式＋me；數量＋de＋名詞。' },
  { id: 'es-sm-e16', level: 'A1', type: 'reorder', words: ['Aquí', 'tiene', 'el', 'cambio', 'y', 'el', 'tique.'], zh: '這是找零和收據。', explain: 'el cambio 找零；el tique 收據。' },
];
