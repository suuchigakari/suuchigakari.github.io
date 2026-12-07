// tools/asin-sheet/Code.gs（Google Apps Script）の文字列処理と、貼り付け時の動きを、偽のシートで確かめる。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

test('ASIN取得シート：URLからASINを取り出し、重複とエラーを表示する', () => {

const code=fs.readFileSync(new URL('../tools/asin-sheet/Code.gs', import.meta.url),'utf8');
// fake sheet
function makeSheet(name){const data=[];const formulas={};
 const cell=(r,c)=>((data[r-1]||[])[c-1]??'');
 const set=(r,c,v)=>{(data[r-1]=data[r-1]||[])[c-1]=v;};
 const sheet={getName:()=>name,data,
  getLastRow:()=>{for(let i=data.length;i>0;i--){if((data[i-1]||[]).some(v=>v!==''&&v!=null))return i;}return 0;},
  getMaxRows:()=>1000,
  getRange:(r,c,nr=1,nc=1)=>({getRow:()=>r,getColumn:()=>c,getLastRow:()=>r+nr-1,getLastColumn:()=>c+nc-1,getSheet:()=>sheet,
    getValues:()=>Array.from({length:nr},(_,i)=>Array.from({length:nc},(_,j)=>cell(r+i,c+j))),
    getDisplayValues(){return this.getValues();},
    setValues:(v)=>{v.forEach((row,i)=>row.forEach((x,j)=>set(r+i,c+j,x)));},
    setFormulas:(v)=>{v.forEach((row,i)=>row.forEach((x,j)=>set(r+i,c+j,x)));},
  })};
 return sheet;}
const sheet=makeSheet('ASIN取得');
const ctx={SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:(n)=>n==='ASIN取得'?sheet:null,toast(){}}),getUi:()=>({alert(){}})},console};
vm.createContext(ctx); vm.runInContext(code+';this.api={parseAsins_,buildSearchUrl_,evaluateRow_,onEdit,extractAllASIN,findDuplicates_};',ctx);
const A=ctx.api;
const u1='https://www.amazon.co.jp/SANIPAK-%E7%9C%81%E8%B3%87%E6%BA%90%E3%82%B4%E3%83%9F%E8%A2%8B-45L%C3%97200%E6%9E%9A-0-012mm-%E5%8F%8E%E7%B4%8D%E3%81%97%E3%82%84%E3%81%99%E3%81%8F%E5%8F%96%E3%82%8A%E5%87%BA%E3%81%97%E3%82%84%E3%81%99%E3%81%84/dp/B0G7F69CQR/ref=sr_1_1?dib=eyJ2&keywords=4902393599139&th=1';
assert.deepEqual([...A.parseAsins_(u1).asins],['B0G7F69CQR']);
assert.deepEqual([...A.parseAsins_('https://www.amazon.co.jp/dp/B09FX5YL1G').asins],['B09FX5YL1G']);
assert.deepEqual([...A.parseAsins_('amazon.co.jp/gp/product/b09fwsgtm2?psc=1').asins],['B09FWSGTM2']);
assert.deepEqual([...A.parseAsins_('https://www.amazon.co.jp/gp/aw/d/B0GY4XDNYS/').asins],['B0GY4XDNYS']);
assert.deepEqual([...A.parseAsins_('https://www.amazon.co.jp/dp/B0G7F69CQR\nhttps://www.amazon.co.jp/x/dp/B09FX5YL1G, https://www.amazon.co.jp/dp/B0G7F69CQR').asins],['B0G7F69CQR','B09FX5YL1G']);
assert.deepEqual([...A.parseAsins_('B0G7FJG337').asins],['B0G7FJG337']);
assert.match(A.parseAsins_('https://amzn.asia/d/abc123').problems[0],/短縮/);
assert.match(A.parseAsins_('https://www.amazon.com/dp/B0G7F69CQR').problems[0],/以外/);
assert.match(A.parseAsins_('https://www.rakuten.co.jp/').problems[0],/Amazon\.co\.jp の商品URLではありません/);
assert.match(A.parseAsins_('https://www.amazon.co.jp/s?k=abc').problems[0],/見つかりません/);
assert.equal(A.parseAsins_('https://www.amazon.co.jp/dp/B0G7F69CQRX').asins.length,0); // 11文字は不可
assert.equal(A.buildSearchUrl_('日本サニパック ','SA49'),'https://www.amazon.co.jp/s?k=%E6%97%A5%E6%9C%AC%E3%82%B5%E3%83%8B%E3%83%91%E3%83%83%E3%82%AF%20SA49');
assert.equal(A.buildSearchUrl_('',''),'');
const sp='https://www.amazon.co.jp/SANIPAK-x/dp/B0GY4XDNYS/ref=sxbs_pa_sp_search_thematic_btf_sspa?content-id=1&keywords=4902393599351';
assert.equal(A.parseAsins_(sp).sponsored,true);
assert.match(A.evaluateRow_('日本サニパック','4902393599351',sp).status,/^注意：広告枠/);
assert.deepEqual([...A.parseAsins_('https://www.amazon.co.jp/sspa/click?ie=UTF8&spc=abc&url=%2FSANIPAK%2Fdp%2FB0GY4XDNYS%2Fref%3Dsr_1_1_sspa%3Fkeywords%3Dx').asins],['B0GY4XDNYS']);
assert.equal(A.parseAsins_('https://www.amazon.co.jp/dp/B0G7F69CQR').sponsored,false);
// simulate paste of 3 rows A:B then D
const rows=[['サニパック','SA10'],['サニパック','SA13'],['ジャパックス','KT104']];
rows.forEach((r,i)=>{sheet.data[i+1]=[r[0],r[1]];});
A.onEdit({range:sheet.getRange(2,1,3,2)});
assert.match(sheet.data[1][2],/^=HYPERLINK\("https:\/\/www\.amazon\.co\.jp\/s\?k=/);
assert.match(sheet.data[1][5],/商品URL待ち/);
sheet.data[1][3]=u1; sheet.data[2][3]='https://www.amazon.co.jp/dp/B0G7F69CQR'; sheet.data[3][3]='https://amzn.asia/d/xyz';
A.onEdit({range:sheet.getRange(2,4,3,1)});
assert.match(sheet.data[1][5],/^重複：B0G7F69CQR は 行3 と同じ \/ 取得済み$/);
assert.match(sheet.data[3][5],/短縮/);
// fix duplicate
sheet.data[2][3]='https://www.amazon.co.jp/dp/B0G7FJG337';
A.onEdit({range:sheet.getRange(3,4,1,1)});
assert.equal(sheet.data[1][5],'取得済み'); assert.equal(sheet.data[2][5],'取得済み');
// edit outside input cols ignored
A.onEdit({range:sheet.getRange(2,6,1,1)});
A.extractAllASIN();
});
