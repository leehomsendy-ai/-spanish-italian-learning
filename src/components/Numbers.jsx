import { useEffect, useMemo, useRef, useState } from 'react';
import { useStats } from '../hooks/useStats.js';
import { RANGES, RULES, accepted, esWords, toWords } from '../data/numbers.js';
import {
  CORRECTIONS,
  ES_AGREE_NUMBERS,
  ES_NOTE_TIPS,
  ES_NOUNS,
  ES_TABLE_OVERRIDE,
  IT_NOTE_TIPS,
  MEASURE_CORRECTIONS,
  MEASURE_GROUPS,
  NOTE_SENTENCES,
  NUMBER_TABLE,
} from '../data/numbers-notes.js';
import { Card, Feedback, RateToggle, Segmented, SpeakButton, SpeechNotice } from './ui.jsx';
import { CATEGORIES } from '../data/calendar.js';
import { load, save } from '../storage.js';
import CalendarPractice from './Calendar.jsx';

/** 數字・日期頁：切換 數字／星期／月份／四季 */
export default function Numbers(props) {
  const { data, speech, rate, setRate } = props;
  const [category, setCategory] = useState(() => {
    const c = load('sil-num-cat', 'numbers');
    return CATEGORIES.some((x) => x.id === c) ? c : 'numbers';
  });
  useEffect(() => save('sil-num-cat', category), [category]);
  useEffect(() => speech.stop(), [category]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-4">
      <Segmented
        label="練習類別"
        value={category}
        onChange={setCategory}
        options={CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
      />
      {category === 'numbers' ? (
        <NumberPractice {...props} />
      ) : (
        <div className="space-y-4">
          <CalendarPractice
            lang={data.meta.code}
            category={category}
            speech={speech}
            speechLang={data.meta.speechLang}
            rate={rate}
            setRate={setRate}
          />
          <SpeechNotice speech={speech} lang={data.meta.speechLang} langName={data.meta.nameZh} />
        </div>
      )}
    </div>
  );
}

const MODES = [
  { value: 'listen', label: '👂 聽數字', hint: '聽發音，寫出阿拉伯數字' },
  { value: 'spell', label: '✍️ 寫拼法', hint: '看數字，拼出完整的字' },
  { value: 'choose', label: '🔢 看字選數', hint: '看拼法，選出正確的數字' },
];
const ACCENTS = { es: ['á', 'é', 'í', 'ó', 'ú'], it: ['é', 'è', 'à', 'ò'] };

const norm = (s) => s.trim().toLowerCase().replace(/[-‐]/g, ' ').replace(/\s+/g, ' ');
const noAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

function pick(range, prev) {
  let n;
  do n = rand(range.min, range.max);
  while (n === prev && range.max > range.min);
  return n;
}

/** 選擇題的干擾選項：優先用容易混淆的數字（相鄰、十位不同、數字對調） */
function options(n, range) {
  const s = String(n);
  const near = [n + 1, n - 1, n + 10, n - 10, n + 100, n - 100, Number([...s].reverse().join('')), n + 2];
  const set = new Set([n]);
  for (const x of near.sort(() => Math.random() - 0.5)) {
    if (set.size >= 4) break;
    if (x >= range.min && x <= range.max) set.add(x);
  }
  while (set.size < 4) set.add(rand(range.min, range.max));
  return [...set].sort(() => Math.random() - 0.5);
}

function NumberPractice({ data, speech, rate, setRate }) {
  const lang = data.meta.code;
  const speechLang = data.meta.speechLang;
  const { stats, record, resetSession } = useStats(`${lang}-num`);
  const [rangeId, setRangeId] = useState('units');
  const [mode, setMode] = useState('listen');
  const range = RANGES.find((r) => r.id === rangeId);
  const [n, setN] = useState(() => pick(range));
  const [result, setResult] = useState(null);

  // 切換語言／範圍／模式時換新題目
  useEffect(() => {
    setN((prev) => pick(range, prev));
    setResult(null);
  }, [rangeId, mode, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const word = toWords(lang, n);
  const say = (id, text) => (speech.speakingId === id ? speech.stop() : speech.speak(id, text, speechLang, rate));

  // 聽力模式：出新題時自動唸一次
  useEffect(() => {
    if (mode === 'listen' && !result) speech.speak('num-q', word, speechLang, rate);
  }, [n, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (correct, note) => {
    setResult({ correct, note });
    record(correct);
  };
  const next = () => {
    setResult(null);
    setN((prev) => pick(range, prev));
  };

  const rate100 = stats.sessionAnswered ? Math.round((stats.sessionCorrect / stats.sessionAnswered) * 100) : 0;

  return (
    <div className="space-y-4">
      <Card className="space-y-3 px-5 py-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="w-10 text-sm text-[var(--muted)]">範圍</span>
          <div className="max-w-full overflow-x-auto">
            <Segmented
              label="數字範圍"
              value={rangeId}
              onChange={setRangeId}
              options={RANGES.map((r) => ({ value: r.id, label: `${r.label.replace('數', '')} ${r.sub}` }))}
              size="sm"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="w-10 text-sm text-[var(--muted)]">題型</span>
          <Segmented label="題型" value={mode} onChange={setMode} options={MODES} size="sm" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-sm">
          <RateToggle rate={rate} onChange={setRate} />
          <span className="text-[var(--muted)]">
            本次 {stats.sessionCorrect}/{stats.sessionAnswered}（{rate100}%）・連勝 🔥 {stats.streak}・最佳 ⭐ {stats.bestStreak}
            {stats.sessionAnswered > 0 && (
              <button onClick={resetSession} className="ml-2 text-[var(--accent)] hover:underline">
                重來
              </button>
            )}
          </span>
        </div>
      </Card>

      <Card className="px-5 py-5">
        <p className="mb-3 text-sm text-[var(--muted)]">{MODES.find((m) => m.value === mode).hint}</p>
        {mode === 'listen' && (
          <ListenQ key={`${n}-${lang}`} n={n} word={word} done={!!result} onSubmit={submit} speech={speech} say={say} />
        )}
        {mode === 'spell' && <SpellQ key={`${n}-${lang}`} n={n} lang={lang} done={!!result} onSubmit={submit} />}
        {mode === 'choose' && (
          <ChooseQ key={`${n}-${lang}`} n={n} word={word} range={range} done={!!result} onSubmit={submit} />
        )}

        {result && (
          <>
            <Feedback correct={result.correct}>
              {result.note && <p className="mb-1">{result.note}</p>}
              <div className="flex items-center gap-2">
                <SpeakButton active={speech.speakingId === 'num-a'} disabled={!speech.supported} label={`朗讀 ${word}`} onClick={() => say('num-a', word)} />
                <p>
                  <span className="text-lg font-bold">{n}</span>
                  <span className="mx-2 text-[var(--muted)]">=</span>
                  <span className="text-lg font-semibold">{word}</span>
                </p>
              </div>
            </Feedback>
            <div className="mt-4 flex justify-end">
              <button
                autoFocus
                onClick={next}
                className="rounded-lg bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                下一題 →
              </button>
            </div>
          </>
        )}
      </Card>

      <Rules lang={lang} rangeId={rangeId} range={range} speech={speech} say={say} />
      {lang === 'es' && <AgreeQuiz speech={speech} say={say} />}
      <ClassNotes lang={lang} speech={speech} say={say} />
      <MeasureNotes lang={lang} speech={speech} say={say} />
      <MeasureQuiz lang={lang} speech={speech} say={say} />
      <NumberTable lang={lang} />
      <SpeechNotice speech={speech} lang={speechLang} langName={data.meta.nameZh} />
    </div>
  );
}

function ListenQ({ n, word, done, onSubmit, speech, say }) {
  const [value, setValue] = useState('');
  const check = (e) => {
    e.preventDefault();
    if (done || !value.trim()) return;
    const v = parseInt(value.replace(/\D/g, ''), 10);
    onSubmit(v === n, v === n ? null : `你的答案：${value.trim()}`);
  };
  return (
    <form onSubmit={check} className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => say('num-q', word)}
        disabled={!speech.supported}
        className="rounded-lg border border-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] disabled:opacity-40"
      >
        🔊 再聽一次
      </button>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={done}
        autoFocus
        inputMode="numeric"
        autoComplete="off"
        aria-label="輸入聽到的數字"
        placeholder="輸入數字"
        className="w-32 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center text-xl font-semibold outline-none focus:border-[var(--accent)]"
      />
      {!done && (
        <button
          type="submit"
          disabled={!value.trim()}
          className="rounded-lg bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-40"
        >
          送出
        </button>
      )}
    </form>
  );
}

function SpellQ({ n, lang, done, onSubmit }) {
  const [value, setValue] = useState('');
  const ref = useRef(null);
  const answers = accepted(lang, n);

  const check = (e) => {
    e.preventDefault();
    if (done || !value.trim()) return;
    const v = norm(value);
    if (answers.some((a) => norm(a) === v)) onSubmit(true);
    else if (answers.some((a) => noAccent(norm(a)) === noAccent(v))) onSubmit(true, '⚠️ 拼字正確，但請注意重音符號。');
    else onSubmit(false, `你的答案：${value.trim()}`);
  };

  const insert = (ch) => {
    const el = ref.current;
    const s = el?.selectionStart ?? value.length;
    const t = el?.selectionEnd ?? value.length;
    setValue(value.slice(0, s) + ch + value.slice(t));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(s + 1, s + 1);
    });
  };

  return (
    <form onSubmit={check}>
      <p className="mb-3 text-5xl font-bold tabular-nums tracking-wide text-[var(--accent)]">{n}</p>
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={done}
        autoFocus
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="拼出這個數字"
        placeholder={lang === 'it' ? '例如 ventitré' : '例如 treinta y uno'}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-lg outline-none focus:border-[var(--accent)]"
      />
      {!done && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {ACCENTS[lang].map((ch) => (
            <button
              type="button"
              key={ch}
              onClick={() => insert(ch)}
              className="h-8 w-8 rounded-md border border-[var(--border)] text-sm hover:border-[var(--accent)]"
            >
              {ch}
            </button>
          ))}
          <button
            type="submit"
            disabled={!value.trim()}
            className="ml-auto rounded-lg bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-40"
          >
            送出
          </button>
        </div>
      )}
    </form>
  );
}

function ChooseQ({ n, word, range, done, onSubmit }) {
  const opts = useMemo(() => options(n, range), [n, range]);
  const [chosen, setChosen] = useState(null);
  return (
    <div>
      <p className="mb-4 text-2xl font-semibold leading-snug">{word}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {opts.map((o) => {
          let style = 'border-[var(--border)] hover:border-[var(--accent)]';
          if (done && o === n) style = 'border-[var(--good)] bg-[var(--good-bg)] text-[var(--good)]';
          else if (done && o === chosen) style = 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]';
          else if (done) style = 'border-[var(--border)] opacity-60';
          return (
            <button
              key={o}
              disabled={done}
              onClick={() => {
                setChosen(o);
                onSubmit(o === n, o === n ? null : `你選了：${o}`);
              }}
              className={`rounded-lg border px-3 py-3 text-xl font-semibold tabular-nums transition-colors ${style}`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Rules({ lang, rangeId, range, speech, say }) {
  const rules = RULES[lang][rangeId];
  return (
    <Card className="overflow-hidden">
      <h3 className="border-b border-[var(--border)] px-5 py-3 font-bold">
        規則與對照表・{range.label} {range.sub}
      </h3>
      <ul className="list-disc space-y-1.5 px-5 py-3 pl-9 text-sm leading-relaxed">
        {rules.tips.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <ul className="grid border-t border-[var(--border)] sm:grid-cols-2">
        {rules.examples.map((x) => {
          const w = toWords(lang, x);
          const id = `num-ex-${x}`;
          const active = speech.speakingId === id;
          return (
            <li
              key={x}
              className={`flex items-center gap-3 border-b border-[var(--border)] px-5 py-2 sm:odd:border-r ${active ? 'bg-[var(--accent-soft)]' : ''}`}
            >
              <SpeakButton active={active} disabled={!speech.supported} label={`朗讀 ${w}`} onClick={() => say(id, w)} />
              <span className="w-12 shrink-0 text-right font-bold tabular-nums text-[var(--accent)]">{x}</span>
              <span className="min-w-0">{w}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

function agreeQuestion(prev) {
  let q;
  do {
    const n = ES_AGREE_NUMBERS[rand(0, ES_AGREE_NUMBERS.length - 1)];
    const noun = ES_NOUNS[rand(0, ES_NOUNS.length - 1)];
    q = { n, noun };
  } while (prev && q.n === prev.n && q.noun.w === prev.noun.w);
  const answer = esWords(q.n, { noun: true, fem: q.noun.fem });
  const wrongGender = esWords(q.n, { noun: true, fem: !q.noun.fem });
  const plain = toWords('es', q.n);
  const opts = [...new Set([answer, wrongGender, plain])];
  return { ...q, answer, opts: shuffle(opts) };
}

/** 西班牙文：數字＋名詞的陰陽性（un／una、-os／-as） */
function AgreeQuiz({ speech, say }) {
  const { stats, record } = useStats('es-num-agree');
  const [q, setQ] = useState(() => agreeQuestion());
  const [chosen, setChosen] = useState(null);
  const done = chosen !== null;
  const full = `${q.answer} ${q.noun.w}`;
  return (
    <Card className="overflow-hidden">
      <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] px-5 py-3 font-bold">
        <span>陰陽性練習・數字＋名詞</span>
        <span className="text-xs font-normal text-[var(--muted)]">
          📄 課堂筆記・答對 {stats.sessionCorrect}/{stats.sessionAnswered}
        </span>
      </h3>
      <div className="px-5 py-4">
        <p className="mb-1 text-sm text-[var(--muted)]">
          選出正確的寫法（{q.noun.w} 是{q.noun.fem ? '陰性' : '陽性'}）
        </p>
        <p className="mb-4 text-2xl font-semibold">
          <span className="text-[var(--accent)] tabular-nums">{q.n}</span> {q.noun.w}
          <span className="ml-2 text-base font-normal text-[var(--muted)]">
            {q.n} {q.noun.zh}
          </span>
        </p>
        <div className="grid gap-2 sm:grid-cols-3">
          {q.opts.map((o) => {
            let style = 'border-[var(--border)] hover:border-[var(--accent)]';
            if (done && o === q.answer) style = 'border-[var(--good)] bg-[var(--good-bg)] text-[var(--good)]';
            else if (done && o === chosen) style = 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]';
            else if (done) style = 'border-[var(--border)] opacity-60';
            return (
              <button
                key={o}
                disabled={done}
                onClick={() => {
                  setChosen(o);
                  record(o === q.answer);
                }}
                className={`rounded-lg border px-3 py-2 text-left transition-colors ${style}`}
              >
                {o} {q.noun.w}
              </button>
            );
          })}
        </div>
        {done && (
          <>
            <Feedback correct={chosen === q.answer}>
              <div className="flex items-center gap-2">
                <SpeakButton active={speech.speakingId === 'agree-a'} disabled={!speech.supported} label={`朗讀 ${full}`} onClick={() => say('agree-a', full)} />
                <span className="font-semibold">{full}</span>
              </div>
              <p className="mt-1 text-sm">
                {q.noun.fem
                  ? '陰性名詞：結尾的 uno → una，200–900 用 -ientas。'
                  : '陽性名詞：結尾的 uno → un，200–900 用 -ientos。'}
              </p>
            </Feedback>
            <div className="mt-4 flex justify-end">
              <button
                autoFocus
                onClick={() => {
                  setChosen(null);
                  setQ((p) => agreeQuestion(p));
                }}
                className="rounded-lg bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                下一題 →
              </button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

/** 課堂筆記：重點＋例句（西班牙文原句，義大利文對應） */
function ClassNotes({ lang, speech, say }) {
  const tips = lang === 'es' ? ES_NOTE_TIPS : IT_NOTE_TIPS;
  return (
    <Card className="overflow-hidden">
      <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] px-5 py-3 font-bold">
        <span>課堂筆記・數字例句</span>
        <span className="text-xs font-normal text-[var(--muted)]">📄 課堂筆記（101 樓）{lang === 'it' ? '・義大利文對應' : ''}</span>
      </h3>
      <ul className="list-disc space-y-1.5 px-5 py-3 pl-9 text-sm leading-relaxed">
        {tips.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <ul className="border-t border-[var(--border)]">
        {NOTE_SENTENCES.map((s) => {
          const text = s[lang];
          const id = `num-note-${s.id}`;
          const active = speech.speakingId === id;
          return (
            <li key={s.id} className={`flex gap-3 border-b border-[var(--border)] px-5 py-2.5 ${active ? 'bg-[var(--accent-soft)]' : ''}`}>
              <SpeakButton active={active} disabled={!speech.supported} label={`朗讀 ${text}`} onClick={() => say(id, speakable(text))} />
              <span className="w-12 shrink-0 pt-0.5 text-right font-bold tabular-nums text-[var(--accent)]">{s.n}</span>
              <div className="min-w-0">
                <p className="font-medium">{text}</p>
                <p className="text-sm text-[var(--muted)]">{s.zh}</p>
                {lang === 'es' && s.vocab && <p className="text-xs text-[var(--muted)]">📝 {s.vocab}</p>}
              </div>
            </li>
          );
        })}
      </ul>
      {lang === 'es' && (
        <details className="px-5 py-3 text-sm">
          <summary className="cursor-pointer text-[var(--muted)]">筆記拼字改正（{CORRECTIONS.length} 處）</summary>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {CORRECTIONS.map(([from, to]) => (
              <li key={from}>
                <span className="text-[var(--bad)] line-through">{from}</span> → <span className="text-[var(--good)]">{to}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </Card>
  );
}

/** 0–1000 西義對照表 */
function NumberTable({ lang }) {
  const esText = (n) => ES_TABLE_OVERRIDE[n] ?? toWords('es', n);
  return (
    <Card className="overflow-hidden">
      <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] px-5 py-3 font-bold">
        <span>數字對照表 0–1000</span>
        <span className="text-xs font-normal text-[var(--muted)]">📄 數字對照表</span>
      </h3>
      <div className="grid items-start gap-x-6 px-5 py-3 md:grid-cols-3">
        {NUMBER_TABLE.map((g) => (
          <table key={g.title} className="mb-3 w-full text-sm">
            <caption className="pb-1 text-left font-semibold text-[var(--accent)]">{g.title}</caption>
            <thead>
              <tr className="text-left text-xs text-[var(--muted)]">
                <th className="w-12 py-1 pr-2 text-right font-normal">數字</th>
                <th className={`py-1 pr-2 font-normal ${lang === 'es' ? 'text-[var(--text)]' : ''}`}>Español</th>
                <th className={`py-1 font-normal ${lang === 'it' ? 'text-[var(--text)]' : ''}`}>Italiano</th>
              </tr>
            </thead>
            <tbody>
              {g.rows.map((n) => (
                <tr key={n} className="border-t border-[var(--border)]">
                  <td className="py-1 pr-2 text-right font-bold tabular-nums">{n}</td>
                  <td className={`whitespace-nowrap py-1 pr-2 ${lang === 'es' ? 'font-medium' : 'text-[var(--muted)]'}`}>{esText(n)}</td>
                  <td className={`py-1 ${lang === 'it' ? 'font-medium' : 'text-[var(--muted)]'}`}>{toWords('it', n)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </Card>
  );
}

const MEASURE_ITEMS = MEASURE_GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g })));
const speakable = (t) => t.replace(/\/a\b/g, '');

/** 數字＋量詞：hay、pesar、durar、medir、grados、litros、millones de */
function MeasureNotes({ lang, speech, say }) {
  return (
    <Card className="overflow-hidden">
      <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] px-5 py-3 font-bold">
        <span>數字＋量詞・重量、距離、時間、身高、溫度、容量</span>
        <span className="text-xs font-normal text-[var(--muted)]">📄 課堂筆記（量詞）・西義對照</span>
      </h3>
      {MEASURE_GROUPS.map((g) => (
        <div key={g.id} className="border-b border-[var(--border)]">
          <p className="bg-[var(--surface-2)] px-5 py-1.5 text-sm">
            <span className="font-semibold text-[var(--accent)]">{g.verb[lang]}</span>
            <span className="ml-2 text-[var(--muted)]">{g.zh}</span>
          </p>
          <ul>
            {g.items.map((i) => {
              const text = i[lang];
              const id = `num-m-${i.id}`;
              const active = speech.speakingId === id;
              return (
                <li key={i.id} className={`flex gap-3 border-t border-[var(--border)] px-5 py-2 first:border-t-0 ${active ? 'bg-[var(--accent-soft)]' : ''}`}>
                  <SpeakButton active={active} disabled={!speech.supported} label={`朗讀 ${text}`} onClick={() => say(id, speakable(text))} />
                  <div className="min-w-0">
                    <p className="font-medium">{text}</p>
                    <p className="text-sm">
                      <span className="mr-1 rounded bg-[var(--surface-2)] px-1 text-[10px] font-bold">{lang === 'es' ? 'IT' : 'ES'}</span>
                      <span className="text-[var(--muted)]">{i[lang === 'es' ? 'it' : 'es']}</span>
                    </p>
                    <p className="text-sm text-[var(--muted)]">{i.zh}</p>
                    {lang === 'es' && i.note && <p className="text-xs text-[var(--muted)]">📝 {i.note}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {lang === 'es' && (
        <details className="px-5 py-3 text-sm">
          <summary className="cursor-pointer text-[var(--muted)]">筆記拼字改正（{MEASURE_CORRECTIONS.length} 處）</summary>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {MEASURE_CORRECTIONS.map(([from, to]) => (
              <li key={from}>
                <span className="text-[var(--bad)] line-through">{from}</span> → <span className="text-[var(--good)]">{to}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </Card>
  );
}

function measureQuestion(lang, prevId) {
  let item;
  do item = MEASURE_ITEMS[rand(0, MEASURE_ITEMS.length - 1)];
  while (item.id === prevId);
  const gapKey = `${lang}Gap`;
  const answer = item[gapKey];
  const pool = [...new Set(MEASURE_ITEMS.map((i) => i[gapKey]).filter((g) => g.toLowerCase() !== answer.toLowerCase()))];
  const opts = shuffle([answer, ...shuffle(pool).slice(0, 3)]);
  const at = item[lang].indexOf(answer);
  return { item, answer, opts, before: item[lang].slice(0, at), after: item[lang].slice(at + answer.length) };
}

/** 量詞填空：挑出句子裡缺的字 */
function MeasureQuiz({ lang, speech, say }) {
  const { stats, record } = useStats(`${lang}-num-measure`);
  const [q, setQ] = useState(() => measureQuestion(lang));
  const [chosen, setChosen] = useState(null);
  useEffect(() => {
    setQ(measureQuestion(lang));
    setChosen(null);
  }, [lang]);
  const done = chosen !== null;
  const text = q.item[lang];
  return (
    <Card className="overflow-hidden">
      <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] px-5 py-3 font-bold">
        <span>量詞填空</span>
        <span className="text-xs font-normal text-[var(--muted)]">
          📄 課堂筆記（量詞）・答對 {stats.sessionCorrect}/{stats.sessionAnswered}
        </span>
      </h3>
      <div className="px-5 py-4">
        <p className="mb-1 text-sm text-[var(--muted)]">選出空格裡的字：{q.item.zh}</p>
        <p className="mb-4 text-xl font-semibold leading-relaxed">
          {q.before}
          <span className={`mx-0.5 inline-block min-w-16 border-b-2 px-1 text-center ${done ? 'border-[var(--good)] text-[var(--good)]' : 'border-[var(--accent)]'}`}>
            {done ? q.answer : '\u00a0'}
          </span>
          {q.after}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {q.opts.map((o) => {
            let style = 'border-[var(--border)] hover:border-[var(--accent)]';
            if (done && o === q.answer) style = 'border-[var(--good)] bg-[var(--good-bg)] text-[var(--good)]';
            else if (done && o === chosen) style = 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]';
            else if (done) style = 'border-[var(--border)] opacity-60';
            return (
              <button
                key={o}
                disabled={done}
                onClick={() => {
                  setChosen(o);
                  record(o === q.answer);
                }}
                className={`rounded-lg border px-3 py-2 transition-colors ${style}`}
              >
                {o}
              </button>
            );
          })}
        </div>
        {done && (
          <>
            <Feedback correct={chosen === q.answer}>
              <div className="flex items-center gap-2">
                <SpeakButton active={speech.speakingId === 'measure-a'} disabled={!speech.supported} label={`朗讀 ${text}`} onClick={() => say('measure-a', speakable(text))} />
                <span className="font-semibold">{text}</span>
              </div>
              {lang === 'es' && q.item.note && <p className="mt-1 text-sm">{q.item.note}</p>}
            </Feedback>
            <div className="mt-4 flex justify-end">
              <button
                autoFocus
                onClick={() => {
                  setChosen(null);
                  setQ((p) => measureQuestion(lang, p.item.id));
                }}
                className="rounded-lg bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                下一題 →
              </button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
