/**
 * 動詞表：estar 的過去式（未完成過去式 estaba／簡單過去式 estuve）與過去進行式
 *   es-v8：estar 兩種過去式變化、用法比較、過去進行式、天氣句子
 * 天氣部分依使用者上傳的投影片「¿Qué tiempo hace hoy? ¿Cómo está el tiempo hoy?」：
 *   Hoy hace buen／mal tiempo、Llueve（llover）→ Está lloviendo、Nieva（nevar）→ Está nevando、
 *   Está nublado、Está soleado、Hace calor／frío／viento／sol、Hace mucho viento、
 *   Hay tormenta、Hay tifón、El clima está muy seco／húmedo。
 * 例句「Esta mañana estaba nublado, pero ahora está soleado.」來自使用者的問題
 * 「早上陰天但現在天氣晴朗，用進行式」。
 */

const ES_PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];

export const estarPastVerbs = [
  {
    id: 'es-v8',
    level: 'A2',
    source: '投影片：¿Qué tiempo hace hoy?',
    title: 'Estar en pasado',
    titleZh: 'estar 過去式＋天氣',
    intro:
      'estar 有兩種過去式。未完成過去式（estaba）描述過去的狀態、背景或「那時正在…」；簡單過去式（estuve）講一段已經結束、有明確時間範圍的事。過去進行式＝estaba＋副動詞（-ando／-iendo）。',
    tables: [
      {
        title: 'estar 的兩種過去式',
        headers: ['人稱', '未完成過去式（狀態、背景）', '簡單過去式（完成的一段時間）'],
        rows: ES_PERSONS.map((p, i) => [
          p,
          ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'][i],
          ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'][i],
        ]),
        note: 'estaba 是規則變化（-ar 動詞 → -aba）；estuve 不規則（字根 estuv-，沒有重音）。yo 和 él 的未完成過去式一樣都是 estaba，要靠主詞或上下文分辨。',
      },
      {
        title: '用法比較',
        headers: ['例句', '中文', '用哪一個？'],
        rows: [
          ['Esta mañana estaba nublado.', '今天早上是陰天。', 'estaba：描述當時的狀態'],
          ['Estuve en Madrid tres días.', '我在馬德里待了三天。', 'estuve：一段已經結束的時間'],
          ['Ayer estuve enferma todo el día.', '我昨天病了一整天。', 'estuve：有明確範圍（todo el día）'],
          ['Cuando era niña, estaba siempre en casa de mi abuela.', '我小時候總是待在外婆家。', 'estaba：過去的習慣'],
          ['¿Dónde estuviste el fin de semana?', '你週末去了哪裡？', 'estuviste：問一段完成的時間'],
        ],
        note: '口訣：看得到「起點和終點」（tres días、todo el día、el fin de semana）用 estuve；只是在描述畫面、背景用 estaba。',
      },
      {
        title: '過去進行式：estaba＋副動詞',
        headers: ['例句', '中文'],
        rows: [
          ['Yo estaba cocinando.', '我那時正在煮飯。'],
          ['¿Qué estabas haciendo?', '你那時在做什麼？'],
          ['Estábamos viendo una serie coreana.', '我們那時正在看韓劇。'],
          ['Estaba lloviendo cuando salí de casa.', '我出門的時候正在下雨。'],
          ['Cuando me llamaste, estaba conduciendo.', '你打給我的時候，我正在開車。'],
        ],
        note: '常和簡單過去式一起用：estaba＋副動詞是「背景（正在進行）」，簡單過去式是「插進來的事件」（salí、me llamaste）。',
      },
      {
        title: '投影片：¿Qué tiempo hace hoy?／¿Cómo está el tiempo hoy?',
        headers: ['西文', '中文', '結構'],
        rows: [
          ['Hoy hace buen / mal tiempo.', '今天天氣很好／很壞。', 'hacer＋名詞'],
          ['Hace calor. / Hace frío.', '很熱。／很冷。', 'hacer＋名詞'],
          ['Hace viento. / Hace sol.', '颳風。／出太陽。', 'hacer＋名詞'],
          ['Hace mucho viento.', '風很大。', 'mucho＋名詞（不用 muy）'],
          ['Llueve. → Está lloviendo.', '下雨。→ 正在下雨。', 'llover 動詞，可用進行式'],
          ['Nieva. → Está nevando.', '下雪。→ 正在下雪。', 'nevar 動詞，可用進行式'],
          ['Está nublado.', '陰天。', 'estar＋形容詞'],
          ['Está soleado.', '晴朗。', 'estar＋形容詞'],
          ['Hay tormenta. / Hay tifón.', '有暴風雨。／有颱風。', 'hay＋名詞'],
          ['El clima está muy seco / húmedo.', '天氣很乾燥／潮濕。', 'estar＋形容詞'],
          ['¿Qué tiempo hace hoy en Hsinchu?', '今天新竹天氣如何？', '問句'],
        ],
        note: '投影片上真正的進行式只有 está lloviendo、está nevando，因為 llover、nevar 是動詞。nublado、soleado 是形容詞，está nublado 只是 estar＋形容詞，不算進行式。',
      },
      {
        title: '早上陰天，但現在天氣晴朗',
        headers: ['西文', '中文', '說明'],
        rows: [
          ['Esta mañana estaba nublado, pero ahora está soleado.', '今天早上陰天，但現在天氣晴朗。', '最自然的說法：estaba（過去狀態）→ está（現在狀態）'],
          ['Esta mañana estaba nublado, pero ahora hace sol.', '今天早上陰天，但現在出太陽了。', 'hace sol 和 está soleado 意思一樣'],
          ['Esta mañana estaba nublado, pero ahora está saliendo el sol.', '今天早上陰天，但現在太陽正出來。', '一定要用進行式：salir → saliendo'],
          ['Esta mañana estaba lloviendo, pero ahora hace buen tiempo.', '今天早上在下雨，但現在天氣很好。', '過去進行式：estaba＋lloviendo'],
        ],
      },
    ],
  },
];

export const estarPastExercises = [
  { id: 'es-ep1', level: 'A2', type: 'conjugation', sentence: 'Esta mañana ___ nublado.', verb: 'estar，未完成過去式', answers: ['estaba'], explain: '描述過去的狀態（天氣背景）用未完成過去式：estaba。' },
  { id: 'es-ep2', level: 'A2', type: 'conjugation', sentence: 'Yo ___ en Madrid tres días.', verb: 'estar，簡單過去式', answers: ['estuve'], explain: '有明確範圍、已經結束（tres días）用簡單過去式：estuve。' },
  { id: 'es-ep3', level: 'A2', type: 'conjugation', sentence: '¿Dónde ___ (tú) el fin de semana?', verb: 'estar，簡單過去式', answers: ['estuviste'], explain: 'tú 的簡單過去式：estuviste。' },
  { id: 'es-ep4', level: 'A2', type: 'conjugation', sentence: 'Nosotros ___ cenando cuando llegó Ana.', verb: 'estar，未完成過去式', answers: ['estábamos'], explain: '過去進行式＝estaba＋副動詞；nosotros 是 estábamos（注意重音）。' },
  { id: 'es-ep5', level: 'A2', type: 'conjugation', sentence: 'Mis padres ___ en Japón el año pasado.', verb: 'estar，簡單過去式', answers: ['estuvieron'], explain: 'el año pasado 是一段已經結束的時間：ellos → estuvieron。' },
  { id: 'es-ep6', level: 'A2', type: 'choice', prompt: 'Cuando salí de casa, ___ lloviendo.', options: ['estaba', 'estuve', 'está'], answer: 0, explain: '出門時「正在下雨」是背景，用過去進行式：estaba lloviendo。' },
  { id: 'es-ep7', level: 'A1', type: 'choice', prompt: '「現在正在下雪。」', options: ['Está nevando.', 'Está nevado.', 'Hace nieve.'], answer: 0, explain: 'nevar 是動詞，進行式是 está nevando（投影片）。' },
  { id: 'es-ep8', level: 'A1', type: 'choice', prompt: '下面哪一句是真正的現在進行式？', options: ['Está lloviendo.', 'Está nublado.', 'Está soleado.'], answer: 0, explain: 'lloviendo 是 llover 的副動詞；nublado、soleado 是形容詞，只是 estar＋形容詞。' },
  { id: 'es-ep9', level: 'A1', type: 'choice', prompt: 'Hoy ___ tifón en Taiwán.（投影片）', options: ['hay', 'hace', 'está'], answer: 0, explain: 'tormenta、tifón 用 hay＋名詞：hay tormenta、hay tifón。' },
  { id: 'es-ep10', level: 'A2', type: 'reorder', words: ['Esta', 'mañana', 'estaba', 'nublado,', 'pero', 'ahora', 'está', 'soleado.'], zh: '今天早上陰天，但現在天氣晴朗。', explain: '過去的狀態用 estaba，現在的狀態用 está。' },
  { id: 'es-ep11', level: 'A2', type: 'reorder', words: ['Ahora', 'está', 'saliendo', 'el', 'sol.'], zh: '現在太陽正出來。', explain: 'salir → saliendo：用進行式描述「太陽正在出來」。' },
];
