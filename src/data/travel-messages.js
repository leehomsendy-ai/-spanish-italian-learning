/**
 * 課本聽力 PISTA 16-1、16-2、17、31、35、39、43、47（車站、機場的短廣播與對話），西義對照
 *   an6 八段聽力原文、ad3 延伸對話（售票處＋誤點，自編，句型取自這八段）
 * 西文 an6 為錄音逐字稿；義文是對應的說法。數字、時間寫成文字方便朗讀，中文用數字。
 * 由 announcements.js、monologues.js 併入網站；an6 的句子也列在動詞表 es-v-an／it-v-an。
 */

const line = (speaker) => (text, zh) => ({ speaker, text, zh });
const qa = (q, a, zh) => ({ q, a, zh });
const SOURCE = '課本聽力 PISTA 16–47';

// [說話者（西／義）, 西文, 義文, 中文]
const V = ['Viajera', 'Viaggiatrice'];
const M = ['Megafonía', 'Altoparlante'];
const E = ['Empleado', 'Impiegato'];
const MESSAGES = [
  [V, 'Buenos días. Por favor, dos billetes de ida y vuelta a Salamanca. ¿Cuánto cuestan?', 'Buongiorno. Due biglietti di andata e ritorno per Salamanca, per favore. Quanto costano?', '早安。麻煩給我兩張到薩拉曼卡的來回票。請問多少錢？'],
  [M, 'El tren de Málaga con salida a las dieciséis treinta está en vía dos.', 'Il treno di Malaga con partenza alle sedici e trenta è al binario due.', '16:30 發車的馬拉加列車停在第 2 月台。'],
  [M, 'Próxima estación: Ciudad de Málaga. Llegada en diez minutos.', 'Prossima stazione: Città di Malaga. Arrivo tra dieci minuti.', '下一站：馬拉加市。10 分鐘後抵達。'],
  [M, 'Las personas del avión de París pueden coger sus maletas en la sala seis del aeropuerto. Gracias.', "Le persone dell'aereo da Parigi possono ritirare le valigie nella sala sei dell'aeroporto. Grazie.", '搭乘巴黎班機的旅客，可以在機場 6 號廳領取行李。謝謝。'],
  [M, 'Buenas tardes. Este tren, con parada en Guadalajara y Zaragoza, tiene su hora de llegada a las ocho de la tarde. Gracias.', "Buonasera. Questo treno, con fermata a Guadalajara e Saragozza, ha l'orario di arrivo alle otto di sera. Grazie.", '午安。本列車停靠瓜達拉哈拉和薩拉戈薩，抵達時間為晚上 8 點。謝謝。'],
  [M, 'El avión de Málaga, con salida a las dieciséis treinta, tiene un problema y va a salir más tarde, a las diecisiete treinta. Sentimos las molestias.', "L'aereo di Malaga, con partenza alle sedici e trenta, ha un problema e partirà più tardi, alle diciassette e trenta. Ci scusiamo per il disagio.", '原定 16:30 起飛的馬拉加班機發生問題，將延後到 17:30 起飛。造成不便，敬請見諒。'],
  [M, 'Buenos días. El autobús a Barcelona va a salir media hora más tarde por problemas técnicos. Perdón por el retraso.', "Buongiorno. L'autobus per Barcellona partirà mezz'ora più tardi per problemi tecnici. Scusate il ritardo.", '早安。開往巴塞隆納的巴士因技術問題，將延後半小時發車。誤點之處，敬請見諒。'],
  [E, 'Oiga, perdone, ¿va a tomar el avión a Washington? ¿Puedo ver antes su pasaporte, por favor?', "Scusi, deve prendere l'aereo per Washington? Posso vedere prima il suo passaporto, per favore?", '不好意思，請問您要搭飛往華盛頓的班機嗎？可以先讓我看一下您的護照嗎？'],
];
const pick = (i) => MESSAGES.map(([who, es, it, zh]) => ({ speaker: who[i], text: [es, it][i], zh }));

/** 給動詞表用：[西文, 義文, 中文] */
export const MESSAGE_ROWS = MESSAGES.map(([, es, it, zh]) => [es, it, zh]);

const es = { v: line(V[0]), e: line(E[0]), m: line(M[0]) };
const it = { v: line(V[1]), e: line(E[1]), m: line(M[1]) };

export const messageDialogues = {
  es: [
    {
      id: 'es-an6',
      level: 'A1',
      source: SOURCE,
      title: 'Ocho mensajes: estación y aeropuerto',
      titleZh: '課本聽力：車站、機場 8 段短訊息',
      scene: '廣播',
      note: '每一句是一段獨立的錄音，依序是 PISTA 16-1、16-2、17、31、35、39、43、47。先遮住翻譯，聽地點、時間和發生什麼事。重點：ir a＋原形（va a salir 將要出發）、poder＋原形（pueden coger 可以領取）。「a Salamanca」和「con parada en」錄音較不清楚，是依文意判斷的。coger 在許多拉丁美洲國家是粗話，改說 recoger 或 tomar。',
      lines: pick(0),
      questions: [
        qa('¿Cuántos billetes quiere la viajera?', 'Quiere dos billetes de ida y vuelta.', '她要 2 張來回票。'),
        qa('¿En qué vía está el tren de Málaga?', 'Está en la vía dos.', '在第 2 月台。'),
        qa('¿Cuándo llega el tren a Ciudad de Málaga?', 'Llega en diez minutos.', '10 分鐘後抵達。'),
        qa('¿Dónde están las maletas del avión de París?', 'Están en la sala seis del aeropuerto.', '在機場 6 號廳。'),
        qa('¿En qué ciudades para el tren?', 'Para en Guadalajara y Zaragoza.', '停靠瓜達拉哈拉和薩拉戈薩。'),
        qa('¿A qué hora va a salir el avión de Málaga?', 'Va a salir a las diecisiete treinta.', '將於 17:30 起飛。'),
        qa('¿Por qué sale más tarde el autobús a Barcelona?', 'Sale más tarde por problemas técnicos.', '因為技術問題而延後。'),
        qa('¿Qué documento quiere ver el empleado?', 'Quiere ver el pasaporte.', '他要看護照。'),
      ],
    },
    {
      id: 'es-ad3',
      level: 'A1',
      source: SOURCE,
      title: 'Dos billetes a Salamanca',
      titleZh: '車站對話：買來回票，火車誤點',
      scene: '火車站',
      note: '延伸對話（自編），把聽力裡的買票、誤點和道歉句型連成一段。複數用 ¿Cuánto cuestan?，單數用 ¿Cuánto cuesta?',
      lines: [
        es.v(MESSAGES[0][1], MESSAGES[0][3]),
        es.e('Cuestan cuarenta y seis euros. ¿Para cuándo?', '一共 46 歐元。要什麼時候的？'),
        es.v('Para hoy, por favor. ¿A qué hora sale el próximo tren?', '今天的，麻煩您。下一班火車幾點出發？'),
        es.e('Sale a las dieciséis treinta, de la vía dos.', '16:30 從第 2 月台出發。'),
        es.v('¿Puedo pagar con tarjeta?', '可以刷卡嗎？'),
        es.e('Sí, claro. Aquí tiene sus billetes.', '當然可以。這是您的車票。'),
        es.m('Atención, por favor. El tren a Salamanca va a salir media hora más tarde por problemas técnicos. Perdón por el retraso.', '請注意。開往薩拉曼卡的列車因技術問題，將延後半小時發車。誤點之處，敬請見諒。'),
        es.v('Perdone, entonces, ¿a qué hora va a salir el tren?', '不好意思，那火車幾點會出發？'),
        es.e('Va a salir a las diecisiete horas. Sentimos las molestias.', '17:00 出發。造成不便，敬請見諒。'),
        es.v('No pasa nada. Muchas gracias.', '沒關係。非常謝謝。'),
      ],
      questions: [
        qa('¿Adónde va la viajera?', 'Va a Salamanca.', '她要去薩拉曼卡。'),
        qa('¿Cuánto cuestan los billetes?', 'Cuestan cuarenta y seis euros.', '一共 46 歐元。'),
        qa('¿Cómo paga la viajera?', 'Paga con tarjeta.', '她刷卡付款。'),
        qa('¿Cuánto retraso lleva el tren?', 'Lleva media hora de retraso.', '誤點半小時。'),
        qa('¿A qué hora va a salir el tren?', 'Va a salir a las diecisiete horas.', '17:00 出發。'),
      ],
    },
  ],
  it: [
    {
      id: 'it-an6',
      level: 'A1',
      source: SOURCE,
      title: 'Otto messaggi: stazione e aeroporto',
      titleZh: '課本聽力：車站、機場 8 段短訊息（義文版）',
      scene: '廣播',
      note: '和西文版逐句對照，每一句是一段獨立的訊息。西文 va a salir（將要出發）義文用未來式 partirà；西文 en diez minutos（10 分鐘後）義文說 tra dieci minuti。',
      lines: pick(1),
      questions: [
        qa('Quanti biglietti vuole la viaggiatrice?', 'Vuole due biglietti di andata e ritorno.', '她要 2 張來回票。'),
        qa("A che binario è il treno di Malaga?", 'È al binario due.', '在 2 號月台。'),
        qa('Quando arriva il treno a Malaga?', 'Arriva tra dieci minuti.', '10 分鐘後抵達。'),
        qa("Dove sono le valigie dell'aereo da Parigi?", "Sono nella sala sei dell'aeroporto.", '在機場 6 號廳。'),
        qa('In quali città ferma il treno?', 'Ferma a Guadalajara e a Saragozza.', '停靠瓜達拉哈拉和薩拉戈薩。'),
        qa("A che ora partirà l'aereo di Malaga?", 'Partirà alle diciassette e trenta.', '將於 17:30 起飛。'),
        qa("Perché l'autobus per Barcellona parte più tardi?", 'Parte più tardi per problemi tecnici.', '因為技術問題而延後。'),
        qa("Quale documento vuole vedere l'impiegato?", 'Vuole vedere il passaporto.', '他要看護照。'),
      ],
    },
    {
      id: 'it-ad3',
      level: 'A1',
      source: SOURCE,
      title: 'Due biglietti per Salamanca',
      titleZh: '車站對話：買來回票，火車誤點',
      scene: '火車站',
      note: '和西文版逐句對照（自編延伸對話）。複數用 Quanto costano?，單數用 Quanto costa?',
      lines: [
        it.v(MESSAGES[0][2], MESSAGES[0][3]),
        it.e('Costano quarantasei euro. Per quando?', '一共 46 歐元。要什麼時候的？'),
        it.v('Per oggi, per favore. A che ora parte il prossimo treno?', '今天的，麻煩您。下一班火車幾點出發？'),
        it.e('Parte alle sedici e trenta, dal binario due.', '16:30 從 2 號月台出發。'),
        it.v('Posso pagare con la carta?', '可以刷卡嗎？'),
        it.e('Sì, certo. Ecco i suoi biglietti.', '當然可以。這是您的車票。'),
        it.m("Attenzione, prego. Il treno per Salamanca partirà mezz'ora più tardi per problemi tecnici. Scusate il ritardo.", '請注意。開往薩拉曼卡的列車因技術問題，將延後半小時發車。誤點之處，敬請見諒。'),
        it.v('Scusi, allora a che ora partirà il treno?', '不好意思，那火車幾點會出發？'),
        it.e('Partirà alle diciassette. Ci scusiamo per il disagio.', '17:00 出發。造成不便，敬請見諒。'),
        it.v('Non fa niente. Grazie mille.', '沒關係。非常謝謝。'),
      ],
      questions: [
        qa('Dove va la viaggiatrice?', 'Va a Salamanca.', '她要去薩拉曼卡。'),
        qa('Quanto costano i biglietti?', 'Costano quarantasei euro.', '一共 46 歐元。'),
        qa('Come paga la viaggiatrice?', 'Paga con la carta.', '她刷卡付款。'),
        qa('Quanto ritardo ha il treno?', "Ha mezz'ora di ritardo.", '誤點半小時。'),
        qa('A che ora partirà il treno?', 'Partirà alle diciassette.', '17:00 出發。'),
      ],
    },
  ],
};

export const messageMonologues = {
  'es-ad3': {
    speaker: 'Viajera',
    voice: 'F',
    lines: [
      { text: 'Hoy voy a Salamanca en tren.', zh: '今天我搭火車去薩拉曼卡。' },
      { text: 'Compro dos billetes de ida y vuelta y pago con tarjeta.', zh: '我買 2 張來回票，刷卡付款。' },
      { text: 'Los billetes cuestan cuarenta y seis euros.', zh: '車票一共 46 歐元。' },
      { text: 'El tren va a salir media hora más tarde por problemas técnicos.', zh: '火車因技術問題，將延後半小時出發。' },
      { text: 'Va a salir a las diecisiete horas, de la vía dos.', zh: '17:00 從第 2 月台出發。' },
    ],
  },
  'it-ad3': {
    speaker: 'Viaggiatrice',
    voice: 'F',
    lines: [
      { text: 'Oggi vado a Salamanca in treno.', zh: '今天我搭火車去薩拉曼卡。' },
      { text: 'Compro due biglietti di andata e ritorno e pago con la carta.', zh: '我買 2 張來回票，刷卡付款。' },
      { text: 'I biglietti costano quarantasei euro.', zh: '車票一共 46 歐元。' },
      { text: "Il treno partirà mezz'ora più tardi per problemi tecnici.", zh: '火車因技術問題，將延後半小時出發。' },
      { text: 'Partirà alle diciassette, dal binario due.', zh: '17:00 從 2 號月台出發。' },
    ],
  },
};

export const messageVocab = {
  'es-an6': [
    ['聽力單字 Vocabulario', [
      ['el billete de ida y vuelta', '來回票（單程票：el billete de ida）'],
      ['la parada', '停靠站'],
      ['la maleta', '行李箱'],
      ['la sala', '廳、室'],
      ['media hora más tarde', '晚半小時'],
      ['el problema técnico', '技術問題（problema 是陽性）'],
      ['la molestia', '不便、打擾'],
    ]],
    ['叫人、道歉 Disculpas', [
      ['Oiga, perdone.', '不好意思（叫住人，尊稱）'],
      ['Sentimos las molestias.', '造成不便，敬請見諒。'],
      ['Perdón por el retraso.', '抱歉誤點。'],
    ]],
  ],
  'es-ad3': [
    ['買票實用句 En la taquilla', [
      ['¿Cuánto cuesta?', '多少錢？（單數）'],
      ['¿Cuánto cuestan?', '多少錢？（複數）'],
      ['¿Puedo pagar con tarjeta?', '可以刷卡嗎？'],
      ['No pasa nada.', '沒關係。'],
    ]],
  ],
  'it-an6': [
    ['聽力單字 Vocabolario', [
      ['il biglietto di andata e ritorno', '來回票（單程票：il biglietto di sola andata）'],
      ['la fermata', '停靠站'],
      ['la valigia', '行李箱'],
      ['la sala', '廳、室'],
      ["mezz'ora più tardi", '晚半小時'],
      ['il problema tecnico', '技術問題（problema 是陽性）'],
      ['il disagio', '不便'],
    ]],
    ['叫人、道歉 Scuse', [
      ['Scusi.', '不好意思（叫住人，尊稱）'],
      ['Ci scusiamo per il disagio.', '造成不便，敬請見諒。'],
      ['Scusate il ritardo.', '抱歉誤點。'],
    ]],
  ],
  'it-ad3': [
    ['買票實用句 In biglietteria', [
      ['Quanto costa?', '多少錢？（單數）'],
      ['Quanto costano?', '多少錢？（複數）'],
      ['Posso pagare con la carta?', '可以刷卡嗎？'],
      ['Non fa niente.', '沒關係。'],
    ]],
  ],
};

export const messageExercises = {
  es: [
    { id: 'es-an-e13', level: 'A1', type: 'conjugation', sentence: 'El autobús ___ a salir media hora más tarde.', verb: 'ir，él', answers: ['va'], explain: 'ir a＋原形動詞＝將要……；主詞 el autobús 是單數，用 va。' },
    { id: 'es-an-e14', level: 'A1', type: 'conjugation', sentence: 'Las personas ___ coger sus maletas en la sala seis.', verb: 'poder，ellos', answers: ['pueden'], explain: 'poder＋原形動詞＝可以……；主詞 las personas 是複數，用 pueden。' },
    { id: 'es-an-e15', level: 'A1', type: 'choice', prompt: '「dos billetes de ida y vuelta」是：', options: ['兩張來回票', '兩張單程票', '第二班車的車票'], answer: 0, explain: 'ida＝去程，vuelta＝回程；單程票是 billete de ida。' },
    { id: 'es-an-e16', level: 'A1', type: 'reorder', words: ['El', 'tren', 'está', 'en', 'vía', 'dos.'], zh: '火車停在第 2 月台。', explain: 'estar en＋地點＝在……。' },
  ],
  it: [
    { id: 'it-an-e13', level: 'A1', type: 'conjugation', sentence: "L'autobus ___ mezz'ora più tardi.", verb: 'partire，未來式，lui', answers: ['partirà'], explain: 'partire 的未來式第三人稱單數是 partirà，重音在最後。' },
    { id: 'it-an-e14', level: 'A1', type: 'conjugation', sentence: 'Le persone ___ ritirare le valigie nella sala sei.', verb: 'potere，loro', answers: ['possono'], explain: 'potere＋原形動詞＝可以……；主詞 le persone 是複數，用 possono。' },
    { id: 'it-an-e15', level: 'A1', type: 'choice', prompt: '「due biglietti di andata e ritorno」是：', options: ['兩張來回票', '兩張單程票', '第二班車的車票'], answer: 0, explain: 'andata＝去程，ritorno＝回程；單程票是 biglietto di sola andata。' },
    { id: 'it-an-e16', level: 'A1', type: 'reorder', words: ['Il', 'treno', 'è', 'al', 'binario', 'due.'], zh: '火車停在 2 號月台。', explain: 'essere al binario…＝在……月台。' },
  ],
};
