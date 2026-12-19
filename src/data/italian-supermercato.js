/**
 * 義大利文：超市購物的數量與量詞（課本 Unità 7「Al supermercato」＋課本單字頁 Alimenti vari／Frutta／Verdura
 * ＋課本練習 5「Collega le immagini alle unità di misura」、練習 7「Come si dice?」＋課堂投影片「常用句型」
 * ＋講義「核心句型／語法提示／重量與單位」）。
 * 與學習單「超市購物數量量詞-學習單」（彙整・題目・對話・短文）同一份內容。
 * 課文對話有課本原音（35_U7_Al_supermercato.mp3），目前只放整段音檔，見 audio-manifest-recorded.json。
 */

export const supermercatoDialogue = {
  id: 'it-sm1',
  level: 'A1',
  source: '課本 Unità 7・原音（traccia 35）',
  title: 'Al supermercato',
  titleZh: '在超市：食品櫃臺和收銀台',
  scene: '超市購物',
  note: 'Fatima va al supermercato a fare la spesa. Al banco degli alimentari prende il numero e si mette in fila.（Fatima 去超市買東西，在食品櫃臺抽號碼牌排隊。）後半段：Fatima va alla cassa.（Fatima 去收銀台。）重點：due etti e mezzo（250 克）、6 euro al chilo（每公斤 6 歐）、6 euro e 50 centesimi。',
  lines: [
    { speaker: 'Commessa', text: 'A chi tocca? Chi ha il numero 34?', zh: '輪到誰了？誰是 34 號？' },
    { speaker: 'Fatima', text: 'Tocca a me. Mi dà due etti e mezzo di pane e un pollo arrosto. Quanto costa il pollo?', zh: '輪到我了。請給我 250 克麵包和一隻烤雞。雞多少錢？' },
    { speaker: 'Commessa', text: 'Il pollo arrosto costa 6 euro al chilo.', zh: '烤雞每公斤 6 歐元。' },
    { speaker: 'Fatima', text: 'Allora va bene un pollo intero.', zh: '那麼一整隻雞就好。' },
    { speaker: 'Commessa', text: 'Hai bisogno di altro?', zh: '還需要別的嗎？' },
    { speaker: 'Fatima', text: 'No, grazie, basta così.', zh: '不用了，謝謝，這樣就夠了。' },
    { speaker: 'Commessa', text: 'Hai la tessera?', zh: '（在收銀台）你有會員卡嗎？' },
    { speaker: 'Fatima', text: "No, non ce l'ho. Quant'è?", zh: '沒有，我沒有。總共多少錢？' },
    { speaker: 'Commessa', text: 'Sono 6 euro e 50 centesimi.', zh: '總共 6 歐元 50 分。' },
    { speaker: 'Fatima', text: 'Ecco 10 euro.', zh: '這裡是 10 歐元。' },
    { speaker: 'Commessa', text: 'Tieni il resto e lo scontrino, arrivederci.', zh: '拿好找零和收據，再見。' },
  ],
  questions: [
    { q: 'Che numero ha Fatima?', a: 'Ha il numero trentaquattro.', zh: '她是 34 號。' },
    { q: 'Quanto pane compra?', a: 'Compra due etti e mezzo di pane, cioè duecentocinquanta grammi.', zh: '她買 250 克麵包。' },
    { q: 'Quanto costa il pollo arrosto?', a: 'Costa sei euro al chilo.', zh: '每公斤 6 歐元。' },
    { q: 'Fatima ha la tessera?', a: "No, non ce l'ha.", zh: '她沒有會員卡。' },
    { q: 'Quanto è il resto?', a: 'Il resto è tre euro e cinquanta centesimi.', zh: '找零 3 歐 50 分（10 − 6,50）。' },
  ],
};

export const supermercatoDialogue2 = {
  id: 'it-sm2',
  level: 'A1',
  source: '學習單：新對話（依課文句型改寫）',
  title: 'Al banco dei salumi',
  titleZh: '在熟食櫃臺買火腿和起司',
  scene: '超市購物',
  note: '計算：2 etti di prosciutto a 24 €/kg ＝ 0,2 × 24 ＝ 4,80 €；mezzo chilo di mozzarella ＝ 5 €；合計 9,80 €，付 20 € 找 10,20 €。',
  lines: [
    { speaker: 'Commesso', text: 'A chi tocca? Chi ha il numero 58?', zh: '輪到誰了？誰是 58 號？' },
    { speaker: 'Luca', text: 'Tocca a me. Mi dà due etti di prosciutto crudo, per favore.', zh: '輪到我了。請給我 200 克生火腿。' },
    { speaker: 'Commesso', text: 'Ecco. Il prosciutto costa 24 euro al chilo. Hai bisogno di altro?', zh: '好了。火腿每公斤 24 歐元。還需要別的嗎？' },
    { speaker: 'Luca', text: 'Sì, mezzo chilo di mozzarella.', zh: '要，半公斤莫札瑞拉起司。' },
    { speaker: 'Commesso', text: 'Altro?', zh: '還有嗎？' },
    { speaker: 'Luca', text: 'No, grazie, basta così.', zh: '不用了，謝謝，這樣就夠了。' },
    { speaker: 'Cassiera', text: 'Hai la tessera?', zh: '（在收銀台）你有會員卡嗎？' },
    { speaker: 'Luca', text: "Sì, ecco. Quant'è?", zh: '有，在這裡。多少錢？' },
    { speaker: 'Cassiera', text: 'Sono 9 euro e 80 centesimi.', zh: '9 歐元 80 分。' },
    { speaker: 'Luca', text: 'Ecco 20 euro.', zh: '這裡是 20 歐元。' },
    { speaker: 'Cassiera', text: 'Tieni il resto, 10 euro e 20, e lo scontrino. Arrivederci!', zh: '拿好找零 10 歐 20 分和收據。再見！' },
  ],
  questions: [
    { q: 'Quanto prosciutto compra Luca?', a: 'Compra due etti di prosciutto crudo.', zh: '他買 200 克生火腿。' },
    { q: 'Quanto costa il prosciutto al chilo?', a: 'Costa ventiquattro euro al chilo.', zh: '每公斤 24 歐元。' },
    { q: 'Luca ha la tessera?', a: 'Sì, ce l’ha.', zh: '他有會員卡。' },
    { q: 'Quanto è il resto?', a: 'Il resto è dieci euro e venti centesimi.', zh: '找零 10 歐 20 分。' },
  ],
};

export const supermercatoMonologue = {
  'it-sm1': {
    speaker: 'Fatima',
    voice: 'F',
    lines: [
      { text: 'Oggi vado al supermercato a fare la spesa.', zh: '今天我去超市買東西。' },
      { text: 'Al banco degli alimentari prendo il numero: ho il trentaquattro.', zh: '在食品櫃臺我抽了號碼牌：我是 34 號。' },
      { text: 'Quando tocca a me, compro due etti e mezzo di pane e un pollo arrosto intero.', zh: '輪到我的時候，我買了 250 克麵包和一整隻烤雞。' },
      { text: 'Il pollo arrosto costa sei euro al chilo.', zh: '烤雞每公斤 6 歐元。' },
      { text: "Alla cassa la commessa mi chiede la tessera, ma io non ce l'ho.", zh: '在收銀台，店員問我有沒有會員卡，但我沒有。' },
      { text: 'Pago sei euro e cinquanta con dieci euro e prendo il resto e lo scontrino.', zh: '我用 10 歐元付 6 歐 50 分，拿了找零和收據。' },
    ],
  },
};

export const supermercatoVocab = {
  'it-sm1': [
    ['超市常用句 Frasi utili', [
      ['A chi tocca? – Tocca a me.', '輪到誰？－輪到我了。'],
      ['Mi dà due etti di pane, per favore.', '請給我 200 克麵包。（對店員用 Lei）'],
      ['Quanto costa? / Quant’è?', '多少錢？／總共多少錢？'],
      ['Hai bisogno di altro?', '還需要別的嗎？'],
      ['No, grazie, basta così.', '不用了，謝謝，這樣就夠了。'],
      ["Hai la tessera? – No, non ce l'ho.", '你有會員卡嗎？－沒有。'],
      ['Tieni il resto e lo scontrino.', '拿好找零和收據。'],
    ]],
    ['在超市 Al supermercato', [
      ['il banco degli alimentari', '食品櫃臺'],
      ['il pollo arrosto / il pollo intero', '烤雞／整隻雞'],
      ['la cassa', '收銀台'],
      ['la tessera', '積分卡、會員卡'],
      ['il resto', '找零'],
      ['lo scontrino', '收據'],
    ]],
    ['食品 Alimenti vari', [
      ['la pasta', '義大利麵'], ['il sale', '鹽'], ['il vino', '葡萄酒'], ['la carne', '肉'],
      ['il pane', '麵包'], ["l'aceto", '醋'], ['il burro', '奶油'], ['il pesce', '魚'],
      ["l'uovo (le uova)", '蛋'], ['lo zucchero', '糖'], ['il riso', '米'], ['il formaggio', '起司'],
      ['il latte', '牛奶'], ["l'olio", '油'],
    ]],
    ['水果 Frutta', [
      ['la banana', '香蕉'], ['le ciliegie', '櫻桃'], ['la mela', '蘋果'], ['la fragola', '草莓'],
      ["l'arancia", '柳橙'], ['la pesca', '桃子'], ['la pera', '梨子'], ["l'uva", '葡萄'],
      ['il cocomero', '西瓜'], ['il limone', '檸檬'],
    ]],
    ['蔬菜 Verdura', [
      ['il pomodoro', '番茄'], ['la patata', '馬鈴薯'], ['la cipolla', '洋蔥'], ['il sedano', '芹菜'],
      ['la melanzana', '茄子'], ['il fungo', '香菇'], ['il peperone', '甜椒'], ['la carota', '紅蘿蔔'],
      ['la zucca', '南瓜'], ['la zucchina', '櫛瓜'], ["l'aglio", '大蒜'], ['i fagioli', '豆子'],
    ]],
  ],
};

export const supermercatoReading = {
  id: 'it-sm-r1',
  level: 'A1',
  theme: '超市購物',
  source: '學習單：短文（數量與量詞）',
  title: 'La spesa di Marco',
  titleZh: 'Marco 的採買',
  text:
    'Sabato mattina Marco va al supermercato con la {{lista della spesa}}. Stasera fa una {{festa}} a casa con gli amici. ' +
    'Prima va al {{banco degli alimentari}}. Prende il numero 52 e {{aspetta}}. Quando tocca a lui, compra {{tre etti}} di prosciutto cotto e {{mezzo chilo}} di formaggio. ' +
    "Poi prende {{un pacco}} di pasta, {{due barattoli}} di pelati e {{una bottiglia}} d'olio. " +
    'Nel {{reparto}} frutta e verdura compra {{un chilo e mezzo}} di mele, due chili di patate e un {{cocomero}}. ' +
    "Dopo prende {{due litri}} di latte, {{una confezione}} di biscotti e {{sei lattine}} di birra per la festa. Non compra il vino, perché ce l'ha {{già}} a casa. " +
    'Alla cassa la cassiera chiede: «Hai la {{tessera}}?» Marco dice di sì. Il {{totale}} è 38 euro e 40 centesimi. Marco paga con 50 euro e prende il {{resto}} e lo scontrino.',
  vocab: {
    'lista della spesa': { lemma: 'la lista della spesa', pos: '名詞（陰性）', zh: '購物清單' },
    festa: { lemma: 'la festa', pos: '名詞（陰性）', zh: '派對' },
    'banco degli alimentari': { lemma: 'il banco degli alimentari', pos: '名詞（陽性）', zh: '食品櫃臺（秤重買火腿、起司、麵包的地方）' },
    aspetta: { lemma: 'aspettare', pos: '動詞', zh: '等待' },
    'tre etti': { lemma: 'un etto → tre etti', pos: '重量單位', zh: '300 克（1 etto = 100 g）' },
    'mezzo chilo': { lemma: 'mezzo chilo', pos: '重量單位', zh: '半公斤＝500 克' },
    'un pacco': { lemma: 'un pacco di…', pos: '包裝量詞', zh: '一包' },
    'due barattoli': { lemma: 'un barattolo di…', pos: '包裝量詞', zh: '一罐（罐頭）；pelati＝去皮番茄' },
    'una bottiglia': { lemma: 'una bottiglia di…', pos: '包裝量詞', zh: '一瓶；di＋母音開頭：d’olio' },
    reparto: { lemma: 'il reparto', pos: '名詞（陽性）', zh: '（超市的）區、部門' },
    'un chilo e mezzo': { lemma: 'un chilo e mezzo', pos: '重量單位', zh: '一公斤半＝1,5 kg' },
    cocomero: { lemma: 'il cocomero', pos: '名詞（陽性）', zh: '西瓜（可數，直接說 un cocomero）' },
    'due litri': { lemma: 'un litro → due litri', pos: '容量單位', zh: '兩公升' },
    'una confezione': { lemma: 'una confezione di…', pos: '包裝量詞', zh: '一包／一盒' },
    'sei lattine': { lemma: 'una lattina di…', pos: '包裝量詞', zh: '一罐（易開罐）' },
    già: { lemma: 'già', pos: '副詞', zh: '已經' },
    tessera: { lemma: 'la tessera', pos: '名詞（陰性）', zh: '積分卡、會員卡' },
    totale: { lemma: 'il totale', pos: '名詞（陽性）', zh: '總額' },
    resto: { lemma: 'il resto', pos: '名詞（陽性）', zh: '找零' },
  },
  analysis: [
    { text: 'Sabato mattina Marco va al supermercato con la lista della spesa. Stasera fa una festa a casa con gli amici.', zh: '星期六早上 Marco 帶著購物清單去超市。今晚他要在家和朋友開派對。' },
    { text: 'Prima va al banco degli alimentari. Prende il numero 52 e aspetta.', zh: '他先去食品櫃臺，抽了 52 號等待。' },
    { text: 'Quando tocca a lui, compra tre etti di prosciutto cotto e mezzo chilo di formaggio.', zh: '輪到他時，他買了 300 克熟火腿和半公斤起司。', note: 'tocca a lui＝輪到他（toccare a qualcuno）。數量＋di＋名詞，di 後面不加冠詞。' },
    { text: "Poi prende un pacco di pasta, due barattoli di pelati e una bottiglia d'olio.", zh: '然後他拿了一包義大利麵、兩罐去皮番茄和一瓶油。', note: '複數：un barattolo → due barattoli；di＋olio → d’olio。' },
    { text: 'Nel reparto frutta e verdura compra un chilo e mezzo di mele, due chili di patate e un cocomero.', zh: '在蔬果區他買了一公斤半的蘋果、兩公斤馬鈴薯和一顆西瓜。', note: 'un chilo → due chili；mezzo 放在 e 後面＝「又一半」。' },
    { text: "Dopo prende due litri di latte, una confezione di biscotti e sei lattine di birra per la festa. Non compra il vino, perché ce l'ha già a casa.", zh: '之後他拿了兩公升牛奶、一包餅乾，還有派對用的六罐啤酒。他沒買酒，因為家裡已經有了。', note: "ce l'ha＝他有（它）：ce＋lo＋ha，和課文 non ce l'ho 同一種用法。" },
    { text: 'Alla cassa la cassiera chiede: «Hai la tessera?» Marco dice di sì.', zh: '在收銀台，收銀員問：「你有會員卡嗎？」Marco 說有。' },
    { text: 'Il totale è 38 euro e 40 centesimi. Marco paga con 50 euro e prende il resto e lo scontrino.', zh: '總共 38 歐 40 分。Marco 用 50 歐付錢，拿了找零和收據。', note: '找零：50 − 38,40 = 11,60 €（undici euro e sessanta）。' },
  ],
  questions: [
    { type: 'tf', q: 'Marco va al supermercato domenica.', qZh: 'Marco 星期天去超市。', answer: false, explain: '是 sabato mattina（星期六早上）。' },
    { type: 'tf', q: 'Marco compra trecento grammi di prosciutto cotto.', qZh: 'Marco 買了 300 克熟火腿。', answer: true, explain: 'tre etti = 300 g。' },
    { type: 'tf', q: 'Marco compra due bottiglie di vino.', qZh: 'Marco 買了兩瓶酒。', answer: false, explain: "Non compra il vino, perché ce l'ha già a casa." },
    { type: 'mc', q: 'Quanto formaggio compra Marco?', qZh: 'Marco 買了多少起司？', options: ['500 grammi', '300 grammi', '1 chilo e mezzo'], answer: 0, explain: 'mezzo chilo = 500 g。' },
    { type: 'mc', q: 'Quanti chili pesano le mele e le patate insieme?', qZh: '蘋果和馬鈴薯加起來幾公斤？', options: ['Tre chili e mezzo', 'Due chili e mezzo', 'Quattro chili'], answer: 0, explain: '1,5 kg + 2 kg = 3,5 kg（tre chili e mezzo）。' },
    { type: 'mc', q: 'Quanto è il resto?', qZh: '找零多少？', options: ['11 euro e 60 centesimi', '12 euro e 40 centesimi', '10 euro e 60 centesimi'], answer: 0, explain: '50 − 38,40 = 11,60 €。' },
  ],
};

/** 表格：放在「動詞・文法」模組（it-v-sm） */
export const supermercatoVerbs = [
  {
    id: 'it-v-sm',
    level: 'A1',
    source: '課本 Unità 7＋講義（重量與單位、核心句型、語法提示）',
    title: 'Al supermercato: quantità',
    titleZh: '超市購物：數量與量詞',
    intro: '買東西時的重量、容量、包裝量詞和價格說法。句型：數量／量詞＋di＋名詞（di 後面不加冠詞）。對話「Al supermercato」在情境對話裡，有課本原音；短文「La spesa di Marco」在閱讀。',
    tables: [
      {
        title: '重量與容量 Le unità di misura',
        headers: ['Italiano', '換算', '中文', '例子'],
        rows: [
          ['un grammo', '1 g', '一克', 'cento grammi di burro'],
          ['un etto', '100 g', '一百克', 'un etto di prosciutto'],
          ['un etto e mezzo', '150 g', '一百五十克', 'un etto e mezzo di formaggio'],
          ['due etti e mezzo', '250 g', '兩百五十克', 'due etti e mezzo di pane'],
          ['mezzo chilo', '500 g', '半公斤', 'mezzo chilo di pomodori'],
          ['un chilo', '1 kg = 1000 g', '一公斤', 'un chilo di mele'],
          ['un chilo e mezzo', '1,5 kg', '一公斤半', 'un chilo e mezzo di carne macinata'],
          ['mezzo litro', '½ l', '半公升', 'mezzo litro di latte'],
          ['un litro', '1 l', '一公升', 'un litro di latte'],
        ],
        note: '複數：un etto → due etti；un chilo → due chili；un litro → due litri。mezzo 放在單位前＝「半個」（mezzo chilo）；放在 e 後面＝「又一半」（un chilo e mezzo、due etti e mezzo）。課本練習 5：carne macinata → 1 kg e mezzo；olio → 5 litri；formaggio grattugiato → 2 etti；latte → mezzo litro。',
      },
      {
        title: '包裝量詞 Le confezioni（數量＋di＋名詞）',
        headers: ['Italiano', '複數', '中文量詞', '常搭配', 'Español'],
        rows: [
          ['una bottiglia di', 'bottiglie', '一瓶', 'vino, acqua, olio', 'una botella de'],
          ['una lattina di', 'lattine', '一罐（易開罐）', 'birra', 'una lata de'],
          ['una scatoletta di', 'scatolette', '一罐（小罐頭）', 'tonno', 'una lata de'],
          ['un barattolo di', 'barattoli', '一罐（罐頭、玻璃罐）', 'pelati, marmellata', 'un bote de'],
          ['un pacco / un pacchetto di', 'pacchi / pacchetti', '一包', 'pasta, riso', 'un paquete de'],
          ['una confezione di', 'confezioni', '一包／一盒', 'biscotti, uova', 'un paquete / una caja de'],
          ['una scatola di', 'scatole', '一盒（紙盒）', 'cioccolatini', 'una caja de'],
          ['un vasetto di', 'vasetti', '一小罐／一杯', 'yogurt', 'un yogur / un tarro de'],
          ['un sacchetto di', 'sacchetti', '一袋', 'patate, arance', 'una bolsa de'],
          ['una dozzina di', 'dozzine', '一打（12 個）', 'uova', 'una docena de'],
          ['una fetta di', 'fette', '一片', 'pane, torta', 'una rebanada de'],
          ['un pezzo di', 'pezzi', '一塊', 'formaggio, pizza', 'un trozo de'],
        ],
        note: '課本練習 7：una scatoletta di tonno（一罐鮪魚）、una bottiglia di vino（一瓶酒）、una confezione di biscotti（一包餅乾）、un pacco di pasta（一包義大利麵）、un barattolo di pelati（一罐去皮番茄）、una lattina di birra（一罐啤酒）。可數的東西直接加數字：un pollo arrosto、due mele、sei uova。',
      },
      {
        title: '價格 I prezzi',
        headers: ['Italiano', '中文'],
        rows: [
          ['Il pollo arrosto costa 6 euro al chilo.', '烤雞每公斤 6 歐元。（al＝a＋il，「每…」）'],
          ['Il latte costa 2 euro al litro.', '牛奶每公升 2 歐元。'],
          ['Sono 6 euro e 50 centesimi.', '總共 6 歐元 50 分（寫作 6,50 €）。'],
          ['Quanto costa il pollo?', '雞多少錢？（問單價）'],
          ["Quant'è?", '總共多少錢？（結帳）'],
        ],
      },
      {
        title: '核心句型與語法提示 Frasi chiave',
        headers: ['例句', '中文', '重點'],
        rows: [
          ['A chi tocca? – Tocca a me.', '輪到誰？－輪到我了。', 'toccare a qualcuno：tocca a me／a te／a lui'],
          ['Mi dà due etti e mezzo di pane.', '請給我 250 克麵包。', '對店員用 Lei：mi dà／mi dia；對朋友 tu：dammi'],
          ['Hai bisogno di altro?', '還需要別的嗎？', 'avere bisogno di＝需要'],
          ['No, grazie, basta così.', '不用了，謝謝，這樣就夠了。', 'basta così／va bene：購物常用結尾語'],
          ["Hai la tessera? – No, non ce l'ho.", '你有會員卡嗎？－沒有。', "ce l'ho = ce＋lo/la＋ho「我有它」；ce l'hai?「你有嗎？」"],
          ['Tieni il resto e lo scontrino.', '拿好找零和收據。', 'tieni = tenere 的 tu 命令式'],
        ],
      },
    ],
  },
];

const fill = (n, sentence, hint, answers, explain) => ({ id: `it-sm-e${n}`, level: 'A1', type: 'conjugation', sentence, verb: hint, answers, explain });
const pick = (n, prompt, options, explain) => ({ id: `it-sm-e${n}`, level: 'A1', type: 'choice', prompt, options, answer: 0, explain });

export const supermercatoExercises = [
  fill(1, '250 g di pane = ___ di pane', '寫出義文', ['due etti e mezzo'], '1 etto = 100 g → 250 g = due etti e mezzo。'),
  fill(2, '1500 g di mele = ___ di mele', '寫出義文', ['un chilo e mezzo'], '1 kg = 1000 g → un chilo e mezzo。'),
  fill(3, '500 g di formaggio = ___ di formaggio', '寫出義文', ['mezzo chilo'], 'mezzo 放在單位前＝半個：mezzo chilo。'),
  fill(4, '300 g di prosciutto = ___ di prosciutto', '寫出義文', ['tre etti'], 'un etto → tre etti（複數 -i）。'),
  fill(5, '½ l di latte = ___ di latte', '寫出義文', ['mezzo litro'], 'mezzo litro = 半公升。'),
  pick(6, '「一罐鮪魚」是：', ['una scatoletta di tonno', 'una bottiglia di tonno', 'un pacco di tonno'], '課本練習 7：una scatoletta di tonno。'),
  pick(7, '「一罐啤酒」（易開罐）是：', ['una lattina di birra', 'un barattolo di birra', 'una confezione di birra'], 'lattina＝易開罐；barattolo＝罐頭（pelati、marmellata）。'),
  pick(8, '「一罐去皮番茄」是：', ['un barattolo di pelati', 'una lattina di pelati', 'una fetta di pelati'], '課本練習 7：un barattolo di pelati。'),
  pick(9, '「一包餅乾」是：', ['una confezione di biscotti', 'una bottiglia di biscotti', 'un litro di biscotti'], '課本練習 7：una confezione di biscotti。'),
  pick(10, '「一打蛋」是：', ['una dozzina di uova', 'un etto di uova', 'una lattina di uova'], 'dozzina＝12 個；uovo 的複數是 uova（陰性）。'),
  pick(11, 'l’olio（油）最合理的數量是：', ['5 litri', '2 etti', 'mezzo chilo'], '課本練習 5：olio → 5 litri；formaggio grattugiato → 2 etti。'),
  fill(12, 'una bottiglia di acqua → due ___ di acqua', '改成複數', ['bottiglie'], '-a → -e：bottiglia → bottiglie。'),
  fill(13, 'un pacco di riso → tre ___ di riso', '改成複數', ['pacchi'], '-co → -chi：pacco → pacchi（保留硬音）。'),
  fill(14, 'un chilo di patate → due ___ di patate', '改成複數', ['chili'], 'chilo → chili。'),
  fill(15, 'una confezione di biscotti → due ___ di biscotti', '改成複數', ['confezioni'], '-e → -i：confezione → confezioni。'),
  fill(16, 'Il pollo arrosto costa 6 euro ___ chilo.', '每公斤', ['al'], 'al＝a＋il：6 euro al chilo（每公斤 6 歐）。'),
  fill(17, 'A chi tocca? — Tocca ___ me.', '輪到我', ['a'], 'toccare a qualcuno：tocca a me。'),
  fill(18, "Hai la tessera? — No, non ce l'___.", 'avere，io', ['ho'], "ce l'ho＝我有它；non ce l'ho＝我沒有。"),
  pick(19, '店員問「Hai bisogno di altro?」，你不要別的了：', ['No, grazie, basta così.', 'Tocca a me.', 'Ecco 10 euro.'], 'basta così＝這樣就夠了。'),
  pick(20, '結帳時問「總共多少錢？」：', ["Quant'è?", 'A chi tocca?', 'Hai la tessera?'], "Quant'è? / Quanto costa?＝多少錢。"),
  fill(21, 'Il prosciutto costa 20 euro al chilo. Compri due etti: paghi ___ euro.', '算算看（寫數字）', ['4', 'quattro'], '2 etti = 0,2 kg × 20 € = 4 €。'),
  { id: 'it-sm-e22', level: 'A1', type: 'reorder', words: ['Mi', 'dà', 'due', 'etti', 'e', 'mezzo', 'di', 'pane?'], zh: '可以給我 250 克麵包嗎？', explain: '課文句：Mi dà due etti e mezzo di pane。' },
  { id: 'it-sm-e23', level: 'A1', type: 'reorder', words: ['Tieni', 'il', 'resto', 'e', 'lo', 'scontrino.'], zh: '拿好找零和收據。', explain: 'il resto 找零；lo scontrino 收據（s＋子音前用 lo）。' },
];
