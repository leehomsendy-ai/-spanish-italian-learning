import { useEffect, useMemo, useRef, useState } from 'react';
import { LANGUAGES } from '../data/index.js';
import { THEMES, hasWord } from '../data/themes.js';
import { Card, Feedback, RateToggle, Segmented, SpeakButton, SpeechNotice } from './ui.jsx';

const ES = LANGUAGES.es.meta.speechLang;
const IT = LANGUAGES.it.meta.speechLang;

const VIEWS = [
  { value: 'list', label: '📑 對照表' },
  { value: 'quiz', label: '🎯 小測驗' },
];

// 測驗方向：[題目欄, 答案欄]（0 中文、1 西文、2 義文）
const DIRS = [
  { value: 'zh-es', label: '中→西', q: 0, a: 1 },
  { value: 'zh-it', label: '中→義', q: 0, a: 2 },
  { value: 'es-it', label: '西→義', q: 1, a: 2 },
  { value: 'it-es', label: '義→西', q: 2, a: 1 },
];
const COL_LANG = { 1: ES, 2: IT };
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

/** 主題單字：西班牙文與義大利文對照 */
export default function Themes({ data, speech, rate, setRate }) {
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [view, setView] = useState('list');
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  const say = (id, text, lang) => (speech.speakingId === id ? speech.stop() : speech.speak(id, text, lang, rate));

  return (
    <div className="space-y-4">
      <Card className="space-y-3 px-5 py-4">
        <div>
          <h2 className="text-lg font-bold">🗂️ 主題單字・西義對照</h2>
          <p className="text-sm text-[var(--muted)]">
            同一個意思，西班牙文和義大利文怎麼說？很多字長得像，但冠詞、陰陽性和拼字常常不同，也有長得一樣、意思卻不同的「假朋友」。
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {THEMES.map((t) => {
            const active = t.id === themeId;
            return (
              <button
                key={t.id}
                onClick={() => setThemeId(t.id)}
                aria-pressed={active}
                className={`min-w-0 rounded-xl border px-3 py-2 text-left transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'
                }`}
              >
                <span className="block truncate text-sm font-medium">
                  <span aria-hidden="true">{t.icon}</span> {t.title}
                </span>
                <span className="block truncate text-xs text-[var(--muted)]">
                  {t.words.length} 個・{t.sub}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
          <Segmented label="模式" value={view} onChange={setView} options={VIEWS} size="sm" />
          <RateToggle rate={rate} onChange={setRate} />
        </div>
        <SpeechNotice speech={speech} lang={data.meta.speechLang} langName={data.meta.nameZh} />
      </Card>

      {view === 'list' ? (
        <WordList theme={theme} speech={speech} say={say} rate={rate} />
      ) : (
        <Quiz key={theme.id} theme={theme} defaultDir={data.meta.code === 'it' ? 'zh-it' : 'zh-es'} say={say} />
      )}
    </div>
  );
}

const READ_MODES = [
  { value: 'both', label: '🇪🇸→🇮🇹 交替' },
  { value: 'es', label: '🇪🇸 西文' },
  { value: 'it', label: '🇮🇹 義文' },
];

function WordList({ theme, speech, say, rate }) {
  const [readMode, setReadMode] = useState('both');
  const listRef = useRef(null);
  const playingAll = typeof speech.speakingId === 'string' && speech.speakingId.startsWith(`th-${theme.id}-`) && speech.speakingId.endsWith('#all');

  // 全部朗讀時，把正在念的那一列捲到畫面中
  useEffect(() => {
    if (!playingAll) return;
    const row = listRef.current?.querySelector(`[data-row="${speech.speakingId.split('-').slice(0, -1).join('-')}"]`);
    row?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }, [speech.speakingId, playingAll]);

  const readAll = () => {
    if (playingAll) return speech.stop();
    const items = [];
    theme.words.forEach(([, es, it], i) => {
      const id = `th-${theme.id}-${i}`;
      if (readMode !== 'it' && hasWord(es)) items.push({ id: `${id}-es#all`, text: es, lang: ES, gap: readMode === 'both' ? 250 : 600 });
      if (readMode !== 'es' && hasWord(it)) items.push({ id: `${id}-it#all`, text: it, lang: IT, gap: 600 });
    });
    speech.speakSequence(items, ES, rate);
  };
  const isActive = (id) => speech.speakingId === id || speech.speakingId === `${id}#all`;

  return (
    <Card className="px-4 py-4 sm:px-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">
          <span aria-hidden="true">{theme.icon}</span> {theme.title}
          <span className="ml-2 text-sm font-normal text-[var(--muted)]">{theme.sub}</span>
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented label="朗讀方式" size="sm" value={readMode} onChange={setReadMode} options={READ_MODES} />
          <button
            onClick={readAll}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              playingAll ? 'bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)]' : 'bg-[var(--accent)] text-white'
            }`}
          >
            {playingAll ? '⏹ 停止' : '▶ 全部朗讀'}
          </button>
        </div>
      </div>
      <div className="mb-2 hidden grid-cols-[8rem_1fr_1fr] gap-3 border-b border-[var(--border)] pb-2 text-xs font-semibold text-[var(--muted)] sm:grid">
        <span>中文</span>
        <span>🇪🇸 Español</span>
        <span>🇮🇹 Italiano</span>
      </div>
      <ul ref={listRef} className="divide-y divide-[var(--border)]">
        {theme.words.map(([zh, es, it, note], i) => {
          const id = `th-${theme.id}-${i}`;
          return (
            <li key={id} data-row={id} className={`scroll-mt-44 scroll-mb-4 py-2.5 ${isActive(`${id}-es`) || isActive(`${id}-it`) ? 'bg-[var(--accent-soft)] -mx-2 px-2 rounded-lg' : ''}`}>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[8rem_1fr_1fr] sm:items-center sm:gap-3">
                <span className="text-sm font-medium">{zh}</span>
                <Word flag="🇪🇸" word={es} active={isActive(`${id}-es`)} onSpeak={() => say(`${id}-es`, es, ES)} />
                <Word flag="🇮🇹" word={it} active={isActive(`${id}-it`)} onSpeak={() => say(`${id}-it`, it, IT)} />
              </div>
              {note && <p className="mt-1 text-xs leading-relaxed text-[var(--muted)] sm:pl-[8.75rem]">💡 {note}</p>}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function Word({ flag, word, active, onSpeak }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="sm:hidden" aria-hidden="true">
        {flag}
      </span>
      {hasWord(word) ? (
        <>
          <span className="min-w-0 flex-1 break-words">{word}</span>
          <SpeakButton onClick={onSpeak} active={active} />
        </>
      ) : (
        <span className="text-[var(--muted)]">（沒有對應）</span>
      )}
    </span>
  );
}

function Quiz({ theme, defaultDir, say }) {
  const [scope, setScope] = useState('theme');
  const [dirId, setDirId] = useState(defaultDir);
  const dir = DIRS.find((d) => d.value === dirId);
  const pool = useMemo(() => {
    const words = scope === 'all' ? THEMES.filter((t) => t.id !== 'false-friends').flatMap((t) => t.words) : theme.words;
    return words.filter((w) => hasWord(w[dir.q]) && hasWord(w[dir.a]));
  }, [scope, theme, dir]);

  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ ok: 0, n: 0 });

  const q = useMemo(() => {
    const item = pool[Math.floor(Math.random() * pool.length)];
    const others = shuffle(pool.filter((w) => w[dir.a] !== item[dir.a])).slice(0, 3);
    return { item, options: shuffle([item, ...others].map((w) => w[dir.a])) };
  }, [pool, dir, round]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setPicked(null);
    setScore({ ok: 0, n: 0 });
  }, [scope, dirId]);

  const answer = q.item[dir.a];
  const choose = (opt) => {
    if (picked) return;
    setPicked(opt);
    setScore((s) => ({ ok: s.ok + (opt === answer ? 1 : 0), n: s.n + 1 }));
    say('th-quiz-a', answer, COL_LANG[dir.a]);
  };
  const next = () => {
    setPicked(null);
    setRound((r) => r + 1);
  };

  const qText = q.item[dir.q];
  return (
    <Card className="space-y-4 px-5 py-5">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          label="範圍"
          size="sm"
          value={scope}
          onChange={setScope}
          options={[
            { value: 'theme', label: `${theme.icon} ${theme.title}` },
            { value: 'all', label: '🌐 全部主題' },
          ]}
        />
        <Segmented label="方向" size="sm" value={dirId} onChange={setDirId} options={DIRS} />
      </div>
      <p className="text-sm text-[var(--muted)]">
        得分 {score.ok}/{score.n}
        {score.n > 0 && `（${Math.round((score.ok / score.n) * 100)}%）`}
      </p>
      <div className="flex items-center gap-3">
        <p className="text-xl font-bold">{qText}</p>
        {dir.q > 0 && <SpeakButton onClick={() => say('th-quiz-q', qText, COL_LANG[dir.q])} />}
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {q.options.map((opt) => {
          const state = !picked ? '' : opt === answer ? 'good' : opt === picked ? 'bad' : 'dim';
          return (
            <button
              key={opt}
              onClick={() => choose(opt)}
              disabled={!!picked}
              className={`rounded-xl border px-4 py-2.5 text-left transition-colors ${
                state === 'good'
                  ? 'border-[var(--good)] bg-[var(--good-bg)]'
                  : state === 'bad'
                    ? 'border-[var(--bad)] bg-[var(--bad-bg)]'
                    : state === 'dim'
                      ? 'border-[var(--border)] opacity-50'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked && (
        <Feedback correct={picked === answer}>
          <p>
            {q.item[0]}：🇪🇸 {q.item[1]}・🇮🇹 {q.item[2]}
          </p>
          {q.item[3] && <p className="mt-1 text-[var(--muted)]">💡 {q.item[3]}</p>}
          <button onClick={next} className="mt-3 rounded-lg bg-[var(--accent)] px-4 py-1.5 text-sm font-medium text-white">
            下一題 →
          </button>
        </Feedback>
      )}
    </Card>
  );
}
