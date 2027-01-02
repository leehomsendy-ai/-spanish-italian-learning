/**
 * 一人獨白版：每段情境對話都有一個「只有一個人說話」的版本——
 * 由對話裡的一個角色，用第一人稱把同一個情境說一遍（練習連續敘述與自我介紹式口說）。
 * 格式：{ [對話 id]: { speaker, voice: 'F'|'M', lines: [{ text, zh }] } }
 */

import { travelMonologues } from './travel-announcements.js';
import { tripMonologues } from './trip-dialogues.js';
import { messageMonologues } from './travel-messages.js';
import { progressiveMonologues } from './progressive.js';
import { numberUnitMonologues } from './numbers-unit.js';
import { trenoMonologue } from './italian-treno.js';
import { supermercadoMonologue } from './spanish-supermercado.js';
import { supermercatoMonologue } from './italian-supermercato.js';
import { reflexiveDialogueMonologues } from './reflexive-dialogues.js';
import { measureMonologues } from './measures-stories.js';

const L = (text, zh) => ({ text, zh });

export default {
  ...travelMonologues,
  ...messageMonologues,
  ...tripMonologues,
  ...progressiveMonologues,
  ...numberUnitMonologues,
  ...trenoMonologue,
  ...supermercadoMonologue,
  ...supermercatoMonologue,
  ...reflexiveDialogueMonologues,
  ...measureMonologues,
  // ---------------- 西班牙文 ----------------
  'es-d1': {
    speaker: 'Lucía',
    voice: 'F',
    lines: [
      L('Hoy voy a un bar de tapas con mi amigo Pablo.', '今天我和朋友 Pablo 去一家小吃酒吧。'),
      L('El camarero es muy simpático.', '服務生很親切。'),
      L('Yo pido una caña y Pablo pide un agua sin gas.', '我點一杯生啤酒，Pablo 點一瓶無氣泡水。'),
      L('Para comer, pedimos patatas bravas y una tortilla española.', '吃的部分，我們點辣醬馬鈴薯和西班牙烘蛋。'),
      L('Pablo pregunta si tienen jamón ibérico y pide media ración.', 'Pablo 問有沒有伊比利火腿，然後點了半份。'),
      L('Todo está muy bueno.', '每樣都很好吃。'),
      L('Al final pedimos la cuenta: son veintidós euros.', '最後我們買單：一共二十二歐元。'),
    ],
  },
  'es-d2': {
    speaker: 'Turista',
    voice: 'M',
    lines: [
      L('Es mi primer día en Madrid y quiero ver el Museo del Prado.', '今天是我在馬德里的第一天，我想去看普拉多美術館。'),
      L('Como no sé dónde está, le pregunto a una señora en la calle.', '因為不知道在哪裡，我在路上問了一位女士。'),
      L('Ella me explica que tengo que seguir todo recto por esta calle.', '她告訴我要沿著這條街一直往前走。'),
      L('Cuando llegue a la plaza, tengo que girar a la derecha.', '走到廣場時要右轉。'),
      L('Puedo ir andando, porque está a unos diez minutos a pie.', '我可以走路去，大約走十分鐘。'),
      L('Además, la estación de Atocha está muy cerca del museo.', '而且 Atocha 車站離美術館很近。'),
      L('Le doy las gracias y ella me dice: «¡Que disfrute de la visita!»', '我向她道謝，她說：「參觀愉快！」'),
    ],
  },
  'es-d3': {
    speaker: 'Cliente',
    voice: 'M',
    lines: [
      L('Ayer fui a una tienda de ropa porque necesitaba una chaqueta para el invierno.', '昨天我去了一家服飾店，因為需要一件冬天的外套。'),
      L('Normalmente uso la talla M, pero depende de la marca.', '我通常穿 M 號，但要看品牌。'),
      L('La dependienta me enseñó una chaqueta de lana rebajada un treinta por ciento.', '店員給我看一件打七折的羊毛外套。'),
      L('Me la probé en los probadores, pero me quedaba un poco grande.', '我在試衣間試穿，但有點大。'),
      L('Por desgracia, de ese color ya no les quedaba una talla menos.', '可惜那個顏色已經沒有小一號的了。'),
      L('La dependienta me la pidió y me llegará en dos días.', '店員幫我訂貨，兩天後就會到。'),
      L('Pagué con tarjeta y salí muy contento con la compra.', '我刷卡付款，很滿意地離開了。'),
    ],
  },
  'es-d4': {
    speaker: 'Wei',
    voice: 'M',
    lines: [
      L('¡Hola! Me llamo Wei y soy de Taiwán, de Taipéi.', '嗨！我叫 Wei，來自台灣台北。'),
      L('Tengo veinticinco años.', '我二十五歲。'),
      L('Ahora vivo en Madrid y estudio español en una academia.', '我現在住在馬德里，在語言學校學西班牙文。'),
      L('Esta es mi nueva amiga, Ana.', '這是我的新朋友 Ana。'),
      L('Ana tiene veintiocho años y es profesora de inglés.', 'Ana 二十八歲，是英文老師。'),
      L('Es muy simpática.', '她人很好。'),
      L('¡Estoy muy contento de conocerla!', '我很高興認識她！'),
    ],
  },
  'es-d5': {
    speaker: 'Lin',
    voice: 'F',
    lines: [
      L('Me llamo Lin y acabo de llegar al Hotel Sol.', '我叫 Lin，剛到太陽飯店。'),
      L('Tengo una reserva de una habitación doble para tres noches.', '我訂了一間雙人房，住三晚。'),
      L('En la recepción le doy mi pasaporte a la recepcionista.', '我在櫃台把護照交給接待人員。'),
      L('El desayuno está incluido: se sirve de siete a diez en el comedor de la primera planta.', '含早餐：七點到十點在二樓的餐廳供應。'),
      L('Mi habitación es la 305, en la tercera planta, y la contraseña del wifi está en una tarjeta.', '我的房間是 305 號，在四樓；wifi 密碼寫在一張卡片上。'),
      L('Tengo que dejar la habitación antes de las doce.', '我要在十二點前退房。'),
      L('¡Ahora voy a descansar!', '現在我要去休息了！'),
    ],
  },
  'es-d6': {
    speaker: 'Paciente',
    voice: 'M',
    lines: [
      L('Desde hace tres días me duele mucho la garganta y tengo tos.', '這三天我喉嚨很痛，還會咳嗽。'),
      L('Anoche tenía treinta y ocho grados de fiebre, así que hoy he ido al médico.', '昨晚發燒到三十八度，所以今天去看了醫生。'),
      L('La doctora me ha mirado la garganta y me ha dicho que está bastante inflamada.', '醫生看了我的喉嚨，說發炎得蠻嚴重的。'),
      L('Por suerte, no es nada grave: es una infección leve.', '還好不嚴重，是輕微的感染。'),
      L('Me ha recetado un jarabe y unas pastillas.', '她開了糖漿和藥丸給我。'),
      L('Tengo que tomar una pastilla cada ocho horas, después de comer, durante cinco días.', '我要每八小時吃一顆，飯後吃，連續五天。'),
      L('La doctora me ha aconsejado que descanse un par de días y que beba mucha agua.', '醫生建議我休息兩天，多喝水。'),
    ],
  },
  'es-t1': {
    speaker: 'Turista',
    voice: 'M',
    lines: [
      L('Hoy estoy de viaje y quiero ir a la estación de tren.', '今天我在旅行，想去火車站。'),
      L('Una señora me explica el camino: todo recto y, en la segunda calle, a la derecha.', '一位女士告訴我怎麼走：一直往前，第二條街右轉。'),
      L('La estación está cerca, a diez minutos a pie.', '車站很近，走路十分鐘。'),
      L('Antes, saco dinero en un cajero automático que está a la izquierda del mercado.', '我先在市場左邊的提款機領錢。'),
      L('En la estación compro un billete de ida y vuelta a Sevilla.', '在車站我買了一張到塞維亞的來回票。'),
      L('Voy el lunes y vuelvo el miércoles.', '我星期一去，星期三回來。'),
      L('El billete cuesta treinta y cuatro euros.', '車票三十四歐元。'),
    ],
  },
  'es-t2': {
    speaker: 'Cliente',
    voice: 'M',
    lines: [
      L('Esta noche ceno en un restaurante con mi novia.', '今晚我和女朋友在餐廳吃晚餐。'),
      L('Somos dos, así que pedimos una mesa para dos.', '我們兩個人，所以要了兩人桌。'),
      L('Yo quiero una tortilla de patatas y un pollo asado.', '我要一份馬鈴薯烘蛋和一份烤雞。'),
      L('Para beber, pido un agua con gas y una copa de vino tinto.', '喝的部分，我點一瓶氣泡水和一杯紅酒。'),
      L('La comida está muy rica.', '菜很好吃。'),
      L('Al final pedimos la cuenta y pagamos en efectivo.', '最後我們買單，付現金。'),
    ],
  },
  'es-t3': {
    speaker: 'Clienta',
    voice: 'F',
    lines: [
      L('Hoy voy de compras al centro.', '今天我去市中心購物。'),
      L('Veo una blusa muy bonita que cuesta veinte euros: es muy barata.', '我看到一件很漂亮的襯衫，二十歐元，很便宜。'),
      L('Pero es pequeña, así que pido otra talla, la M.', '可是太小了，所以我要了別的尺寸，M 號。'),
      L('También veo unos zapatos, pero cuestan cincuenta euros.', '我也看到一雙鞋，但要五十歐元。'),
      L('Son caros, así que no los compro.', '太貴了，所以我沒買。'),
      L('Solo compro la blusa y pago con tarjeta.', '我只買了襯衫，用信用卡付款。'),
    ],
  },
  'es-t4': {
    speaker: 'Huésped',
    voice: 'M',
    lines: [
      L('Estoy en un hotel, en la habitación 305.', '我住在一家飯店的 305 號房。'),
      L('Hay un problema: el aire acondicionado no funciona y hace mucho calor.', '有個問題：冷氣壞了，非常熱。'),
      L('Bajo a la recepción y pido otra habitación.', '我下樓到櫃台要求換房。'),
      L('La recepcionista me cambia a la 412, que tiene aire acondicionado.', '櫃台人員幫我換到有冷氣的 412 號房。'),
      L('Además, en el baño falta papel higiénico.', '另外，浴室沒有衛生紙了。'),
      L('También pido una toalla más y me la llevan enseguida.', '我也多要了一條毛巾，他們馬上就送來了。'),
    ],
  },
  'es-t5': {
    speaker: 'Cliente',
    voice: 'M',
    lines: [
      L('Todas las mañanas desayuno en una cafetería con mis amigos.', '每天早上我都和朋友在咖啡館吃早餐。'),
      L('Hoy pedimos dos cafés con leche y un té con limón.', '今天我們點了兩杯拿鐵和一杯檸檬茶。'),
      L('Para comer, el camarero nos trae unos churros.', '吃的部分，服務生送來一些吉拿棒。'),
      L('Están calientes y muy buenos.', '熱熱的，很好吃。'),
      L('Yo también quiero un zumo de naranja.', '我還想要一杯柳橙汁。'),
      L('¡El desayuno en España es muy rico!', '西班牙的早餐真好吃！'),
    ],
  },
  'es-t6': {
    speaker: 'Pablo',
    voice: 'M',
    lines: [
      L('El fin de semana pasado fui a Sevilla con mi hermana.', '上個週末我和姊妹去了塞維亞。'),
      L('Tomamos el tren el sábado por la mañana.', '我們星期六早上搭火車去。'),
      L('Primero visitamos la Catedral y subimos a la Giralda.', '我們先參觀大教堂，登上吉拉達塔。'),
      L('Después caminamos por el barrio de Santa Cruz y comimos tapas en un bar típico.', '之後在聖十字區散步，在一間道地酒吧吃 tapas。'),
      L('Yo pedí una tortilla de patatas y mi hermana pidió jamón.', '我點了馬鈴薯烘蛋，我姊妹點了火腿。'),
      L('En el mercado compré un abanico y pagué con tarjeta.', '我在市場買了一把扇子，刷卡付款。'),
      L('El domingo di un paseo en barco por el río Guadalquivir. ¡Me encantó!', '星期天我在瓜達幾維河搭船遊覽。我好喜歡！'),
    ],
  },
  'es-t7': {
    speaker: 'Lucía',
    voice: 'F',
    lines: [
      L('Ahora mismo estoy en la Plaza de España, en Sevilla.', '我現在在塞維亞的西班牙廣場。'),
      L('Estoy tomando un café en una terraza.', '我正在露天座喝咖啡。'),
      L('Mi amiga Sofía está sacando fotos de los azulejos.', '我的朋友 Sofía 正在拍花磚。'),
      L('Hace mucho sol y muchos turistas están paseando por la plaza.', '太陽很大，很多遊客在廣場上散步。'),
      L('Nosotras estamos comiendo churros con chocolate.', '我們正在吃吉拿棒配巧克力。'),
      L('Unos chicos están tocando la guitarra y una chica está bailando flamenco.', '有幾個男生在彈吉他，一個女生在跳佛朗明哥。'),
      L('¡Es un día perfecto!', '真是完美的一天！'),
    ],
  },
  'es-time1': {
    speaker: 'Viajera',
    voice: 'F',
    lines: [
      L('Hoy quiero ir a Toledo en tren.', '今天我想搭火車去托雷多。'),
      L('El próximo tren sale a las diez y cuarto y llega a las once menos diez.', '下一班車十點十五分開，十點五十分到。'),
      L('El viaje dura treinta y cinco minutos.', '車程三十五分鐘。'),
      L('Los domingos también hay trenes, pero solo por la mañana, de ocho a doce.', '星期天也有車，但只有早上八點到十二點。'),
      L('Compro un billete para hoy.', '我買了一張今天的票。'),
      L('Ahora son las diez menos cinco: ¡tengo que darme prisa!', '現在九點五十五分，我得快一點！'),
    ],
  },
  'es-time2': {
    speaker: 'Cliente',
    voice: 'M',
    lines: [
      L('Este verano quiero ir de vacaciones en agosto.', '今年夏天我想在八月去度假。'),
      L('Llamo al Hotel Sol para reservar una habitación doble.', '我打電話到太陽飯店訂一間雙人房。'),
      L('Me quedo tres noches, del viernes quince al lunes dieciocho de agosto.', '我住三晚，從八月十五日星期五到十八日星期一。'),
      L('La habitación cuesta noventa euros por noche, con desayuno.', '房間每晚九十歐元，含早餐。'),
      L('El desayuno es de siete y media a diez y media, todos los días.', '早餐每天七點半到十點半。'),
      L('El lunes tengo que dejar la habitación antes de las doce.', '星期一我要在十二點前退房。'),
    ],
  },
  'es-time3': {
    speaker: 'Ana',
    voice: 'F',
    lines: [
      L('El año que viene quiero viajar a España, pero no sé cuándo es mejor ir.', '明年我想去西班牙旅行，但不知道什麼時候去最好。'),
      L('Mi amigo Javier dice que en verano hace mucho calor, sobre todo en julio y agosto.', '我朋友 Javier 說夏天很熱，尤其是七月和八月。'),
      L('En invierno hace frío en Madrid, pero en Canarias hace buen tiempo todo el año.', '冬天馬德里很冷，但加那利群島一整年天氣都很好。'),
      L('A mí me gusta la primavera: hace sol y no hace tanto calor.', '我喜歡春天：出太陽，又沒那麼熱。'),
      L('Además, en abril es la Feria de Sevilla.', '而且四月有塞維亞春會。'),
      L('En otoño hay menos turistas y los hoteles son más baratos.', '秋天遊客比較少，飯店也比較便宜。'),
      L('Al final he decidido ir en mayo.', '最後我決定五月去。'),
    ],
  },
  'es-w1': {
    speaker: 'Diego',
    voice: 'M',
    lines: [
      L('Vivo en Barcelona y hoy hace muy buen tiempo.', '我住在巴塞隆納，今天天氣很好。'),
      L('Hace sol y estamos a veinticinco grados.', '出太陽，現在二十五度。'),
      L('Mi amiga Lucía vive en Madrid.', '我的朋友 Lucía 住在馬德里。'),
      L('Allí llueve, hace frío y está muy nublado.', '那裡在下雨、很冷，天很陰。'),
      L('Pero mañana va a hacer calor.', '不過明天會變熱。'),
      L('El sábado vamos a ir a la playa; si hace viento, vamos al museo.', '星期六我們要去海邊；如果颳風，就去博物館。'),
    ],
  },

  // ---------------- 義大利文 ----------------
  'it-d1': {
    speaker: 'Giulia',
    voice: 'F',
    lines: [
      L('Stasera io e Marco andiamo al ristorante.', '今晚我和 Marco 去餐廳。'),
      L('Siamo in due e il cameriere ci porta il menù.', '我們兩個人，服務生拿菜單給我們。'),
      L('Marco prende un antipasto e i tortelli.', 'Marco 點了前菜和義式餃子。'),
      L('Io prendo solo un primo: il risotto.', '我只點一道第一道菜：燉飯。'),
      L('Da bere ordiniamo acqua e una bottiglia di vino rosso.', '喝的部分我們點了水和一瓶紅酒。'),
      L("Marco prende anche un secondo, l'ossobuco.", 'Marco 還點了一道主菜：燉牛膝。'),
      L('Il cameriere dice che è molto buono!', '服務生說很好吃！'),
    ],
  },
  'it-d2': {
    speaker: 'Turista',
    voice: 'M',
    lines: [
      L('Sono a Roma e voglio vedere la Fontana di Trevi.', '我在羅馬，想去看特雷維噴泉。'),
      L('Chiedo indicazioni a un passante.', '我向一位路人問路。'),
      L('Devo andare sempre dritto fino al semaforo.', '我要一直走到紅綠燈。'),
      L('Al semaforo giro a sinistra e prendo la seconda strada a destra.', '在紅綠燈左轉，再走右邊第二條路。'),
      L('Non è lontano: sono circa cinque minuti a piedi.', '不遠，走路大約五分鐘。'),
      L("C'è anche una farmacia proprio di fronte alla fontana.", '噴泉正對面還有一家藥局。'),
      L('Ringrazio il passante e parto.', '我謝過路人就出發了。'),
    ],
  },
  'it-d3': {
    speaker: 'Viaggiatrice',
    voice: 'F',
    lines: [
      L('Oggi parto per Firenze e torno venerdì.', '我今天出發去佛羅倫斯，星期五回來。'),
      L('In stazione ho comprato un biglietto di andata e ritorno in seconda classe.', '我在車站買了一張二等艙的來回票。'),
      L('In tutto ho pagato ottantotto euro.', '一共付了八十八歐元。'),
      L('Prendo il Frecciarossa delle dieci e un quarto, che arriva a mezzogiorno meno dieci.', '我搭十點十五分的紅箭高鐵，十一點五十分到。'),
      L("Il treno parte dal binario sette, ma l'impiegato mi ha consigliato di controllare il tabellone, perché a volte il binario cambia.", '火車從第七月台出發，但站務員建議我看一下時刻看板，因為月台有時會改。'),
      L("Non devo convalidare il biglietto, perché per i treni ad alta velocità ha già la data e l'ora.", '我不用打票，因為高鐵車票上已經有日期和時間。'),
      L("L'impiegato è stato molto gentile.", '站務員非常親切。'),
    ],
  },
  'it-d4': {
    speaker: 'Mei',
    voice: 'F',
    lines: [
      L('Ciao! Mi chiamo Mei e sono taiwanese, di Taichung.', '嗨！我叫美，是台灣人，來自台中。'),
      L('Ho ventidue anni.', '我二十二歲。'),
      L('Non sono in vacanza: sono una studentessa e studio arte a Firenze.', '我不是來度假的：我是學生，在佛羅倫斯學藝術。'),
      L('Oggi ho conosciuto Luca.', '今天我認識了 Luca。'),
      L('Luca fa il cuoco in un ristorante.', 'Luca 在一家餐廳當廚師。'),
      L('È molto simpatico. A presto, Luca!', '他人很好。Luca，再見！'),
    ],
  },
  'it-d5': {
    speaker: 'Cliente',
    voice: 'F',
    lines: [
      L('Stamattina sono andata al mercato.', '今天早上我去了市場。'),
      L('Dal fruttivendolo ho comprato un chilo di pomodori: sono molto dolci e vengono dalla Sicilia.', '我在蔬果攤買了一公斤番茄：很甜，是西西里來的。'),
      L('Le fragole costavano tre euro al cestino, così ne ho presi due cestini.', '草莓一籃三歐元，所以我買了兩籃。'),
      L("Ho preso anche mezzo chilo di carote e un po' di lattuga.", '我還買了半公斤紅蘿蔔和一些萵苣。'),
      L('In tutto ho speso dieci euro e cinquanta.', '一共花了十歐元五十分。'),
      L('Il fruttivendolo è sempre molto gentile.', '蔬果攤老闆總是很親切。'),
    ],
  },
  'it-d6': {
    speaker: 'Cliente',
    voice: 'M',
    lines: [
      L('Sono in Italia da due giorni e stamattina mi sono svegliato con un forte mal di testa.', '我來義大利兩天了，今天早上醒來頭很痛。'),
      L('Mi sento molto stanco e credo di avere la febbre, ma non ho il termometro.', '我覺得很累，應該有發燒，但我沒有體溫計。'),
      L('Così sono andato in farmacia.', '所以我去了藥局。'),
      L('La farmacista mi ha consigliato un antidolorifico: devo prenderne una compressa ogni sei ore, non più di tre al giorno.', '藥師推薦我一種止痛藥：每六小時吃一顆，一天不超過三顆。'),
      L('Non serve la ricetta, perché è un farmaco da banco.', '不需要處方箋，因為是成藥。'),
      L('Ho comprato anche un termometro; in tutto ho speso quattordici euro.', '我也買了一支體溫計，一共花了十四歐元。'),
      L('Se domani la febbre non passa, andrò dal medico.', '如果明天還沒退燒，我就去看醫生。'),
    ],
  },
  'it-time1': {
    speaker: 'Viaggiatore',
    voice: 'M',
    lines: [
      L('Oggi vado a Firenze in treno.', '今天我搭火車去佛羅倫斯。'),
      L('Il prossimo treno parte alle nove e venti dal binario tre.', '下一班車九點二十分從第三月台開。'),
      L('Arriva a Firenze alle dieci e mezza.', '十點半到佛羅倫斯。'),
      L("Anche la domenica c'è un treno ogni ora, dalle sette alle ventuno.", '星期天也是每小時一班，從七點到晚上九點。'),
      L('Adesso sono le nove meno dieci.', '現在八點五十分。'),
      L("Ho ancora mezz'ora: prendo un caffè al bar della stazione.", '我還有半小時，在車站的咖啡吧喝杯咖啡。'),
    ],
  },
  'it-time2': {
    speaker: 'Cliente',
    voice: 'M',
    lines: [
      L('A giugno vado in vacanza.', '我六月要去度假。'),
      L("Telefono all'Hotel Bellavista per prenotare una camera doppia.", '我打電話到美景飯店訂一間雙人房。'),
      L('Resto tre notti, da venerdì tredici a lunedì sedici giugno.', '我住三晚，從六月十三日星期五到十六日星期一。'),
      L('La camera costa centoventi euro a notte, colazione inclusa.', '房間每晚一百二十歐元，含早餐。'),
      L('La colazione è dalle sette alle dieci, tutti i giorni.', '早餐每天七點到十點。'),
      L('Lunedì devo lasciare la camera entro le undici.', '星期一我要在十一點前退房。'),
    ],
  },
  'it-time3': {
    speaker: 'Mei',
    voice: 'F',
    lines: [
      L("Voglio visitare l'Italia, ma quando?", '我想去義大利玩，但什麼時候去呢？'),
      L("Il mio amico Marco dice che d'estate fa molto caldo, soprattutto a luglio e ad agosto.", '我朋友 Marco 說夏天很熱，尤其是七月和八月。'),
      L('Ad agosto, poi, molti negozi sono chiusi per le ferie.', '而且八月很多店因為放假關門。'),
      L("In inverno fa freddo, ma si può sciare sulle Alpi, e a febbraio c'è il Carnevale di Venezia.", '冬天很冷，但可以去阿爾卑斯山滑雪，二月還有威尼斯嘉年華。'),
      L('In primavera fa bel tempo, ma a Pasqua ci sono tanti turisti.', '春天天氣好，但復活節遊客很多。'),
      L("A settembre e a ottobre c'è la vendemmia e i prezzi sono più bassi.", '九月和十月是葡萄採收季，價格也比較低。'),
      L('Allora ho deciso: vengo a ottobre!', '所以我決定了：十月去！'),
    ],
  },
  'it-d7': {
    speaker: 'Luca',
    voice: 'M',
    lines: [
      L('Mi chiamo Luca. Di solito mi alzo alle otto.', '我叫 Luca。我通常八點起床。'),
      L('La mattina non mi faccio la doccia: me la faccio la sera.', '我早上不洗澡，晚上才洗。'),
      L('Mi rado, mi metto la giacca e vado in ufficio.', '我刮鬍子、穿上外套，然後去辦公室。'),
      L('Nel fine settimana mi alzo molto tardi e mi riposo.', '週末我很晚才起床，好好休息。'),
      L('Il sabato sera esco con gli amici e mi diverto!', '星期六晚上我和朋友出去，玩得很開心！'),
      L('La mia amica Mei, invece, si sveglia alle sei, perché la sua scuola inizia alle sette e mezza.', '我的朋友美則是六點就醒，因為她的學校七點半開始。'),
    ],
  },
  'it-w1': {
    speaker: 'Mei',
    voice: 'F',
    lines: [
      L("Oggi a Taipei fa molto caldo e c'è il sole.", '今天台北很熱，出太陽。'),
      L('Ci sono trentatré gradi!', '三十三度！'),
      L('Martedì prossimo arriva un tifone a Taiwan.', '下星期二颱風要來台灣。'),
      L("Quando c'è il tifone, le scuole sono chiuse.", '颱風來的時候，學校會停課。'),
      L('Non mi piace il caldo.', '我不喜歡熱天。'),
      L("Preferisco l'autunno: fa bel tempo e non fa troppo caldo.", '我比較喜歡秋天：天氣好，又不會太熱。'),
    ],
  },
  'it-d8': {
    speaker: 'Marco',
    voice: 'M',
    lines: [
      L("Domani parto in moto per un viaggio lungo tutta l'Italia con Luke e Alonso.", '明天我要和 Luke、Alonso 騎摩托車環遊義大利。'),
      L('Partiamo con due moto, perché Alonso non sa guidare la moto e viene con me.', '我們騎兩台車，因為 Alonso 不會騎，他和我一起坐。'),
      L('Partiamo da Marsala, in Sicilia, in provincia di Trapani.', '我們從西西里島 Trapani 省的 Marsala 出發。'),
      L('Facciamo varie tappe: ci fermiamo a Messina, Reggio Calabria, Napoli e Roma, fino ad arrivare a casa a Milano.', '沿途停好幾站：墨西拿、雷焦卡拉布里亞、拿坡里和羅馬，一直到回米蘭的家。'),
      L('Non sappiamo ancora quanti giorni dura il viaggio: pensiamo un mese.', '我們還不知道旅程要幾天，想說大概一個月。'),
      L('Il mio amico Paul non conosce Marsala, però conosce il vino Marsala!', '我朋友 Paul 不知道 Marsala 這個地方，但知道 Marsala 葡萄酒！'),
      L('A Roma devo comprargli un portachiavi con il Colosseo.', '在羅馬我要幫他買一個有競技場的鑰匙圈。'),
    ],
  },
};
