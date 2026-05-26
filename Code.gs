// ╔══════════════════════════════════════════════════════════════════╗
// ║  PAINEL DE GASTOS MENSAIS — Code.gs                             ║
// ║  github.com/SEU_USUARIO/painel-gastos                           ║
// ╚══════════════════════════════════════════════════════════════════╝

const SHEET_ITEMS = 'items';
const SHEET_CATS  = 'cats';
const SHEET_META  = 'meta';

function doGet() {
  return HtmlService
    .createHtmlOutputFromFile('index')
    .setTitle('Painel de Gastos')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function initSheets(ss) {
  if (!ss.getSheetByName(SHEET_ITEMS)) {
    ss.insertSheet(SHEET_ITEMS).appendRow(['id','name','cat','rec','val','end','src']);
  }
  if (!ss.getSheetByName(SHEET_CATS)) {
    ss.insertSheet(SHEET_CATS).appendRow(['name','color']);
  }
  if (!ss.getSheetByName(SHEET_META)) {
    ss.insertSheet(SHEET_META).getRange('A1').setValue(1);
  }
}

function getData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  initSheets(ss);

  const iSheet = ss.getSheetByName(SHEET_ITEMS);
  const iLast  = iSheet.getLastRow();
  const items  = iLast < 2 ? [] :
    iSheet.getRange(2, 1, iLast - 1, 7).getValues()
      .filter(r => r[0] !== '')
      .map(r => ({
        id:   Number(r[0]),
        name: String(r[1]),
        cat:  String(r[2]),
        rec:  String(r[3]),
        val:  Number(r[4]),
        end:  r[5] ? String(r[5]) : null,
        src:  String(r[6] || '')
      }));

  const cSheet = ss.getSheetByName(SHEET_CATS);
  const cLast  = cSheet.getLastRow();
  const cats = [], catColors = {};
  if (cLast >= 2) {
    cSheet.getRange(2, 1, cLast - 1, 2).getValues()
      .filter(r => r[0] !== '')
      .forEach(r => { cats.push(String(r[0])); catColors[String(r[0])] = String(r[1]); });
  }

  const nextId = Number(ss.getSheetByName(SHEET_META).getRange('A1').getValue()) || 1;
  return { items, cats, catColors, nextId };
}

function saveData(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  initSheets(ss);

  const iSheet = ss.getSheetByName(SHEET_ITEMS);
  iSheet.clearContents();
  iSheet.appendRow(['id','name','cat','rec','val','end','src']);
  if (payload.items && payload.items.length > 0) {
    const rows = payload.items.map(it =>
      [it.id, it.name, it.cat, it.rec, Number(it.val), it.end || '', it.src || '']);
    iSheet.getRange(2, 1, rows.length, 7).setValues(rows);
  }

  const cSheet = ss.getSheetByName(SHEET_CATS);
  cSheet.clearContents();
  cSheet.appendRow(['name','color']);
  if (payload.cats && payload.cats.length > 0) {
    const rows = payload.cats.map(c => [c, payload.catColors[c] || '#999']);
    cSheet.getRange(2, 1, rows.length, 2).setValues(rows);
  }

  ss.getSheetByName(SHEET_META).getRange('A1').setValue(Number(payload.nextId) || 1);
  return { ok: true };
}
