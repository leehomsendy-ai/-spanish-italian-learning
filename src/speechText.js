/**
 * 把畫面上的文字轉成適合朗讀的文字（瀏覽器朗讀與預錄音檔共用）
 *   barato/a → barato, barata；A / B → A, B；去掉 ___、…、括號
 */
export function speechText(s) {
  return s
    .replace(/(\p{L}+)o\/a\b/gu, (_, w) => `${w}o, ${w}a`)
    .replace(/(\p{L}+)os\/-as\b/gu, (_, w) => `${w}os, ${w}as`) // doscientos/-as → doscientos, doscientas
    .replace(/\s·\s/g, ', ')
    .replace(/\s[/—]\s/g, ', ')
    .replace(/\s*／\s*/g, ', ')
    .replace(/_{2,}/g, ' ')
    .replace(/[()…]/g, ' ')
    .replace(/\s+([,.?!])/g, '$1')
    .replace(/\.\s*,/g, ',')
    .replace(/,\s*,/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 音檔清單的查詢鍵 */
export const audioKey = (lang, text) => `${lang}|${speechText(text)}`;

// 動詞表：哪些欄位要朗讀（依表頭判斷）——西／義文人稱變化、副動詞、例句、反身形式
const SPOKEN_HEADER = /^(yo|tú|él|usted|nosotros|vosotros|ellos|io|tu|lui|noi|voi|loro|副動詞|對話例句|例句|例子|動詞變化|反身$|Español$|Italiano$|Pregunta$|Domanda$)/;
const HAS_CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
const ONLY_DIGITS = /^[\d.,\s–-]+$/; // 純數字欄（例如 1.000）不念，改念旁邊的拼法

/** 動詞表一列要念的文字：第一欄＋人稱變化／例句欄，略過中文說明與「—」 */
export const rowSpeech = (headers, row) =>
  row
    .filter((c, ci) => ci === 0 || SPOKEN_HEADER.test(headers[ci]))
    .map((c) => c.replace(/[（(][^）)]*[\u3400-\u9fff][^）)]*[）)]/g, '').trim()) // 去掉括號裡的中文說明
    .filter((c) => c && c !== '—' && !HAS_CJK.test(c) && !ONLY_DIGITS.test(c))
    .join(', ');
