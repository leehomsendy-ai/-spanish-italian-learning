/**
 * 動詞表主題「機場、車站廣播：講義全部句子」（es-v-an／it-v-an）
 * 逐頁收錄講義「機場、車站廣播」的例句、句型、常見搭配和單字；義文是對應的說法。
 * 每列：[西文, 義文, 中文, 詞性（只有單字表有）]。例句文字與 travel-announcements.js 相同，共用同一個音檔。
 */

import { MESSAGE_ROWS } from './travel-messages.js';

const AIRPORT = [
  ['Última llamada para el vuelo I B tres cuatro cinco con destino a Madrid.', 'Ultima chiamata per il volo I B tre quattro cinco con destinazione Madrid.', '飛往馬德里的 IB 345 號班機最後登機廣播。'],
  ['Por favor, diríjanse a la puerta de embarque B doce con su tarjeta de embarque y pasaporte en mano.', "Siete pregati di recarvi all'uscita B dodici con la carta d'imbarco e il passaporto alla mano.", '請手持您的登機證與護照前往 B12 登機門。'],
  ['El vuelo con origen en Barcelona ha aterrizado.', 'Il volo proveniente da Barcellona è atterrato.', '從巴塞隆納出發的班機已經降落。'],
];

const STATION = [
  ['El tren con destino a Sevilla va a salir a las quince treinta y cinco desde la vía dos.', 'Il treno per Siviglia parte alle quindici e trentacinque dal binario due.', '開往塞維亞的列車將於 15:35 從第 2 軌道出發。'],
  ['Próxima parada: Atocha. Correspondencia con la línea uno de metro y trenes de cercanías.', 'Prossima fermata: Atocha. Corrispondenza con la linea uno della metropolitana e con i treni suburbani.', '下一站：阿托查車站。可轉乘地鐵 1 號線與近郊火車。'],
  ['Para ir a Toledo, tienen que hacer transbordo en la siguiente estación.', 'Per andare a Toledo, bisogna cambiare treno alla prossima stazione.', '要前往托雷多的旅客，必須在下一站轉乘。'],
];

const INCIDENTS = [
  ['Atención, por favor. El tren a Valencia lleva un retraso aproximado de quince minutos.', 'Attenzione, prego. Il treno per Valencia viaggia con un ritardo di circa quindici minuti.', '各位旅客請注意。開往瓦倫西亞的列車約誤點 15 分鐘。'],
  ['Debido a una avería técnica, el servicio de la línea dos está temporalmente suspendido.', 'A causa di un guasto tecnico, il servizio della linea due è temporaneamente sospeso.', '因技術故障，2 號線目前暫時停駛。'],
  ['El vuelo A F mil doscientos ha sido cancelado. Por favor, pasen por el mostrador de información.', 'Il volo A F milleduecento è stato cancellato. Siete pregati di rivolgervi al banco informazioni.', 'AF 1200 號班機已取消。請前往服務台辦理。'],
  ['Atención: cambio de vía. El tren de las dieciocho horas saldrá finalmente de la vía cinco.', 'Attenzione: cambio di binario. Il treno delle diciotto partirà dal binario cinque.', '注意：軌道變更。18:00 的列車將改由第 5 軌道發車。'],
];

const PATTERNS = [
  ['Atención, por favor.', 'Attenzione, prego.', '請注意……（開頭）'],
  ['Señores pasajeros', 'Signori passeggeri', '各位乘客……（開頭）'],
  ['El tren va a efectuar su salida.', 'Il treno è in partenza.', '列車即將發車。（ir a＋原形動詞）'],
  ['Va a llegar el tren.', 'Il treno è in arrivo.', '列車即將進站。（ir a＋原形動詞）'],
  ['con destino a Madrid', 'con destinazione Madrid', '開往／飛往馬德里（con destino a＋地點）'],
  ['procedente de Sevilla', 'proveniente da Siviglia', '來自塞維亞（procedente de＋地點，抵達）'],
  ['¡Buen viaje!', 'Buon viaggio!', '祝你旅途愉快！'],
];

const PHRASES = [
  ['Embarque por la puerta seis.', "Imbarco all'uscita sei.", '由 6 號登機門登機。'],
  ['Embarquen por la puerta seis.', "Imbarcatevi all'uscita sei.", '請由 6 號登機門登機。（動詞 embarcar）'],
  ['el número de vuelo', 'il numero del volo', '航班編號'],
  ['las conexiones', 'le coincidenze', '轉機航班'],
  ['el mostrador de facturación', 'il banco del check-in', '託運櫃台'],
  ['en el andén', 'al binario', '在月台上'],
  ['por la vía dos', 'al binario due', '由第 2 軌道'],
  ['desde la vía cuatro', 'dal binario quattro', '從第 4 軌道'],
  ['hacer transbordo', 'cambiare treno', '轉乘、換車'],
  ['Correspondencia con la línea tres.', 'Corrispondenza con la linea tre.', '可轉乘 3 號線。'],
  ['con retraso', 'in ritardo', '誤點'],
  ['Lleva veinte minutos de retraso.', 'Ha venti minuti di ritardo.', '誤點 20 分鐘。'],
  ['cancelado, cancelada', 'cancellato, cancellata', '已取消（動詞 cancelar／cancellare）'],
  ['servicio suspendido', 'servizio sospeso', '暫停服務、停駛'],
  ['por una avería técnica', 'per un guasto tecnico', '因為技術故障'],
  ['Atención, aviso importante.', 'Attenzione, avviso importante.', '請注意，重要公告。'],
  ['Escucha y escribe las horas de salida y llegada de los trenes.', 'Ascolta e scrivi gli orari di partenza e di arrivo dei treni.', '聽錄音，寫下火車的出發和抵達時間。（聽力題說明）'],
  ['Escucha y completa los datos.', 'Ascolta e completa i dati.', '聽錄音，把資料填完整。（聽力題說明）'],
];

const WORDS = [
  ['la salida', 'la partenza', '出發、出境（看板 salidas／partenze）', 'f.', 'f.'],
  ['la llegada', "l'arrivo", '抵達、入境（看板 llegadas／arrivi）', 'f.', 'm.'],
  ['el vuelo', 'il volo', '航班', 'm.', 'm.'],
  ['la escala', 'lo scalo', '轉機、中停', 'f.', 'm.'],
  ['la puerta de embarque', "l'uscita d'imbarco", '登機門', 'f.', 'f.'],
  ['la tarjeta de embarque', "la carta d'imbarco", '登機證', 'f.', 'f.'],
  ['facturar el equipaje', 'imbarcare il bagaglio', '託運行李', 'v.', 'v.'],
  ['el equipaje de mano', 'il bagaglio a mano', '隨身行李', 'm.', 'm.'],
  ['el control de seguridad', 'i controlli di sicurezza', '安檢', 'm.', 'm. 複數'],
  ['despegar', 'decollare', '起飛', 'v.', 'v.'],
  ['el despegue', 'il decollo', '起飛（名詞）', 'm.', 'm.'],
  ['aterrizar', 'atterrare', '降落', 'v.', 'v.'],
  ['el aterrizaje', "l'atterraggio", '降落（名詞）', 'm.', 'm.'],
  ['el andén', 'il binario', '月台', 'm.', 'm.'],
  ['la vía', 'il binario', '軌道、鐵道', 'f.', 'm.'],
  ['el transbordo', 'il cambio', '轉乘、換乘', 'm.', 'm.'],
  ['la correspondencia', 'la corrispondenza', '轉乘路線', 'f.', 'f.'],
  ['la próxima parada', 'la prossima fermata', '下一站', 'f.', 'f.'],
  ['el billete', 'il biglietto', '車票（拉丁美洲常用 el boleto）', 'm.', 'm.'],
  ['el tren de alta velocidad', 'il treno ad alta velocità', '高鐵（西班牙稱 AVE）', 'm.', 'm.'],
  ['el destino', 'la destinazione', '目的地', 'm.', 'f.'],
  ['el destino final', 'il capolinea', '終點站', 'm.', 'm.'],
  ['el retraso', 'il ritardo', '誤點、延誤', 'm.', 'm.'],
  ['la cancelación', 'la cancellazione', '取消', 'f.', 'f.'],
  ['la suspensión', 'la sospensione', '停駛、暫停', 'f.', 'f.'],
  ['la avería', 'il guasto', '故障', 'f.', 'm.'],
  ['la huelga', 'lo sciopero', '罷工', 'f.', 'm.'],
  ['el cambio de vía', 'il cambio di binario', '變更軌道', 'm.', 'm.'],
  ['el cambio de puerta', 'il cambio di uscita', '變更登機門', 'm.', 'm.'],
  ['el aviso', "l'avviso", '公告、通知', 'm.', 'm.'],
];

const build = (lang) => {
  const [me, other, otherName] = lang === 'es' ? [0, 1, '義文對照'] : [1, 0, '西文對照'];
  const sentences = (title, rows, note) => ({ title, stacked: true, headers: ['例句', '中文', otherName], rows: rows.map((r) => [r[me], r[2], r[other]]), note });
  return [
    {
      id: `${lang}-v-an`,
      level: 'A2',
      source: '講義「機場、車站廣播」',
      title: lang === 'es' ? 'Avisos: aeropuerto y estación' : 'Avvisi: aeroporto e stazione',
      titleZh: '機場、車站廣播：講義全部句子',
      intro:
        lang === 'es'
          ? '收錄講義的全部例句、句型、常見搭配和單字，點 🔊 逐句聽。數字寫成文字方便跟讀，中文欄用數字。完整廣播和對話在「情境對話」。'
          : '西文講義全部句子的義文說法，點 🔊 逐句聽。數字寫成文字方便跟讀，中文欄用數字。完整廣播和對話在「情境對話」。',
      tables: [
        sentences('機場廣播例句', AIRPORT, lang === 'es' ? 'diríjanse 來自 dirigirse（前往），dirigir → dirigirse。' : undefined),
        sentences('車站廣播例句', STATION, lang === 'es' ? 'el andén＝人站立的「月台」；la vía＝火車行駛的「軌道」。' : '西文分 andén（月台）和 vía（軌道），義文都說 binario。'),
        sentences('誤點與停駛廣播例句', INCIDENTS),
        sentences('課本聽力 PISTA 16–47（8 段）', MESSAGE_ROWS),
        sentences('廣播常見句型', PATTERNS),
        sentences('常見搭配與短句', PHRASES),
        {
          title: '單字與詞性',
          headers: ['單字', '詞性', '中文', otherName],
          rows: WORDS.map((w) => [w[me], w[3 + me], w[2], w[other]]),
          note: 'm.＝陽性名詞、f.＝陰性名詞、v.＝動詞。',
        },
      ],
    },
  ];
};

export const handoutVerbs = { es: build('es'), it: build('it') };
