/**
 * 義大利文：火車站買票（講義「A CHE ORA PARTE IL TRENO? 核心句型」A1 L6＋課本 Unità 6 音檔 traccia 32）
 * 以及講義的文化頁：義大利火車類別、鐵路須知、買票方式、主要車站、三條觀光鐵路、問路句型
 * 對話的每句音檔是從使用者提供的課本原音（32_U6_A_che_ora_parte_il_treno_.mp3）切出來的，
 * 見 scripts/cut-recording.py 與 src/data/audio-manifest-recorded.json。
 */

export const trenoDialogue = {
  id: 'it-tr1',
  level: 'A1',
  source: '課本 Unità 6・原音（traccia 32）',
  title: 'A che ora parte il treno?',
  titleZh: '火車幾點開？（在售票處買票）',
  scene: '火車站',
  note: 'Liang è alla biglietteria della stazione del treno.（Liang 在火車站的售票處。）重點句型：Vorrei un biglietto per…／Quanto costa il biglietto?／A che ora parte? A che ora arriva?／Da che binario parte?',
  lines: [
    { speaker: 'Liang', text: 'Buongiorno, vorrei un biglietto per Milano, per oggi pomeriggio.', zh: '早安，我想買一張今天下午去米蘭的票。' },
    { speaker: 'Bigliettaia', text: "C'è un treno regionale alle 17:28 e un Frecciabianca alle 18:02.", zh: '有一班 17:28 的地區列車，和一班 18:02 的白箭高速列車。' },
    { speaker: 'Liang', text: 'Va bene il regionale. Quanto costa il biglietto?', zh: '地區列車就好。車票多少錢？' },
    { speaker: 'Bigliettaia', text: 'Solo andata 27 euro e 35 centesimi. Andata e ritorno 54 euro e 70.', zh: '單程 27 歐 35 分，來回 54 歐 70 分。' },
    { speaker: 'Liang', text: 'Solo andata. A che ora parte?', zh: '單程就好。幾點出發？' },
    { speaker: 'Bigliettaia', text: 'Il treno parte da Pesaro alle 17:28.', zh: '火車 17:28 從佩薩羅出發。' },
    { speaker: 'Liang', text: 'E a che ora arriva?', zh: '那幾點到？' },
    { speaker: 'Bigliettaia', text: "Arriva a Milano Centrale alle 22:45. Il viaggio dura 5 ore e 17 minuti, ma c'è un cambio: devi scendere a Modena, aspettare mezz'ora e prendere un altro treno.", zh: '22:45 抵達米蘭中央車站。行程 5 小時 17 分鐘，但要轉車：你要在摩德納下車，等半小時，再搭另一班車。' },
    { speaker: 'Liang', text: 'Da che binario parte?', zh: '從幾號月台出發？' },
    { speaker: 'Bigliettaia', text: 'Parte dal binario 3.', zh: '從 3 號月台出發。' },
    { speaker: 'Liang', text: 'Molto gentile, grazie mille.', zh: '您真親切，非常感謝。' },
  ],
  questions: [
    { q: 'Dove va Liang?', a: 'Va a Milano, oggi pomeriggio.', zh: '他今天下午要去米蘭。' },
    { q: 'Quale treno prende?', a: 'Prende il treno regionale delle diciassette e ventotto.', zh: '他搭 17:28 的地區列車。' },
    { q: 'Quanto costa il biglietto di solo andata?', a: 'Costa ventisette euro e trentacinque centesimi.', zh: '單程票 27 歐 35 分。' },
    { q: 'A che ora arriva a Milano?', a: 'Arriva a Milano Centrale alle ventidue e quarantacinque.', zh: '22:45 到米蘭中央車站。' },
    { q: 'Dove deve cambiare treno?', a: 'Deve scendere a Modena e prendere un altro treno.', zh: '他要在摩德納下車換車。' },
    { q: 'Da che binario parte il treno?', a: 'Parte dal binario tre.', zh: '從 3 號月台出發。' },
  ],
};

export const trenoMonologue = {
  'it-tr1': {
    speaker: 'Liang',
    voice: 'M',
    lines: [
      { text: 'Oggi sono alla biglietteria della stazione di Pesaro.', zh: '今天我在佩薩羅火車站的售票處。' },
      { text: 'Vorrei un biglietto per Milano, per oggi pomeriggio.', zh: '我想買一張今天下午去米蘭的票。' },
      { text: 'Prendo il treno regionale delle diciassette e ventotto, perché il Frecciabianca costa di più.', zh: '我搭 17:28 的地區列車，因為白箭比較貴。' },
      { text: 'Compro solo andata: costa ventisette euro e trentacinque centesimi.', zh: '我買單程票：27 歐 35 分。' },
      { text: 'Arrivo a Milano Centrale alle ventidue e quarantacinque: il viaggio dura cinque ore e diciassette minuti.', zh: '我 22:45 到米蘭中央車站，車程 5 小時 17 分鐘。' },
      { text: "C'è un cambio: devo scendere a Modena, aspettare mezz'ora e prendere un altro treno.", zh: '中間要轉車：我要在摩德納下車，等半小時，再搭另一班車。' },
      { text: 'Il treno parte dal binario tre. La bigliettaia è molto gentile!', zh: '火車從 3 號月台出發。售票員很親切！' },
    ],
  },
};

export const trenoVocab = {
  'it-tr1': [
    ['火車站詞彙 Vocabolario della stazione', [
      ['la biglietteria', '售票處'],
      ['il biglietto', '車票'],
      ['solo andata / andata e ritorno', '單程／來回'],
      ['il treno regionale', '地區列車（區間車）'],
      ['il binario', '月台'],
      ['il cambio', '轉乘'],
      ['partire da / arrivare a', '從……出發／抵達……'],
    ]],
    ['問路 Indicazioni', [
      ['Sempre dritto!', '一直走！'],
      ['Gira a destra! / Gira a sinistra!', '右轉！／左轉！'],
      ['davanti / dietro', '前面／後面'],
      ['accanto a / di fronte a', '旁邊／對面'],
      ['vicino a', '附近'],
    ]],
  ],
};

export const trenoReadings = [
  {
    id: 'it-r12',
    level: 'A2',
    theme: '火車旅行',
    source: '講義：義大利火車類別・鐵路須知・如何購買火車票',
    title: 'Viaggiare in treno in Italia',
    titleZh: '在義大利搭火車',
    text:
      'In Italia viaggiare in treno è comodo ed economico, soprattutto se compri il biglietto in anticipo. ' +
      'Le stazioni sono quasi sempre in centro, vicino agli alberghi e ai ristoranti. ' +
      'Puoi comprare il biglietto alla {{biglietteria}}, alle {{macchinette}} o online, sul sito di Trenitalia. ' +
      'I treni più veloci sono le {{Frecce}}: il Frecciarossa arriva a trecento chilometri all’ora, il Frecciargento a duecentocinquanta e il Frecciabianca a duecento. ' +
      "L'{{Intercity}} è più lento ma costa meno, e il {{regionale}} ferma in tutte le stazioni. C'è anche Italo, un treno privato veloce come il Frecciarossa. " +
      'Attenzione: a volte il treno è {{in ritardo}} o cambia {{binario}}, quindi controlla sempre il {{tabellone}}. ' +
      "Per alcuni treni, prima di salire devi {{convalidare}} il biglietto con l'{{obliteratrice}}. " +
      'Molte linee passano da Bologna, dove spesso devi {{cambiare treno}}. ' +
      'E per un viaggio lungo, prova il {{vagone letto}}: dormi sul treno e risparmi l’albergo!',
    vocab: {
      biglietteria: { lemma: 'la biglietteria', pos: '名詞（陰性）', zh: '售票處：可以詢問火車資訊、買票' },
      macchinette: { lemma: 'la macchinetta', pos: '名詞（陰性複數）', zh: '售票機' },
      Frecce: { lemma: 'le Frecce', pos: '名詞（陰性複數）', zh: '高速列車（相當於台灣高鐵）：Frecciarossa 紅箭、Frecciargento 銀箭、Frecciabianca 白箭' },
      Intercity: { lemma: "l'Intercity", pos: '名詞（陽性）', zh: '城際列車，相當於台灣的自強號，比高速列車慢、便宜' },
      regionale: { lemma: 'il (treno) regionale', pos: '名詞（陽性）', zh: '地區列車，相當於台灣的區間車，只有自由座' },
      'in ritardo': { lemma: 'essere in ritardo', pos: '片語', zh: '誤點；廣播：Il treno XX è in ritardo.' },
      binario: { lemma: 'il binario', pos: '名詞（陽性）', zh: '月台' },
      tabellone: { lemma: 'il tabellone', pos: '名詞（陽性）', zh: '時刻看板' },
      convalidare: { lemma: 'convalidare', pos: '動詞', zh: '（打票）使車票生效' },
      obliteratrice: { lemma: "l'obliteratrice", pos: '名詞（陰性）', zh: '蓋票機：上車前為車票蓋上日期和時間，沒蓋票會被開罰單' },
      'cambiare treno': { lemma: 'cambiare treno', pos: '片語', zh: '轉車（波隆那是鐵路樞紐）' },
      'vagone letto': { lemma: 'il vagone letto', pos: '名詞（陽性）', zh: '臥鋪車廂：省住宿費，一早抵達目的地' },
    },
    analysis: [
      { text: 'In Italia viaggiare in treno è comodo ed economico, soprattutto se compri il biglietto in anticipo.', zh: '在義大利搭火車旅行既方便又划算，尤其是提早買票的話。', note: 'in anticipo＝提早；提早買票能找到不錯的優惠。' },
      { text: 'Le stazioni sono quasi sempre in centro, vicino agli alberghi e ai ristoranti.', zh: '火車站幾乎都在市中心，附近有旅館和餐廳。' },
      { text: 'Puoi comprare il biglietto alla biglietteria, alle macchinette o online, sul sito di Trenitalia.', zh: '你可以在售票處、售票機或網路上（義大利國鐵 Trenitalia 官網）買票。' },
      { text: 'I treni più veloci sono le Frecce: il Frecciarossa arriva a trecento chilometri all’ora, il Frecciargento a duecentocinquanta e il Frecciabianca a duecento.', zh: '最快的是高速列車 Frecce：紅箭時速可達 300 公里，銀箭 250 公里，白箭 200 公里。', note: '紅箭車廂分 executive、business、premium、standard 四種等級；銀箭和白箭分頭等（1ª classe）和二等（2ª classe）。' },
      { text: "L'Intercity è più lento ma costa meno, e il regionale ferma in tutte le stazioni. C'è anche Italo, un treno privato veloce come il Frecciarossa.", zh: '城際列車比較慢但比較便宜，地區列車每站都停。另外還有私鐵 Italo，和紅箭一樣快。', note: 'Italo 是法拉利公司創立的私鐵，價位有時更便宜，但只往來熱門觀光城市。' },
      { text: 'Attenzione: a volte il treno è in ritardo o cambia binario, quindi controlla sempre il tabellone.', zh: '注意：火車有時會誤點或更換月台，所以要隨時看時刻看板。' },
      { text: "Per alcuni treni, prima di salire devi convalidare il biglietto con l'obliteratrice.", zh: '有些車票上車前要用蓋票機打票。', note: '講義：若沒蓋票直接上車，查票人員會開罰單。高速列車的車票已有日期和時間，不需要打票。' },
      { text: 'Molte linee passano da Bologna, dove spesso devi cambiare treno.', zh: '很多路線經過波隆那，常常要在那裡轉車。', note: '波隆那地處義大利鐵路路線的中央樞紐。' },
      { text: 'E per un viaggio lungo, prova il vagone letto: dormi sul treno e risparmi l’albergo!', zh: '長途旅行可以試試臥鋪車廂：在火車上睡覺，還能省下住宿費！' },
    ],
    questions: [
      { type: 'mc', q: 'Qual è il treno più veloce?', qZh: '哪一種火車最快？', options: ['Il Frecciarossa（紅箭）', "L'Intercity（城際列車）", 'Il regionale（地區列車）'], answer: 0, explain: '紅箭時速可達 300 公里，是最快的。' },
      { type: 'tf', q: 'Il treno regionale ferma solo nelle grandi città.', qZh: '地區列車只停大城市。', answer: false, explain: '地區列車每站都停（ferma in tutte le stazioni），相當於台灣的區間車。' },
      { type: 'mc', q: 'Perché bisogna controllare il tabellone?', qZh: '為什麼要看時刻看板？', options: ['Perché il treno può essere in ritardo o cambiare binario', 'Perché il biglietto costa meno', 'Perché ci sono i ristoranti'], answer: 0, explain: '火車可能誤點，或出發前突然換月台。' },
    ],
  },
  {
    id: 'it-r13',
    level: 'A2',
    theme: '火車旅行',
    source: '講義：探索義大利文化（三條特色鐵路）',
    title: 'Tre treni panoramici',
    titleZh: '三條觀光鐵路',
    text:
      'Se ami i paesaggi, in Italia ci sono tre linee ferroviarie speciali. ' +
      'Il {{Cinque Terre Express}} viaggia sulla linea tra La Spezia e Genova e in un’ora e un quarto passa per i cinque villaggi: Riomaggiore, Manarola, Corniglia, Vernazza e Monterosso. ' +
      'Puoi scendere in un villaggio, fare una passeggiata e poi prendere il treno successivo. ' +
      'Il {{Trenino del Bernina}} collega Tirano, in Lombardia, e St. Moritz, in Svizzera. ' +
      'È il famoso {{trenino rosso}}: è il treno più alto d’Europa e attraversa le Alpi in circa due ore e mezza. Dal duemilaotto è {{patrimonio dell’umanità}}. ' +
      'Infine, il treno tra Grosseto e Siena attraversa la {{Val d’Orcia}}, in Toscana, in un’ora e mezza. ' +
      'Dal finestrino vedi colline con {{cipressi}}, vigneti, ulivi, grano e {{girasoli}}. ' +
      'Il periodo migliore? Tra la primavera e l’estate.',
    vocab: {
      'Cinque Terre Express': { lemma: 'il Cinque Terre Express', pos: '專有名詞', zh: '五漁村特快列車：行駛於世界遺產國家公園內的區域列車' },
      'Trenino del Bernina': { lemma: 'il Trenino del Bernina', pos: '專有名詞', zh: '伯爾尼納火車：連接倫巴底的蒂拉諾和瑞士的聖莫里茲' },
      'trenino rosso': { lemma: 'il trenino rosso', pos: '名詞', zh: '紅色小火車：因車廂的火焰紅色而得名' },
      'patrimonio dell’umanità': { lemma: "il patrimonio dell'umanità", pos: '名詞', zh: '世界遺產' },
      'Val d’Orcia': { lemma: "la Val d'Orcia", pos: '專有名詞', zh: '奧爾恰山谷：典型托斯卡納鄉村景緻，2002 年列入世界遺產' },
      cipressi: { lemma: 'il cipresso', pos: '名詞（陽性複數）', zh: '柏樹' },
      girasoli: { lemma: 'il girasole', pos: '名詞（陽性複數）', zh: '向日葵' },
    },
    analysis: [
      { text: 'Se ami i paesaggi, in Italia ci sono tre linee ferroviarie speciali.', zh: '如果你喜歡風景，義大利有三條特別的鐵路路線。' },
      { text: 'Il Cinque Terre Express viaggia sulla linea tra La Spezia e Genova e in un’ora e un quarto passa per i cinque villaggi: Riomaggiore, Manarola, Corniglia, Vernazza e Monterosso.', zh: '五漁村特快列車行駛在拉斯佩齊亞到熱那亞的路線上，1 小時 15 分鐘內會經過五個村莊：里奧馬焦雷、馬納羅拉、科爾尼利亞、韋爾納扎和蒙特羅索。' },
      { text: 'Puoi scendere in un villaggio, fare una passeggiata e poi prendere il treno successivo.', zh: '你可以在一個村莊下車散步，再搭下一班車前往下個村莊。' },
      { text: 'Il Trenino del Bernina collega Tirano, in Lombardia, e St. Moritz, in Svizzera.', zh: '伯爾尼納火車連接倫巴底的蒂拉諾和瑞士的聖莫里茲。' },
      { text: 'È il famoso trenino rosso: è il treno più alto d’Europa e attraversa le Alpi in circa due ore e mezza. Dal duemilaotto è patrimonio dell’umanità.', zh: '它就是有名的紅色小火車：歐洲海拔最高的列車，約 2 個半小時穿越阿爾卑斯山。2008 年列入世界遺產。', note: '講義：伯爾尼納火車也是「歐洲最慢的特快列車」。' },
      { text: 'Infine, il treno tra Grosseto e Siena attraversa la Val d’Orcia, in Toscana, in un’ora e mezza.', zh: '最後，連接格羅塞托和錫耶納的火車在 1 小時 30 分鐘內穿過托斯卡納的奧爾恰山谷。' },
      { text: 'Dal finestrino vedi colline con cipressi, vigneti, ulivi, grano e girasoli.', zh: '從車窗可以看到柏樹環繞的丘陵、葡萄園、橄欖樹、小麥和向日葵。' },
      { text: 'Il periodo migliore? Tra la primavera e l’estate.', zh: '最佳時期？春夏之間。' },
    ],
    questions: [
      { type: 'mc', q: 'Quale treno arriva in Svizzera?', qZh: '哪一班火車開到瑞士？', options: ['Il Trenino del Bernina（伯爾尼納火車）', 'Il Cinque Terre Express（五漁村特快）', 'Il treno della Val d’Orcia（奧爾恰山谷）'], answer: 0, explain: '伯爾尼納火車連接蒂拉諾和瑞士的聖莫里茲。' },
      { type: 'tf', q: 'Con il Cinque Terre Express si può scendere in un villaggio e prendere il treno successivo.', qZh: '搭五漁村特快可以在一個村莊下車，再搭下一班車。', answer: true, explain: '「Puoi scendere in un villaggio… e poi prendere il treno successivo.」' },
      { type: 'mc', q: 'Qual è il periodo migliore per la Val d’Orcia?', qZh: '奧爾恰山谷什麼時候最美？', options: ['Tra la primavera e l’estate（春夏之間）', 'In inverno（冬天）', 'In autunno（秋天）'], answer: 0, explain: '講義：春夏之間無疑是欣賞托斯卡納迷人風景的最佳時期。' },
    ],
  },
];

export const trenoVerbs = [
  {
    id: 'it-v5',
    level: 'A1',
    source: '講義：A CHE ORA PARTE IL TRENO? 核心句型',
    title: 'Alla stazione',
    titleZh: '火車站句型與詞彙',
    intro: '在火車站買票、查時間、找月台的核心句型，以及義大利火車種類和主要車站。對話「A che ora parte il treno?」在情境對話裡，有課本原音。',
    tables: [
      {
        title: '核心句型 Frasi chiave',
        headers: ['例句', '中文', '重點'],
        rows: [
          ['Vorrei un biglietto per Milano, per oggi pomeriggio.', '我想買一張今天下午去米蘭的票。', 'vorrei＋名詞／原形：比 voglio 更有禮貌'],
          ['Quanto costa il biglietto?', '車票多少錢？', ''],
          ['Solo andata, per favore.', '單程，麻煩你。', 'solo andata 單程；andata e ritorno 來回'],
          ['A che ora parte? A che ora arriva?', '幾點出發？幾點到？', '回答：Parte alle 17:28. Arriva alle 22:45.'],
          ['Da che binario parte? Parte dal binario tre.', '從幾號月台出發？從 3 號月台。', 'dal = da＋il'],
          ["C'è un cambio: devi scendere a Modena.", '要轉車：你要在摩德納下車。', 'dovere＋原形：devi scendere／aspettare／prendere'],
          ['Il viaggio dura cinque ore e diciassette minuti.', '行程 5 小時 17 分鐘。', 'durare 持續'],
          ['Il treno è in ritardo.', '火車誤點了。', '車站廣播常聽到'],
          ['Sempre dritto! Gira a destra! Gira a sinistra!', '一直走！右轉！左轉！', '問路必學句型'],
        ],
      },
      {
        title: '火車站詞彙 Vocabolario della stazione',
        headers: ['Italiano', '中文'],
        rows: [
          ['la biglietteria', '售票處'],
          ['la macchinetta', '售票機'],
          ['il biglietto', '車票'],
          ['solo andata', '單程'],
          ['andata e ritorno', '來回'],
          ['il binario', '月台'],
          ['il tabellone', '時刻看板'],
          ["l'obliteratrice", '蓋票機'],
          ['il cambio', '轉乘'],
          ['cambiare treno', '轉車'],
          ['partire da', '從……出發'],
          ['arrivare a', '抵達……'],
          ['in ritardo', '誤點'],
          ['il posto finestrino', '靠窗的位子'],
          ['il posto corridoio', '靠走道的位子'],
          ['il vagone letto', '臥鋪車廂'],
          ['davanti', '前面'],
          ['dietro', '後面'],
          ['accanto a', '旁邊'],
          ['di fronte a', '對面'],
          ['vicino a', '附近'],
        ],
      },
      {
        title: '義大利火車類別 Tipi di treno',
        headers: ['Italiano', '中文', '說明'],
        rows: [
          ['il Frecciarossa', '紅箭列車', '時速可達 300 公里；車廂分 executive、business、premium、standard；有餐車、免費 Wi-Fi'],
          ['il Frecciargento', '銀箭列車', '時速可達 250 公里；分頭等（1ª classe）和二等（2ª classe）'],
          ['il Frecciabianca', '白箭列車', '時速可達 200 公里；分頭等和二等'],
          ["l'Intercity", '城際列車', '相當於台灣的自強號，比高速列車慢、便宜'],
          ['il Regionale', '地區列車', '相當於台灣的區間車，只有自由座'],
          ['il Regionale Veloce', '快速地區列車', '停靠站比一般地區列車少'],
          ["l'Espresso", '快車', ''],
          ["l'Eurocity", '歐洲城際列車', '跨國列車'],
          ['Italo', '義大利私鐵', '法拉利公司創立，和紅箭一樣快，只往來熱門觀光城市'],
        ],
      },
      {
        title: '義大利鐵路主要車站',
        headers: ['Italiano', '中文'],
        rows: [
          ['Milano Centrale', '米蘭中央火車站'],
          ['Torino Porta Nuova', '杜林新門火車站'],
          ['Venezia Santa Lucia', '威尼斯聖路濟亞火車站'],
          ['Trieste Centrale', '第里雅斯特中央火車站'],
          ['Genova Brignole', '熱那亞布里尼奧里火車站'],
          ['Bologna Centrale', '波隆那中央火車站'],
          ['Firenze Santa Maria Novella', '佛羅倫斯新聖母瑪利亞火車站'],
          ['Roma Termini', '羅馬特米尼火車站'],
          ['Napoli Centrale', '拿坡里中央火車站'],
          ['Bari Centrale', '巴里中央火車站'],
          ['Palermo Centrale', '巴勒莫中央火車站'],
        ],
      },
    ],
  },
];

export const trenoExercises = [
  { id: 'it-tr-e1', level: 'A1', type: 'conjugation', sentence: '___ un biglietto per Milano, per oggi pomeriggio.', verb: 'volere，禮貌說法', answers: ['vorrei'], explain: 'vorrei（我想要）比 voglio 更有禮貌，在車站、商店、餐廳常用。' },
  { id: 'it-tr-e2', level: 'A1', type: 'choice', prompt: '___ costa il biglietto?', options: ['Quanto', 'Quanti', 'Quale'], answer: 0, explain: '問價錢：Quanto costa…?' },
  { id: 'it-tr-e3', level: 'A1', type: 'conjugation', sentence: 'Da che binario parte? — Parte ___ binario 3.', verb: 'da＋il', answers: ['dal'], explain: 'dal = da＋il：Parte dal binario 3.' },
  { id: 'it-tr-e4', level: 'A1', type: 'conjugation', sentence: "C'è un cambio: ___ scendere a Modena.", verb: 'dovere，tu', answers: ['devi'], explain: 'dovere＋原形：devi scendere／aspettare／prendere。' },
  { id: 'it-tr-e5', level: 'A1', type: 'choice', prompt: '「單程票」是：', options: ['il biglietto solo andata', 'il biglietto andata e ritorno', 'il binario'], answer: 0, explain: 'solo andata 單程；andata e ritorno 來回；binario 是月台。' },
  { id: 'it-tr-e6', level: 'A1', type: 'choice', prompt: '廣播說「Il treno è in ritardo.」意思是：', options: ['火車誤點了。', '火車換月台了。', '火車已經開走了。'], answer: 0, explain: 'in ritardo＝誤點。換月台時要看 tabellone（時刻看板）。' },
  { id: 'it-tr-e7', level: 'A1', type: 'choice', prompt: '想坐靠窗的位子：', options: ['il posto finestrino', 'il posto corridoio', 'il vagone letto'], answer: 0, explain: 'finestrino 靠窗；corridoio 靠走道；vagone letto 臥鋪車廂。' },
  { id: 'it-tr-e8', level: 'A1', type: 'choice', prompt: '「Gira a destra!」的意思是：', options: ['右轉！', '左轉！', '一直走！'], answer: 0, explain: 'Gira a destra 右轉；Gira a sinistra 左轉；Sempre dritto 一直走。' },
  { id: 'it-tr-e9', level: 'A1', type: 'choice', prompt: '「di fronte a」的意思是：', options: ['對面', '旁邊', '後面'], answer: 0, explain: 'di fronte a 對面；accanto a 旁邊；dietro 後面；davanti 前面；vicino a 附近。' },
  { id: 'it-tr-e10', level: 'A1', type: 'reorder', words: ['A', 'che', 'ora', 'arriva', 'il', 'treno?'], zh: '火車幾點到？', explain: '問時間：A che ora…? 回答：Arriva alle 22:45.' },
  { id: 'it-tr-e11', level: 'A2', type: 'choice', prompt: '哪一種火車最快？', options: ['Frecciarossa', 'Frecciabianca', 'Regionale'], answer: 0, explain: '紅箭 300 km/h > 銀箭 250 > 白箭 200；Regionale 是區間車。' },
];
