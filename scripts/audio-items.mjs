// 列出要產生音檔的句子（輸出 JSON 給 gen-audio.py 使用）
// 用法：node scripts/audio-items.mjs es > items-es.json
//       node scripts/audio-items.mjs it > items-it.json
import spanish from '../src/data/spanish.js';
import italian from '../src/data/italian.js';
import topicVocab from '../src/data/topic-vocab.js';
import { CAL_RULES, WORDS } from '../src/data/calendar.js';
import { esWords, toWords, RULES as NUM_RULES } from '../src/data/numbers.js';
import { ES_AGREE_NUMBERS, ES_NOUNS, MEASURE_GROUPS, NOTE_SENTENCES } from '../src/data/numbers-notes.js';
import { rowSpeech, speechText } from '../src/speechText.js';
import monologues from '../src/data/monologues.js';
import { THEMES, hasWord } from '../src/data/themes.js';

const lang = process.argv[2] || 'es';

// 哪些內容要有音檔
const CONFIG = {
  es: {
    data: spanish,
    // 講義「西文A1旅遊對話」（塞維亞）＋ 天氣
    dialogues: ['es-t1', 'es-t2', 'es-t3', 'es-t4', 'es-t5', 'es-t6', 'es-t7', 'es-w1', 'es-p1', 'es-p2', 'es-num1', 'es-num2', 'es-an1', 'es-an2', 'es-an3', 'es-an4', 'es-an5', 'es-ad1', 'es-ad2', 'es-an6', 'es-ad3', 'es-rd1', 'es-rd2', 'es-mz1', 'es-mz2', 'es-sm1', 'es-sm2', 'es-sv1', 'es-sv2', 'es-sv3', 'es-sv4', 'es-pt1', 'es-pt2'],
    readings: ['es-r6', 'es-r7', 'es-r8', 'es-r9', 'es-r10', 'es-r11', 'es-r12', 'es-r-yo', 'es-sm-r1'],
    calendar: ['days', 'months', 'seasons', 'weather'],
    numbers: true,
    verbs: ['es-v1', 'es-v2', 'es-v3', 'es-v4', 'es-v5', 'es-v6', 'es-v7', 'es-v8', 'es-v-num', 'es-v-sm', 'es-v-an', 'es-v-tr'],
  },
  it: {
    data: italian,
    dialogues: ['it-w1', 'it-d7', 'it-d8', 'it-p1', 'it-num1', 'it-num2', 'it-an1', 'it-an2', 'it-an3', 'it-an4', 'it-an5', 'it-ad1', 'it-ad2', 'it-an6', 'it-ad3', 'it-rd1', 'it-rd2', 'it-rd3', 'it-rd4', 'it-mz1', 'it-mz2', 'it-sm1', 'it-sm2', 'it-sv1', 'it-sv2', 'it-sv3', 'it-sv4', 'it-pt1', 'it-pt2'],
    // 對話本身用真人錄音（audio-manifest-recorded.json），這裡只合成問答解答與字彙
    recordedDialogues: ['it-tr1'],
    // 有整段課本原音，但沒有逐句錄音：逐句用合成語音
    recordedTracks: ['it-sm1'],
    readings: ['it-r7', 'it-r6', 'it-r8', 'it-r9', 'it-r10', 'it-r11', 'it-r12', 'it-r13', 'it-r14', 'it-r-io', 'it-sm-r1'],
    calendar: ['days', 'months', 'seasons', 'weather'],
    numbers: true,
    verbs: ['it-v1', 'it-v2', 'it-v3', 'it-v4', 'it-v-num', 'it-v5', 'it-v-sm', 'it-v-an', 'it-v-tr'],
  },
};

// 角色性別 → 聲音（F／M：女聲／男聲；F2、M2：同一段有兩位同性別角色時，第二位用的聲音）
const FEMALE = new Set(['Megafonía', 'Altoparlante', 'Sofía', 'Carmen', 'Giulia', 'Viajera', 'Viaggiatrice', 'Impiegata', 'Médica', 'Farmacista', 'Señora', 'Clienta', 'Dependienta', 'Marta', 'Mamá', 'Lucía', 'Recepcionista', 'Mei', 'Ana', 'Francesca', 'Marina', 'Chiara', 'Lin', 'Dottoressa', 'Fátima', 'Cajera', 'Commessa', 'Cassiera', 'Fatima']);

const cfg = CONFIG[lang];
const dialogues = [];
const lines = new Map(); // text → voice
// 女聲（西文 sharvard、義文 paola）念不清楚的句子，改用男聲
const VOICE_FIX = {
  es: {
    'la caja': 'M',
    'una caja': 'M',
    'un bote de': 'M',
    'Va a Sevilla.': 'M',
    'aterrizar': 'M',
    'despegar': 'M',
    "Cuesta unos quince euros.": 'M',
    "Se tarda unos cuarenta minutos.": 'M',
  },
  it: {
    'tessera': 'M',
    'resto': 'M',
    'le ciliegie': 'M',
    "l'olio": 'M',
    'i fagioli': 'M',
    'sei lattine': 'M',
    milleuno: 'M',
    millenovecentotré: 'M',
    millenovecentotrentasette: 'M',
    millenovecentonovantatré: 'M',
    duemilasei: 'M',
    millenovecentotrentasei: 'M',
    'è in partenza': 'M',
    'Si sveglia alle sei.': 'M',
    vestirsi: 'M',
    'Arriva alle cinque meno un quarto.': 'M',
    "all'una e dieci": 'M',
    'il bagaglio a mano': 'M',
    'Il volo dodici ottantanove per Buenos Aires parte alle sedici e venti. Uscita cinque B.': 'M',
    'Il volo zero sei quattro per Santiago parte alle dodici e zero cinque. Uscita tre A.': 'M',
    'Parte alle sedici e venti.': 'M',
    'la partenza': 'M',
    'Parte alle dodici e un quarto.': 'M',
    'Parte alle quindici e trentacinque.': 'M',
    'Va a Siviglia.': 'M',
    'Va a Salamanca.': 'M',
    'Scusi.': 'M',
    'ritirare i bagagli': 'M',
    "l'oliva": 'M',
    'alle cinque meno un quarto': 'M',
  },
};
const add = (raw, voice) => {
  const text = raw && speechText(raw);
  if (text && !lines.has(text)) lines.set(text, VOICE_FIX[lang]?.[text] || voice);
};

for (const id of cfg.dialogues) {
  const d = cfg.data.dialogues.find((x) => x.id === id);
  const speakers = (pred) => [...new Set(d.lines.filter((l) => l.speaker && pred(l.speaker)).map((l) => l.speaker))];
  const males = speakers((s) => !FEMALE.has(s));
  const females = speakers((s) => FEMALE.has(s));
  const voiceOf = (sp) =>
    FEMALE.has(sp) ? (females.indexOf(sp) === 1 ? 'F2' : 'F') : males.indexOf(sp) === 1 ? 'M2' : 'M';
  const seq = [];
  for (const l of d.lines) {
    if (!l.text) continue;
    add(l.text, voiceOf(l.speaker));
    seq.push(speechText(l.text));
  }
  for (const q of d.questions || []) add(q.a, 'F');
  for (const [, items] of topicVocab[id] || []) for (const [w] of items) add(w, 'F');
  if (!cfg.recordedTracks?.includes(id)) dialogues.push({ id, lines: seq });
}

for (const id of cfg.recordedDialogues || []) {
  const d = cfg.data.dialogues.find((x) => x.id === id);
  for (const q of d.questions || []) add(q.a, 'F');
  for (const [, items] of topicVocab[id] || []) for (const [w] of items) add(w, 'F');
}

// 一人獨白版：這個語言所有對話的獨白（每句＋整段音檔）
for (const d of cfg.data.dialogues) {
  const m = monologues[d.id];
  if (!m) continue;
  for (const l of m.lines) add(l.text, m.voice);
  dialogues.push({ id: `${d.id}-mono`, lines: m.lines.map((l) => speechText(l.text)) });
}

// 短文：全文朗讀＋標示單字
const TOKEN = /\{\{([^}|]+)(?:\|([^}]+))?\}\}/g;
for (const id of cfg.readings) {
  const r = cfg.data.readings.find((x) => x.id === id);
  add(r.text.replace(TOKEN, '$1'), 'F');
  for (const m of r.text.matchAll(TOKEN)) add(m[1], 'F');
  for (const a of r.analysis || []) add(a.text, 'F'); // 逐句翻譯的每一句
}

// 動詞表：每一列（與畫面上 🔊 念的內容相同）
for (const id of cfg.verbs || []) {
  const v = cfg.data.verbs.find((x) => x.id === id);
  for (const t of v.tables) if (t.speak !== false) for (const row of t.rows) add(rowSpeech(t.headers, row), 'F');
}

// 數字日期頁的類別（單字＋實用句型）
for (const cat of cfg.calendar) {
  for (const w of WORDS[lang][cat]) add(w.w, 'F');
  for (const [p] of CAL_RULES[lang][cat].phrases) add(p, 'F');
}

// 主題單字（西義對照）：這個語言那一欄的每個字
// 義文女聲 paola 會把 aceto 念成 asciato，這個字改用男聲
const THEME_VOICE = { "l'aceto": 'M' };
for (const t of THEMES)
  for (const w of t.words) {
    const word = w[lang === 'es' ? 1 : 2];
    if (hasWord(word)) add(word, THEME_VOICE[word] || 'F');
  }

// 數字 0–999：全部做成音檔（數量多，不逐一用 Whisper 檢查，事後抽樣）
const numberItems = [];
if (cfg.numbers) {
  for (let n = 0; n <= 999; n++) {
    const text = speechText(toWords(lang, n));
    // 西文抽樣都正確，不逐一檢查；義文女聲偶爾念糊，逐一檢查並重做
    if (!lines.has(text)) numberItems.push({ text, voice: 'F', ...(lang === 'es' ? { verify: false } : {}) });
  }
}

// 數字單元（numbers-notes.js）：筆記例句、量詞句子（與畫面一樣去掉「/a」再念）
for (const s of [...NOTE_SENTENCES, ...MEASURE_GROUPS.flatMap((g) => g.items)]) add(s[lang].replace(/\/a\b/g, ''), 'F');
// 1000 以上：規則例子＋年份 1900–2030；其他千位數由瀏覽器朗讀
const bigNumbers = new Set([...NUM_RULES[lang].thousands.examples, ...Array.from({ length: 131 }, (_, i) => 1900 + i)]);
const extra = [...bigNumbers].map((n) => toWords(lang, n));
// 陰陽性練習的答案（數字＋名詞，西文）
if (lang === 'es') for (const n of ES_AGREE_NUMBERS) for (const noun of ES_NOUNS) extra.push(`${esWords(n, { noun: true, fem: noun.fem })} ${noun.w}`);
for (const t of extra) if (!lines.has(t)) numberItems.push({ text: t, voice: VOICE_FIX[lang]?.[t] || 'F', verify: false });

console.log(JSON.stringify({ lang, items: [...[...lines].map(([text, voice]) => ({ text, voice })), ...numberItems], dialogues }, null, 1));
