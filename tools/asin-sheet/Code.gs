/**
 * Amazon ASIN 一括取得シート（Google Apps Script）
 *
 * 使い方の流れ：
 *   1. A列にメーカー名、B列に型番を入れる（10〜30行をまとめて貼り付けてよい）
 *   2. C列に Amazon.co.jp の検索リンクが自動でできる
 *   3. リンクを開いて商品を確かめ、商品ページの URL を D列に貼る（1つのセルに複数貼ってもよい）
 *   4. E列に ASIN、F列に取得状況が自動で出る（重複はF列に表示し、行を色付けする）
 *
 * Amazon へは一切アクセスしない（検索結果の取得・スクレイピングはしない）。
 * 検索リンクにはアソシエイトのトラッキングIDを付けない（自分用の確認リンクのため）。
 */

const SHEET_NAME = 'ASIN取得';
const HEADER_ROW = 1;
const FIRST_DATA_ROW = 2;
const COL = { MAKER: 1, MODEL: 2, LINK: 3, URL: 4, ASIN: 5, STATUS: 6 };
const HEADERS = ['メーカー名', '型番', 'Amazon検索リンク', '商品URL（手動で貼り付け）', 'ASIN', '取得状況'];
const SEARCH_BASE = 'https://www.amazon.co.jp/s?k=';

const STATUS = {
  EMPTY: '',
  NEED_INPUT: '未入力：メーカー名か型番を入れてください',
  WAIT_URL: '商品URL待ち：C列のリンクから商品を開き、URLをD列に貼ってください',
  OK: '取得済み',
  MULTI: '複数のASINがあります：正しい1件だけを残してください',
  DUP_PREFIX: '重複：',
  NOT_AMAZON: 'エラー：Amazon.co.jp の商品URLではありません',
  SHORT: 'エラー：短縮URL（amzn.asia など）は読めません。ブラウザで開いてから、アドレス欄の長いURLを貼ってください',
  OTHER_SITE: 'エラー：Amazon.co.jp 以外（.com など）のURLです',
  NOT_FOUND: 'エラー：URLにASINが見つかりません。商品ページ（/dp/ を含むURL）を貼ってください',
  SPONSORED: '注意：広告枠（スポンサー）の商品のURLです。検索した商品と違うことが多いので、商品名・型番を確かめてください',
};

// ---------------------------------------------------------------
// 文字列だけを扱う部分（シートに触らない）
// ---------------------------------------------------------------

/** メーカー名と型番から Amazon.co.jp の検索URLを作る。両方空なら空文字。 */
function buildSearchUrl_(maker, model) {
  const words = [maker, model]
    .map((v) => String(v == null ? '' : v).replace(/[\s　]+/g, ' ').trim())
    .filter((v) => v !== '');
  if (words.length === 0) return '';
  return SEARCH_BASE + encodeURIComponent(words.join(' '));
}

/** 検索URLを、セルに入れる HYPERLINK の式にする。 */
function buildLinkFormula_(url) {
  if (!url) return '';
  return '=HYPERLINK("' + url.replace(/"/g, '""') + '","Amazonで検索")';
}

/**
 * セルの文字列から ASIN を取り出す。
 * 対応する形：
 *   https://www.amazon.co.jp/dp/B0XXXXXXXX
 *   https://www.amazon.co.jp/商品名/dp/B0XXXXXXXX/ref=...   （/dp/ の前に商品名が入る形）
 *   https://www.amazon.co.jp/gp/product/B0XXXXXXXX
 *   https://www.amazon.co.jp/gp/aw/d/B0XXXXXXXX               （スマホ版）
 *   https://www.amazon.co.jp/exec/obidos/ASIN/B0XXXXXXXX
 *   ASIN だけ（B0XXXXXXXX）
 * 1つのセルに複数のURLがあれば、すべて取り出す（同じASINは1つにまとめる）。
 * @return {{asins: string[], problems: string[]}}
 */
function parseAsins_(text) {
  const result = { asins: [], problems: [], sponsored: false };
  const raw = String(text == null ? '' : text).trim();
  if (raw === '') return result;

  // 空白・改行・カンマ・読点で区切る（1セルに複数貼った場合）
  const tokens = raw.split(/[\s,、，]+/).filter((t) => t !== '');
  const pathRe = /(?:^|\/)(?:dp|gp\/product|gp\/aw\/d|exec\/obidos\/ASIN|o\/ASIN)\/([A-Za-z0-9]{10})(?=[\/?#&]|$)/;

  tokens.forEach((token) => {
    let t = token;
    try { t = decodeURIComponent(token); } catch (e) { /* そのまま使う */ }

    // ASIN だけが貼られた場合
    if (/^[A-Za-z0-9]{10}$/.test(t) && /[0-9]/.test(t)) {
      add_(result.asins, t.toUpperCase());
      return;
    }

    const hostMatch = t.match(/^(?:https?:\/\/)?([^\/?#]+)(\/[^?#]*)?/i);
    if (!hostMatch || t.indexOf('.') === -1) {
      add_(result.problems, STATUS.NOT_FOUND);
      return;
    }
    const host = hostMatch[1].toLowerCase();
    let path = hostMatch[2] || '';

    // 検索結果の広告枠（スポンサー）から開いた URL。ref に sspa が付くか、/sspa/click?…url=/dp/… の形になる
    if (/sspa/i.test(t)) result.sponsored = true;
    if (/\/sspa\/click/i.test(path)) {
      const inner = t.match(/[?&]url=([^&]+)/);
      if (inner) {
        let decoded = inner[1];
        try { decoded = decodeURIComponent(decoded); } catch (e) { /* そのまま */ }
        path = decoded.split(/[?#]/)[0];
      }
    }

    if (/(^|\.)(amzn\.asia|amzn\.to|a\.co)$/.test(host)) {
      add_(result.problems, STATUS.SHORT);
      return;
    }
    if (!/(^|\.)amazon\.co\.jp$/.test(host)) {
      add_(result.problems, /(^|\.)amazon\./.test(host) ? STATUS.OTHER_SITE : STATUS.NOT_AMAZON);
      return;
    }
    const m = path.match(pathRe);
    if (m) {
      add_(result.asins, m[1].toUpperCase());
    } else {
      add_(result.problems, STATUS.NOT_FOUND);
    }
  });
  return result;
}

function add_(list, value) {
  if (list.indexOf(value) === -1) list.push(value);
}

/**
 * 1行分の値から、検索リンク・ASIN・取得状況を決める（重複の判定は別）。
 * @return {{link: string, asin: string, status: string}}
 */
function evaluateRow_(maker, model, urlText) {
  const link = buildLinkFormula_(buildSearchUrl_(maker, model));
  const hasKey = link !== '';
  const hasUrl = String(urlText == null ? '' : urlText).trim() !== '';

  if (!hasKey && !hasUrl) return { link: '', asin: '', status: STATUS.EMPTY };
  if (!hasUrl) return { link: link, asin: '', status: STATUS.WAIT_URL };

  const parsed = parseAsins_(urlText);
  if (parsed.asins.length === 0) {
    return { link: link, asin: '', status: parsed.problems[0] || STATUS.NOT_FOUND };
  }
  let status = parsed.asins.length > 1 ? STATUS.MULTI + '（' + parsed.asins.length + '件）' : STATUS.OK;
  if (parsed.problems.length > 0) status += '（読めないURLもあります：' + parsed.problems[0].replace(/^エラー：/, '') + '）';
  if (!hasKey) status += '（メーカー名・型番が空です）';
  if (parsed.sponsored) status = STATUS.SPONSORED + '（' + status + '）';
  return { link: link, asin: parsed.asins.join(', '), status: status };
}

/**
 * E列の値の一覧から、ASIN ごとに出てくる行番号を集め、重複している行の注記を返す。
 * @param {string[]} asinCells E列の値（FIRST_DATA_ROW から順）
 * @return {Object<number, string>} 添字 → 「重複：行5・行9と同じASIN」
 */
function findDuplicates_(asinCells) {
  const rowsByAsin = {};
  asinCells.forEach((cell, i) => {
    String(cell == null ? '' : cell).split(/[\s,]+/).filter((a) => a !== '').forEach((asin) => {
      (rowsByAsin[asin] = rowsByAsin[asin] || []).push(i);
    });
  });
  const notes = {};
  Object.keys(rowsByAsin).forEach((asin) => {
    const idx = rowsByAsin[asin].filter((v, k, all) => all.indexOf(v) === k);
    if (idx.length < 2) return;
    idx.forEach((i) => {
      const others = idx.filter((j) => j !== i).map((j) => '行' + (j + FIRST_DATA_ROW));
      const note = STATUS.DUP_PREFIX + asin + ' は ' + others.join('・') + ' と同じ';
      notes[i] = notes[i] ? notes[i] + ' / ' + note : note;
    });
  });
  return notes;
}

// ---------------------------------------------------------------
// シートを操作する部分
// ---------------------------------------------------------------

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME);
}

/** 初期設定：シートを作り、見出し・列幅・色分けを設定する。何度実行してもよい（入力済みの値は消さない）。 */
function setupASIN() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  sheet.getRange(HEADER_ROW, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#f1f3f4');
  sheet.setFrozenRows(HEADER_ROW);
  [140, 160, 130, 360, 120, 420].forEach((w, i) => sheet.setColumnWidth(i + 1, w));
  sheet.getRange(FIRST_DATA_ROW, COL.URL, sheet.getMaxRows() - HEADER_ROW, 1).setWrap(true);
  // 型番が「001」のように 0 で始まっても消えないよう、A・B列は書式なしテキストにする
  sheet.getRange(FIRST_DATA_ROW, COL.MAKER, sheet.getMaxRows() - HEADER_ROW, 2).setNumberFormat('@');

  const statusRange = sheet.getRange(FIRST_DATA_ROW, COL.STATUS, sheet.getMaxRows() - HEADER_ROW, 1);
  const rowRange = sheet.getRange(FIRST_DATA_ROW, 1, sheet.getMaxRows() - HEADER_ROW, HEADERS.length);
  const fRef = '$F' + FIRST_DATA_ROW;
  const rules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=REGEXMATCH(' + fRef + ',"' + STATUS.DUP_PREFIX + '")')
      .setBackground('#f8d7da').setRanges([rowRange]).build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=REGEXMATCH(' + fRef + ',"^エラー")')
      .setBackground('#fff3cd').setRanges([rowRange]).build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=REGEXMATCH(' + fRef + ',"^(複数|注意)")')
      .setBackground('#ffe8cc').setRanges([rowRange]).build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=REGEXMATCH(' + fRef + ',"^取得済み")')
      .setFontColor('#1e7e34').setRanges([statusRange]).build(),
  ];
  sheet.setConditionalFormatRules(rules);

  refreshAll_(sheet);
  ss.setActiveSheet(sheet);
  SpreadsheetApp.getUi().alert('初期設定が終わりました。A列にメーカー名、B列に型番を入れてください。');
}

/** メニューを追加する（スプレッドシートを開いたときに自動で動く）。 */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('ASIN取得')
    .addItem('初期設定（最初に1回）', 'setupASIN')
    .addSeparator()
    .addItem('全行を更新（リンク・ASIN・重複）', 'extractAllASIN')
    .addItem('選択した行だけ更新', 'extractSelectedASIN')
    .addItem('ASINの一覧を表示（コピー用）', 'showAsinList')
    .addToUi();
}

/**
 * 編集したときに自動で動く。A・B・D列を編集・貼り付けした行をまとめて処理し、最後に重複を確かめる。
 * 30行を一度に貼り付けても1回で処理する。
 */
function onEdit(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  if (sheet.getName() !== SHEET_NAME) return;

  const startRow = Math.max(e.range.getRow(), FIRST_DATA_ROW);
  const endRow = e.range.getLastRow();
  if (endRow < startRow) return;
  const firstCol = e.range.getColumn();
  const lastCol = e.range.getLastColumn();
  const touchesInput = [COL.MAKER, COL.MODEL, COL.URL].some((c) => c >= firstCol && c <= lastCol);
  if (!touchesInput) return;

  updateRows_(sheet, startRow, endRow - startRow + 1);
  markDuplicates_(sheet);
}

/** 1行だけ ASIN を取り出す（スクリプトから行番号を渡して使う）。 */
function extractRowASIN(row) {
  const sheet = getSheet_();
  if (!sheet) throw new Error('シート「' + SHEET_NAME + '」がありません。メニューの「初期設定」を先に実行してください。');
  const r = Number(row);
  if (!(r >= FIRST_DATA_ROW)) throw new Error('行番号は ' + FIRST_DATA_ROW + ' 以上を指定してください。');
  updateRows_(sheet, r, 1);
  markDuplicates_(sheet);
}

/** 全行のリンク・ASIN・取得状況・重複を作り直す。 */
function extractAllASIN() {
  const sheet = getSheet_();
  if (!sheet) {
    SpreadsheetApp.getUi().alert('シート「' + SHEET_NAME + '」がありません。メニューの「初期設定」を先に実行してください。');
    return;
  }
  const n = refreshAll_(sheet);
  SpreadsheetApp.getActiveSpreadsheet().toast(n + '行を更新しました。', 'ASIN取得', 5);
}

/** 選択している行だけ更新する。 */
function extractSelectedASIN() {
  const sheet = getSheet_();
  const active = SpreadsheetApp.getActiveRange();
  if (!sheet || !active || active.getSheet().getName() !== SHEET_NAME) {
    SpreadsheetApp.getUi().alert('シート「' + SHEET_NAME + '」で、更新したい行を選んでから実行してください。');
    return;
  }
  const start = Math.max(active.getRow(), FIRST_DATA_ROW);
  const end = active.getLastRow();
  if (end < start) return;
  updateRows_(sheet, start, end - start + 1);
  markDuplicates_(sheet);
}

/** E列の ASIN を「メーカー名・型番・ASIN」のタブ区切りで表示する（そのまま別のシートに貼れる）。 */
function showAsinList() {
  const sheet = getSheet_();
  if (!sheet) return;
  const last = sheet.getLastRow();
  if (last < FIRST_DATA_ROW) {
    SpreadsheetApp.getUi().alert('まだ行がありません。');
    return;
  }
  const values = sheet.getRange(FIRST_DATA_ROW, 1, last - FIRST_DATA_ROW + 1, HEADERS.length).getDisplayValues();
  const lines = values
    .filter((r) => r[COL.ASIN - 1] !== '')
    .map((r) => [r[COL.MAKER - 1], r[COL.MODEL - 1], r[COL.ASIN - 1]].join('\t'));
  const text = lines.length ? lines.join('\n') : '（ASINが取れている行はありません）';
  const html = HtmlService.createHtmlOutput(
    '<p style="font:13px sans-serif">全選択（Ctrl+A / ⌘+A）してコピーしてください。' + lines.length + '件</p>' +
    '<textarea style="width:100%;height:320px;font:12px monospace" readonly>' +
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</textarea>'
  ).setWidth(560).setHeight(420);
  SpreadsheetApp.getUi().showModalDialog(html, 'ASINの一覧');
}

/** 指定した行の C・E・F列をまとめて書き込む。 */
function updateRows_(sheet, startRow, numRows) {
  if (numRows <= 0) return;
  const input = sheet.getRange(startRow, 1, numRows, COL.URL).getValues();
  const links = [];
  const outs = [];
  input.forEach((r) => {
    const res = evaluateRow_(r[COL.MAKER - 1], r[COL.MODEL - 1], r[COL.URL - 1]);
    links.push([res.link]);
    outs.push([res.asin, res.status]);
  });
  sheet.getRange(startRow, COL.LINK, numRows, 1).setFormulas(links);
  sheet.getRange(startRow, COL.ASIN, numRows, 2).setValues(outs);
}

/** 全行を処理して重複も付ける。処理した行数を返す。 */
function refreshAll_(sheet) {
  const last = sheet.getLastRow();
  if (last < FIRST_DATA_ROW) return 0;
  const n = last - FIRST_DATA_ROW + 1;
  updateRows_(sheet, FIRST_DATA_ROW, n);
  markDuplicates_(sheet);
  return n;
}

/**
 * 全行の E列を見て、重複している行の F列に注記を付ける。
 * 先に古い重複の注記を外してから付け直す（重複が解消した行は元の状態に戻る）。
 */
function markDuplicates_(sheet) {
  const last = sheet.getLastRow();
  if (last < FIRST_DATA_ROW) return;
  const n = last - FIRST_DATA_ROW + 1;
  const range = sheet.getRange(FIRST_DATA_ROW, COL.ASIN, n, 2);
  const values = range.getValues();
  const notes = findDuplicates_(values.map((r) => r[0]));
  let changed = false;
  const out = values.map((r, i) => {
    const parts = String(r[1]).split(' / ').filter((s) => s.indexOf(STATUS.DUP_PREFIX) !== 0);
    const cleaned = parts.length ? parts.join(' / ') : STATUS.OK;
    const next = notes[i] ? notes[i] + ' / ' + cleaned : cleaned;
    if (next !== r[1]) changed = true;
    return [r[0], next];
  });
  if (changed) range.setValues(out);
}
