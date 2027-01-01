/**
 * 機場與火車站廣播（西班牙文 Megafonía／義大利文 Annunci）
 * 每段是一位廣播員的多則廣播：一則一行，翻譯預設隱藏，適合當聽力練習。
 * 數字、時間都寫成文字，方便朗讀；班次、月台、登機門是虛構的練習用內容。
 * 第二組（講義「機場、車站廣播」＋相關對話）在 travel-announcements.js，這裡一起匯出。
 */

import { travelDialogues, travelExercises, travelVocab } from './travel-announcements.js';
import { messageDialogues, messageExercises, messageVocab } from './travel-messages.js';

export const announcementDialogues = {
  es: [
    {
      id: 'es-an1',
      level: 'A2',
      title: 'Megafonía en la estación de tren',
      titleZh: '火車站廣播',
      scene: '廣播',
      note: '先遮住翻譯只聽廣播，抓出「哪班車（destino／procedente de）、幾點、哪個軌道（vía）、誤點多久（retraso）」。',
      lines: [
        { speaker: 'Megafonía', text: 'El tren AVE con destino Barcelona Sants, con salida a las diez y cuarto, está situado en la vía seis.', zh: '開往巴塞隆納 Sants 站、10:15 出發的 AVE 高鐵，停在 6 號軌道。' },
        { speaker: 'Megafonía', text: 'El tren Alvia procedente de Málaga efectuará su entrada por la vía tres. Por su seguridad, no rebasen la línea amarilla.', zh: '從馬拉加開來的 Alvia 列車即將進入 3 號軌道。為了您的安全，請勿越過黃線。' },
        { speaker: 'Megafonía', text: 'Atención, por favor: el tren con destino Toledo circula con un retraso aproximado de quince minutos. Disculpen las molestias.', zh: '請注意：開往托雷多的列車預計誤點約 15 分鐘。造成不便，敬請見諒。' },
        { speaker: 'Megafonía', text: 'Se informa a los señores viajeros que el tren con destino Sevilla saldrá por la vía ocho, y no por la vía dos como estaba previsto.', zh: '通知各位旅客：開往塞維亞的列車改由 8 號軌道發車，不是原定的 2 號。' },
        { speaker: 'Megafonía', text: 'Último aviso: el tren con destino Valencia va a efectuar su salida. Señores viajeros, suban al tren.', zh: '最後通知：開往瓦倫西亞的列車即將發車。各位旅客，請上車。' },
        { speaker: 'Megafonía', text: 'Les recordamos que está prohibido fumar en toda la estación. Gracias por su colaboración.', zh: '提醒您，整個車站內禁止吸菸。謝謝您的配合。' },
      ],
      questions: [
        { q: '¿De qué vía sale el AVE con destino Barcelona?', a: 'Sale de la vía seis.', zh: '從 6 號軌道發車。' },
        { q: '¿De dónde viene el tren Alvia?', a: 'Viene de Málaga.', zh: '從馬拉加開來。' },
        { q: '¿Cuánto retraso tiene el tren a Toledo?', a: 'Tiene un retraso de unos quince minutos.', zh: '誤點約 15 分鐘。' },
        { q: '¿Por qué vía sale ahora el tren a Sevilla?', a: 'Sale por la vía ocho.', zh: '改由 8 號軌道發車。' },
        { q: '¿Qué está prohibido en la estación?', a: 'Está prohibido fumar.', zh: '禁止吸菸。' },
      ],
    },
    {
      id: 'es-an2',
      level: 'A2',
      title: 'Megafonía en el aeropuerto',
      titleZh: '機場廣播',
      scene: '廣播',
      note: '機場廣播的關鍵字：vuelo（班機）、puerta de embarque（登機門）、última llamada（最後登機）、retraso／cancelado（延誤／取消）、cinta（行李轉盤）。',
      lines: [
        { speaker: 'Megafonía', text: 'Iberia anuncia la salida de su vuelo con destino Roma. Señores pasajeros, embarquen por la puerta B veintitrés.', zh: '伊比利航空宣布飛往羅馬的班機即將起飛。各位旅客，請由 B23 登機門登機。' },
        { speaker: 'Megafonía', text: 'Última llamada para los pasajeros del vuelo con destino Taipéi. Embarquen inmediatamente por la puerta C doce.', zh: '飛往台北班機的最後登機廣播。請立即由 C12 登機門登機。' },
        { speaker: 'Megafonía', text: 'El vuelo procedente de París llegará con un retraso de cuarenta minutos.', zh: '從巴黎飛來的班機將延遲 40 分鐘抵達。' },
        { speaker: 'Megafonía', text: 'Les informamos de que el vuelo con destino Londres ha sido cancelado. Diríjanse al mostrador de Iberia.', zh: '通知您：飛往倫敦的班機已取消。請前往伊比利航空櫃台。' },
        { speaker: 'Megafonía', text: 'Los pasajeros del vuelo procedente de Madrid pueden recoger su equipaje en la cinta número cinco.', zh: '從馬德里飛來的旅客，請到 5 號行李轉盤領取行李。' },
        { speaker: 'Megafonía', text: 'Se ruega a la pasajera Ana López que se presente en el mostrador de información.', zh: '請旅客 Ana López 到服務台。' },
        { speaker: 'Megafonía', text: 'Por motivos de seguridad, no dejen su equipaje desatendido.', zh: '基於安全考量，請勿將行李放著無人看管。' },
      ],
      questions: [
        { q: '¿Por qué puerta embarcan los pasajeros del vuelo a Roma?', a: 'Embarcan por la puerta B veintitrés.', zh: '由 B23 登機門登機。' },
        { q: '¿Para qué vuelo es la última llamada?', a: 'Para el vuelo con destino Taipéi.', zh: '飛往台北的班機。' },
        { q: '¿Cuánto retraso tiene el vuelo de París?', a: 'Tiene un retraso de cuarenta minutos.', zh: '延誤 40 分鐘。' },
        { q: '¿Qué pasa con el vuelo a Londres?', a: 'Ha sido cancelado.', zh: '已取消。' },
        { q: '¿Dónde recogen el equipaje los pasajeros de Madrid?', a: 'En la cinta número cinco.', zh: '在 5 號行李轉盤。' },
      ],
    },
    ...travelDialogues.es,
    ...messageDialogues.es,
  ],
  it: [
    {
      id: 'it-an1',
      level: 'A2',
      title: 'Annunci in stazione',
      titleZh: '火車站廣播',
      scene: '廣播',
      note: '先遮住翻譯只聽廣播，抓出「哪班車（per／proveniente da）、幾點、哪個月台（binario）、誤點多久（ritardo）」。in partenza＝即將出發；in arrivo＝即將進站。',
      lines: [
        { speaker: 'Altoparlante', text: 'Il treno Frecciarossa delle ore dieci e venti per Napoli Centrale è in partenza dal binario dodici.', zh: '10:20 開往拿坡里中央車站的紅箭列車，即將從 12 號月台出發。' },
        { speaker: 'Altoparlante', text: 'Il treno regionale proveniente da Firenze è in arrivo al binario tre. Attenzione! Allontanarsi dalla linea gialla.', zh: '從佛羅倫斯開來的地區列車即將進入 3 號月台。注意！請遠離黃線。' },
        { speaker: 'Altoparlante', text: 'Il treno Intercity per Bari viaggia con un ritardo previsto di quindici minuti. Ci scusiamo per il disagio.', zh: '開往巴里的城際列車預計誤點 15 分鐘。造成不便，敬請見諒。' },
        { speaker: 'Altoparlante', text: 'Attenzione: il treno per Venezia Santa Lucia partirà dal binario otto, anziché dal binario due.', zh: '請注意：開往威尼斯聖路濟亞站的列車改由 8 號月台出發，而不是 2 號月台。' },
        { speaker: 'Altoparlante', text: 'Il treno regionale per Milano è stato soppresso. I signori viaggiatori possono prendere il treno successivo.', zh: '開往米蘭的地區列車已停駛。各位旅客可以搭下一班車。' },
        { speaker: 'Altoparlante', text: 'Si ricorda ai signori viaggiatori di convalidare il biglietto prima di salire sul treno.', zh: '提醒各位旅客，上車前請先打票。' },
      ],
      questions: [
        { q: 'Da che binario parte il Frecciarossa per Napoli?', a: 'Parte dal binario dodici.', zh: '從 12 號月台出發。' },
        { q: 'Da dove arriva il treno regionale al binario tre?', a: 'Arriva da Firenze.', zh: '從佛羅倫斯開來。' },
        { q: "Quanti minuti di ritardo ha l'Intercity per Bari?", a: 'Ha un ritardo di quindici minuti.', zh: '誤點 15 分鐘。' },
        { q: 'Da che binario parte il treno per Venezia?', a: 'Parte dal binario otto.', zh: '改由 8 號月台出發。' },
        { q: 'Che cosa bisogna fare prima di salire sul treno?', a: 'Bisogna convalidare il biglietto.', zh: '要先打票。' },
      ],
    },
    {
      id: 'it-an2',
      level: 'A2',
      title: 'Annunci in aeroporto',
      titleZh: '機場廣播',
      scene: '廣播',
      note: '機場廣播的關鍵字：volo（班機）、uscita／imbarco（登機門／登機）、ultima chiamata（最後登機）、in ritardo／cancellato（延誤／取消）、nastro（行李轉盤）。I passeggeri sono pregati di…＝敬請旅客……',
      lines: [
        { speaker: 'Altoparlante', text: "ITA Airways annuncia la partenza del volo per Parigi. I signori passeggeri sono pregati di recarsi all'uscita B dodici.", zh: 'ITA 航空宣布飛往巴黎的班機即將出發。請各位旅客前往 B12 登機門。' },
        { speaker: 'Altoparlante', text: "Ultima chiamata per il volo per Taipei. I passeggeri sono pregati di recarsi immediatamente all'imbarco, uscita C cinque.", zh: '飛往台北班機的最後登機廣播。請旅客立即前往 C5 登機門登機。' },
        { speaker: 'Altoparlante', text: 'Il volo proveniente da Madrid è in ritardo di quaranta minuti.', zh: '從馬德里飛來的班機延誤 40 分鐘。' },
        { speaker: 'Altoparlante', text: 'Il volo per Londra è stato cancellato. I passeggeri sono pregati di rivolgersi al banco informazioni.', zh: '飛往倫敦的班機已取消。請旅客洽詢服務台。' },
        { speaker: 'Altoparlante', text: 'I bagagli del volo proveniente da Roma sono disponibili al nastro numero quattro.', zh: '從羅馬飛來的班機，行李請到 4 號轉盤領取。' },
        { speaker: 'Altoparlante', text: 'Si ricorda ai signori passeggeri di non lasciare i bagagli incustoditi.', zh: '提醒各位旅客，請勿將行李放著無人看管。' },
      ],
      questions: [
        { q: "A quale uscita devono andare i passeggeri per Parigi?", a: "Devono andare all'uscita B dodici.", zh: '要去 B12 登機門。' },
        { q: "Per quale volo è l'ultima chiamata?", a: 'Per il volo per Taipei.', zh: '飛往台北的班機。' },
        { q: 'Di quanti minuti è in ritardo il volo da Madrid?', a: 'È in ritardo di quaranta minuti.', zh: '延誤 40 分鐘。' },
        { q: 'Che cosa è successo al volo per Londra?', a: 'È stato cancellato.', zh: '已取消。' },
        { q: 'Dove sono i bagagli del volo da Roma?', a: 'Sono al nastro numero quattro.', zh: '在 4 號行李轉盤。' },
      ],
    },
    ...travelDialogues.it,
    ...messageDialogues.it,
  ],
};

export const announcementVocab = {
  ...travelVocab,
  ...messageVocab,
  'es-an1': [
    ['火車站廣播 En la estación', [
      ['la vía / el andén', '軌道／月台'],
      ['con destino…', '開往……'],
      ['procedente de…', '從……開來'],
      ['efectuar su salida / su entrada', '發車／進站'],
      ['circula con un retraso de…', '誤點……'],
      ['No rebasen la línea amarilla.', '請勿越過黃線。'],
      ['Disculpen las molestias.', '造成不便，敬請見諒。'],
    ]],
  ],
  'es-an2': [
    ['機場廣播 En el aeropuerto', [
      ['el vuelo', '班機'],
      ['la puerta de embarque', '登機門'],
      ['Última llamada', '最後登機廣播'],
      ['embarcar', '登機'],
      ['retrasado / cancelado', '延誤／取消'],
      ['la cinta de equipaje', '行李轉盤'],
      ['el mostrador de información', '服務台'],
      ['el equipaje desatendido', '無人看管的行李'],
    ]],
  ],
  'it-an1': [
    ['火車站廣播 In stazione', [
      ['il binario', '月台'],
      ['in partenza / in arrivo', '即將出發／即將進站'],
      ['per… / proveniente da…', '開往……／從……開來'],
      ['un ritardo previsto di…', '預計誤點……'],
      ['Allontanarsi dalla linea gialla.', '請遠離黃線。'],
      ['anziché', '而不是'],
      ['soppresso', '（班次）停駛'],
      ['Ci scusiamo per il disagio.', '造成不便，敬請見諒。'],
    ]],
  ],
  'it-an2': [
    ['機場廣播 In aeroporto', [
      ['il volo', '班機'],
      ["l'uscita / l'imbarco", '登機門／登機'],
      ['Ultima chiamata', '最後登機廣播'],
      ['sono pregati di…', '敬請……'],
      ['in ritardo / cancellato', '延誤／取消'],
      ['il nastro bagagli', '行李轉盤'],
      ['il banco informazioni', '服務台'],
      ['i bagagli incustoditi', '無人看管的行李'],
    ]],
  ],
};

export const announcementExercises = {
  es: [
    { id: 'es-an-e1', level: 'A2', type: 'choice', prompt: '廣播：«El tren procedente de Málaga…» 這班車是：', options: ['從馬拉加開來的', '開往馬拉加的', '在馬拉加停駛的'], answer: 0, explain: 'procedente de＝從……來；con destino…＝開往……' },
    { id: 'es-an-e2', level: 'A2', type: 'choice', prompt: '「Última llamada」的意思是：', options: ['最後登機廣播', '班機取消', '行李轉盤'], answer: 0, explain: 'Última llamada para los pasajeros del vuelo…＝……班機的最後登機廣播。' },
    { id: 'es-an-e3', level: 'A2', type: 'conjugation', sentence: 'El vuelo con destino Londres ha sido ___.', verb: 'cancelar，過去分詞', answers: ['cancelado'], explain: 'ha sido cancelado＝已被取消（被動語態）。' },
    { id: 'es-an-e4', level: 'A2', type: 'choice', prompt: '在機場要領行李，聽到「la cinta número cinco」，要去哪裡？', options: ['5 號行李轉盤', '5 號登機門', '5 號櫃台'], answer: 0, explain: 'la cinta（de equipaje）＝行李轉盤；la puerta＝登機門；el mostrador＝櫃台。' },
    { id: 'es-an-e5', level: 'A2', type: 'choice', prompt: '「Disculpen las molestias.」的意思是：', options: ['造成不便，敬請見諒。', '請勿越過黃線。', '請上車。'], answer: 0, explain: '誤點、更改時常聽到的道歉句。' },
    { id: 'es-an-e6', level: 'A2', type: 'reorder', words: ['El', 'tren', 'circula', 'con', 'un', 'retraso', 'de', 'quince', 'minutos.'], zh: '列車誤點 15 分鐘。', explain: 'circular con un retraso de…＝誤點……' },
    ...travelExercises.es,
    ...messageExercises.es,
  ],
  it: [
    { id: 'it-an-e1', level: 'A2', type: 'choice', prompt: '廣播：«Il treno proveniente da Firenze…» 這班車是：', options: ['從佛羅倫斯開來的', '開往佛羅倫斯的', '在佛羅倫斯停駛的'], answer: 0, explain: 'proveniente da＝從……來；per…＝開往……' },
    { id: 'it-an-e2', level: 'A2', type: 'choice', prompt: '「Il treno è in partenza dal binario 12.」的意思是：', options: ['火車即將從 12 號月台出發。', '火車即將到達 12 號月台。', '火車在 12 號月台停駛。'], answer: 0, explain: 'in partenza＝即將出發；in arrivo＝即將進站。' },
    { id: 'it-an-e3', level: 'A2', type: 'conjugation', sentence: 'Il volo per Londra è stato ___.', verb: 'cancellare，過去分詞', answers: ['cancellato'], explain: 'è stato cancellato＝已被取消。火車停駛常用 soppresso。' },
    { id: 'it-an-e4', level: 'A2', type: 'choice', prompt: '「anziché dal binario due」的意思是：', options: ['而不是從 2 號月台', '也從 2 號月台', '只從 2 號月台'], answer: 0, explain: 'anziché＝而不是；換月台的廣播常用。' },
    { id: 'it-an-e5', level: 'A2', type: 'choice', prompt: '「Ultima chiamata per il volo per Taipei」是：', options: ['飛往台北班機的最後登機廣播', '從台北來的班機延誤', '台北班機取消'], answer: 0, explain: 'ultima chiamata＝最後登機廣播。' },
    { id: 'it-an-e6', level: 'A2', type: 'reorder', words: ['Il', 'treno', 'è', 'in', 'partenza', 'dal', 'binario', 'dodici.'], zh: '火車即將從 12 號月台出發。', explain: 'in partenza dal binario…＝即將從……月台出發。' },
    ...travelExercises.it,
    ...messageExercises.it,
  ],
};
