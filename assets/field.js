'use strict';
window.hxOpen=function(first,port){
const sky="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0ODAgMzAwIiBmaWxsPSJub25lIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZmFjZSIgeDI9IjEiIHkyPSIuNTUiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9Ii45NyIvPgogICAgICA8c3RvcCBvZmZzZXQ9Ii4zNiIgc3RvcC1jb2xvcj0iI2E0ZTFmZiIgc3RvcC1vcGFjaXR5PSIuODUiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIuNjQiIHN0b3AtY29sb3I9IiNlOGZjZmYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjN2NjN2YxIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJzaWRlIiB4Mj0iLjkiIHkyPSIuOSI+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMyMDg2YzQiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIuNyIgc3RvcC1jb2xvcj0iIzUzYjZlZCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjMGVkZmYiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImZsb29yIiB4Mj0iMCIgeTI9IjEiPgogICAgICA8c3RvcCBzdG9wLWNvbG9yPSIjYTZlY2ZmIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzQyOThkNyIgc3RvcC1vcGFjaXR5PSIuNiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxyYWRpYWxHcmFkaWVudCBpZD0iZ2xvdyI+CiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNmZmYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iI2UyZmNmZiIgc3RvcC1vcGFjaXR5PSIuNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4M2RhZmEiIHN0b3Atb3BhY2l0eT0iMCIvPgogICAgPC9yYWRpYWxHcmFkaWVudD4KICAgIDxwYXR0ZXJuIGlkPSJsaWdodCIgd2lkdGg9IjE5IiBoZWlnaHQ9IjYiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cGF0aCBmaWxsPSIjMjU3ZmI4IiBvcGFjaXR5PSIuNTgiIGQ9Ik0yIC41aDE1djMuNUgyeiIvPgogICAgICA8cGF0aCBkPSJNMCA1LjRIMTlNOC41IDBWNCIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9Ii45Ii8+CiAgICA8L3BhdHRlcm4+CiAgICA8cGF0dGVybiBpZD0iZGFyayIgd2lkdGg9IjE0IiBoZWlnaHQ9IjYiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cGF0aCBmaWxsPSIjMTc1NTg4IiBvcGFjaXR5PSIuNTYiIGQ9Ik0yIDBoMTB2NEgyeiIvPgogICAgICA8cGF0aCBkPSJNMCA1SDE0TTcgMFY1IiBzdHJva2U9IiNkN2Y5ZmYiIHN0cm9rZS13aWR0aD0iLjY2Ii8+CiAgICA8L3BhdHRlcm4+CiAgICA8ZyBpZD0idG93ZXIiIHN0cm9rZT0iIzQ2OWNjZSIgc3Ryb2tlLXdpZHRoPSIuODUiPgogICAgICA8cGF0aCBmaWxsPSJ1cmwoI2Zsb29yKSIgZD0iTTAgMCA0MC0xNiAxNTQgOSAxMTQgMjVaIi8+CiAgICAgIDxnIHRyYW5zZm9ybT0ibWF0cml4KDEgLjIxOTMgMCAxIDAgMCkiPgogICAgICAgIDxyZWN0IHdpZHRoPSIxMTQiIGhlaWdodD0iMTgwIiBmaWxsPSJ1cmwoI2ZhY2UpIi8+CiAgICAgICAgPHJlY3QgeT0iNiIgd2lkdGg9IjExNCIgaGVpZ2h0PSIxNjgiIGZpbGw9InVybCgjbGlnaHQpIi8+CiAgICAgICAgPHBhdGggZD0iTTAgMEgxMTQgTTAgNkgxMTQgTTAgMTc0SDExNCBNMCAxODBIMTE0IE0xIDBWMTgwTTExMyAwVjE4ME0xOSA2VjE3NE05NSA2VjE3NCIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyLjEiLz4KICAgICAgICA8cGF0aCBkPSJNMzQgMGg2djE4MGgtNnpNNzQgMGg2djE4MGgtNnoiIGZpbGw9InVybCgjZmFjZSkiIHN0cm9rZT0id2hpdGUiLz4KICAgICAgICA8cGF0aCBkPSJNNCAxMzJIMTEwTTQgNjZIMTEwIiBzdHJva2U9IiMxMDhjY2MiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgICA8L2c+CiAgICAgIDxnIHRyYW5zZm9ybT0ibWF0cml4KDEgLS40IDAgMSAxMTQgMjUpIj4KICAgICAgICA8cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iMTgwIiBmaWxsPSJ1cmwoI3NpZGUpIi8+CiAgICAgICAgPHJlY3QgeD0iMSIgeT0iNiIgd2lkdGg9IjM4IiBoZWlnaHQ9IjE2OCIgZmlsbD0idXJsKCNkYXJrKSIgb3BhY2l0eT0iLjg4Ii8+CiAgICAgICAgPHBhdGggZD0iTTAgNkg0MCBNMCAxNzRINDBNMiAwVjE4MCBNMzggMFYxODAgTTE0IDBWMTgwIiBzdHJva2U9IiNjY2Y3ZmYiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgICA8L2c+CiAgICAgIDxwYXRoIGQ9Ik0wIDAgNDAtMTYgMTU0IDkgMTE0IDI1IDAgMFpNMTUtMSA0NC0xMiAxMzggOSAxMTEgMjBaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMS43Ii8+CiAgICAgIDxwYXRoIGQ9Ik01MiAyIDc1LTcgMTEwIDEgODYgMTBaIiBmaWxsPSIjZWVmY2ZmIi8+CiAgICAgIDxwYXRoIGQ9Ik01MiAyVi04TDg2LTFWMTBaIiBmaWxsPSJ1cmwoI2ZhY2UpIi8+CiAgICAgIDxwYXRoIGQ9Ik04Ni0xIDExMC0xMFYxTDg2IDEwWiIgZmlsbD0idXJsKCNzaWRlKSIvPgogICAgICA8cGF0aCBkPSJNNTItOCA3NS0xNyAxMTAtMTAgODYtMVoiIGZpbGw9IiNmMWZlZmYiLz4KICAgIDwvZz4KICAgIDxnIGlkPSJtYXJrZXIiPgogICAgICA8Y2lyY2xlIHI9IjYiIGZpbGw9InVybCgjZ2xvdykiLz4KICAgICAgPGNpcmNsZSByPSIzIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjMTU5ZWRhIiBzdHJva2Utd2lkdGg9IjEuNSIvPgogICAgPC9nPgogIDwvZGVmcz4KICA8ZWxsaXBzZSBjeD0iMjUxIiBjeT0iMjExIiByeD0iMjI4IiByeT0iOTYiIGZpbGw9InVybCgjZ2xvdykiLz4KICA8ZyBzdHJva2U9IiMxZDkyY2IiIG9wYWNpdHk9Ii40MyIgc3Ryb2tlLXdpZHRoPSIuODUiPgogICAgPHBhdGggZD0iTTI3IDIzNiAyOTIgMTQyIDQ3NCAxOTBNMTIgMTgzIDM0MiAyNzYgNDY1IDIzNE01IDIxNyAyOTQgMjk0TTg3IDI3MiA0NTEgMTUzTTM0NiA5VjI3M00xMzIgMzJWMjQ4TTI0MiAyVjI4MCIgc3Ryb2tlLWRhc2hhcnJheT0iNSA2Ii8+CiAgICA8ZWxsaXBzZSBjeD0iMjUyIiBjeT0iMjIzIiByeD0iMTk2IiByeT0iNTciLz4KICAgIDxlbGxpcHNlIGN4PSIyNTIiIGN5PSIyMjMiIHJ4PSIyMjIiIHJ5PSI2OCIgc3Ryb2tlLWRhc2hhcnJheT0iMSA2IiBzdHJva2Utd2lkdGg9IjIuNSIvPgogICAgPHBhdGggZD0iTTE2MyA2NUg5M0w2NiA5Mkg0MU0zNjMgMTEyaDQ3bDIzLTIzaDMxTTExMSAxNDJINjhsLTIxIDIxSDIxTTM2MSAxNzdoNjFsMTcgMTdoMTciLz4KICA8L2c+CiAgPGcgc3Ryb2tlPSIjZmJmZmZmIiBzdHJva2Utd2lkdGg9IjIuMyI+CiAgICA8cGF0aCBkPSJNNjAgMjM1QTE5NiA1NyAwIDAgMCAxNDQgMjcwTTM0OCAyNzNBMTk2IDU3IDAgMCAwIDQ0NiAyMTMiLz4KICAgIDxwYXRoIGQ9Ik0xOTQgMjkwcTU3IDQgOTUgMCIvPgogIDwvZz4KICA8ZyBzdHJva2U9IiM0NTlhY2EiIHN0cm9rZS13aWR0aD0iMSI+CiAgICA8cGF0aCBkPSJNODEgMjAxIDI1MSAxNTIgNDE4IDIwMVYyMDlMMjUwIDI2OCA4MSAyMTBaIiBmaWxsPSJ1cmwoI3NpZGUpIi8+CiAgICA8cGF0aCBkPSJNODEgMjAxIDI1MSAxNDQgNDE4IDIwMSAyNTAgMjU5WiIgZmlsbD0idXJsKCNmbG9vcikiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPHBhdGggZD0iTTkyIDE5MyAyNTEgMTM4IDQwOSAxOTNWMjAyTDI1MCAyNTMgOTIgMjAxWiIgZmlsbD0idXJsKCNmYWNlKSIvPgogICAgPHBhdGggZD0iTTkyIDE5MyAyNTEgMTM4IDQwOSAxOTMgMjUwIDI0NVoiIGZpbGw9IiNlNGZhZmYiIHN0cm9rZT0iI2ZmZiIvPgogIDwvZz4KICA8dXNlIGhyZWY9IiN0b3dlciIgdHJhbnNmb3JtPSJtYXRyaXgoLTEgLjA4IDAgLjkyIDM4MyAxNykiLz4KICA8dXNlIGhyZWY9IiN0b3dlciIgdHJhbnNmb3JtPSJtYXRyaXgoMSAuMDY1IDAgMSAxMTYgMTgpIi8+CiAgPHBhdGggZD0iTTExMCAxOTggMjMxIDIzMiAzODQgMTgzTTIzMSAyMzJ2NiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dXNlIGhyZWY9IiNtYXJrZXIiIHg9IjIzMSIgeT0iMjMyIi8+PHVzZSBocmVmPSIjbWFya2VyIiB4PSI0MSIgeT0iOTIiLz4KICA8dXNlIGhyZWY9IiNtYXJrZXIiIHg9IjQ2NCIgeT0iODkiLz48dXNlIGhyZWY9IiNtYXJrZXIiIHg9IjM0OCIgeT0iMjczIi8+CiAgPHVzZSBocmVmPSIjbWFya2VyIiB4PSIyMSIgeT0iMTYzIi8+PHVzZSBocmVmPSIjbWFya2VyIiB4PSI0NTYiIHk9IjE5NCIvPgo8L3N2Zz4K";
const symbols={
 home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',
 users:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7.5a4 4 0 1 0-8 0 4 4 0 0 0 8 0M16 4a4 4 0 0 1 0 7.4M18 15a4.5 4.5 0 0 1 4 4.5V21',
 room:'M2 21h20M4 21V4l10-2v19M14 8h6v13M8 7h2M8 11h2M8 15h2M17 12h.5M17 16h.5',
 doc:'M5 3h14v18H5zM9 8h6M9 12h4M9 16h4',
 check:'M4 5h3M4 12h3M4 19h3m4-14h9m-9 7h9m-9 7h9',
 clipboard:'M8 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M8 3h8v4H8zM8 14l3 3 5-6',
 map:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 reset:'M3 11a9 9 0 1 1 2.3 7M3 5v6h6',
 phone:'M5 3h3l2 5-2.2 2.4a16 16 0 0 0 5.9 5.9L16 14l5 2v3a2 2 0 0 1-2.1 2A18.4 18.4 0 0 1 3 5.1 2 2 0 0 1 5 3Z',
 call:'M5 3h3l2 5-2.2 2.4a16 16 0 0 0 5.9 5.9L16 14l5 2v3a2 2 0 0 1-2.1 2A18.4 18.4 0 0 1 3 5.1 2 2 0 0 1 5 3ZM15 4v5h5m-5 0 6-6',
 cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2',
 pen:'m4 16 13-13a2 2 0 0 1 3 3L7 19l-4 1zM14 6l4 4M12 21h9',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 arr:'M5 12h14m-6-6 6 6-6 6',arrow:'m9 6 6 6-6 6',
 cross:'m6 6 12 12m0-12L6 18',good:'m4 12 5 5L20 6',
 search:'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0m-2 5 6 6',
 car:'M4 17v3m16-3v3M2 11l3-1 2-5h10l2 5 3 1v6H2zM5 10h14M5 14h2m10 0h2',
 shield:'M12 2 4 5v6c0 6 8 11 8 11s8-5 8-11V5zM8.5 12l2.4 2.4 4.6-5',
};


'use strict';
const e=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const copy=v=>JSON.parse(JSON.stringify(v));
const uid=()=>crypto.randomUUID();
const shift=(day,n=0)=>new Date(Date.parse(day+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
const now=()=>new Date(Date.now()+28800000).toISOString().slice(0,19);
const today=()=>now().slice(0,10), day=n=>shift(today(),n), md=s=>String(s||'').slice(5,10).replace('-','/');
const cash=n=>(Number(n)||0).toLocaleString('zh-TW',{maximumFractionDigits:4});
const sources=['FB','POP','路過','591','公車','ET','介紹','網路','樂居','邀約','RD','YT','待確認'];
const areas=['三民','左營','鼓山','仁武','苓雅','鳥松','橋頭','大社','楠梓','鳳山','市區','市郊區','外縣市','待確認'];
const stages=['下訂','簽約','對保','驗屋','複驗','交屋'],funds={下訂:'下訂',簽約:'簽約',對保:'對保',複驗:'完稅'},planKeys=['下訂','簽約','對保','完稅','貸款'];
const head11=['id','案場','訪客日期','接待人員','訪客類別','年齡區間','居住行政區','職業','來源管道','需求房型','賞屋戶別'];
const visitAreas=areas.map((a,i)=>i<10?a+'區':a);
const unitKey=s=>String(s||'').trim().toUpperCase().replaceAll('樓','F').replace(/[\/／ ]/g,'-').replace(/^(\w\d)-(\d+)$/,'$1-$2F');
const pkKey=v=>v.level.slice(0,-1)+'-'+v.id.match(/^[0-9]+[A-Z]?/)[0];
const homes=new Map(),parks=new Map();
const full=p=>p.賞屋戶別&&p.樓層?unitKey(p.賞屋戶別+'-'+p.樓層):'';
const valid=r=>r&&r.status==='available';
const formal=p=>p.成交狀態==='正式成交'&&!['取消','已取消','退戶'].includes(p.簽約狀態);
const order=(a,b)=>String(b.訪客日期).localeCompare(a.訪客日期)||String(b.建立時間).localeCompare(a.建立時間);
const records=()=>db.customers.filter(visible);
function clientsList(){
 const by=new Map();for(const r of records().reverse().sort(order)){if(!by.has(r.personId))by.set(r.personId,r)}
 return [...by.values()];
}
const client=id=>clientsList().find(p=>p.personId===id);
const related=(table,id)=>db[table].filter(r=>r.personId===id&&visible(r));
const activeTasks=()=>db.tasks.filter(t=>visible(t)&&!t.取消);
function blankDeposit(t){return !t.下訂日期&&!t.下訂完成時間}
function nextStage(t){
 if(['已完成','完成'].includes(t.狀態)||t.目前流程==='已完成'||t.交屋完成時間)return '';
 return stages.find(k=>!t[k+'完成時間']&&!(k==='下訂'&&blankDeposit(t)))||'';
}
function isSold(id){return db.customers.some(x=>formal(x)&&HXDeals.keys(x.成交戶別,false).includes(id))}
function available(id){return valid(homes.get(id))&&!isSold(id)}
function soldPark(id){return db.customers.some(x=>formal(x)&&HXDeals.overlap(x.車位編號,id,true))}
const parkOK=id=>valid(parks.get(id))&&!soldPark(id);
function noteFollow(d,p,desc,date){
 const r=d.customers.find(x=>x.id===p.id);if(!r||!visible(r))throw Error('客戶未開放。');
 const note={id:uid(),customerId:p.id,personId:p.personId,記錄日期:today(),建立時間:now(),內容:desc,下次追蹤日:date,接待人員:r.接待人員,建立者姓名:mine()};
 r.下次追蹤日=date;r.接待補充=desc;d.followUps.unshift(note);return note;
}
function nextVisit(d,p,a,edits){
 if(!p||!visible(p))throw Error('找不到可接待的客戶。');
 if(a&&!['待到訪','待回籠'].includes(a.狀態))throw Error('預約已處理。');
 const active=d.customers.filter(x=>x.personId===p.personId&&!x.prospect);
 if(active.some(x=>formal(x)))throw Error('已成交客戶請改用已購進度，保留原成交紀錄。');
 const r={...p,...edits,id:uid(),訪客日期:today(),建立時間:now(),訪客類別:active.length?'回籠':'初訪',prospect:false,建立者姓名:mine(),下次追蹤日:edits.下次追蹤日||'',接待補充:''};
 // 新到場沿原接待紀錄尾端附加，初訪才把預約轉為同一張卡，排序由畫面負責。
 if(p.prospect){
  const slot=d.customers.findIndex(x=>x.id===p.id&&x.prospect);
  if(slot<0)throw Error('預約已轉入來客。');
  r.id=p.id;d.customers[slot]=r;
 }else d.customers.push(r);
 if(a){a.狀態=active.length?'已回訪':'已轉客戶';a.visitId=r.id;}
 return r;
}

const rights=first.modules,mine=()=>first.staff,visible=r=>!!r&&(r.接待人員||r.負責人||r.建立者姓名)===mine();
let db=first,STOCK=first.inventory||{units:[],parking:[],warning:'房車查詢未開放。'},MAPDATA,refreshing=false,writing=false,unsure=null,connected=true,renews=false,lastAt=Date.now();
// 只有收到伺服器確認的新增紀錄能先呈現。下一筆送出前先等完整同步。
let postSaveSync=null;
function syncConfirmedRow(table,row){
 db[table]=[...db[table],row];
 postSaveSync=Promise.resolve().then(async()=>{
  try{
   const state=await port.send('fieldRead');
   if(!state[table]?.some(x=>x.id===row.id))throw Error('尚未讀回新增紀錄');
   take(state);lastAt=Date.now();connected=true;renews=false;
   if(!writing&&port.active()&&!$('#modal').open&&!$('#hxPriceProjection')&&!$('#universal')?.value&&!document.activeElement?.matches('input,select,textarea')&&!dailyTeam)draw();
  }catch{
   offline();notice('已儲存，清單同步未完成，請按更新，勿重送。');
  }finally{postSaveSync=null;badConnection()}
 });
}
let lastSaved='';
const logs=[];
function take(s){
 if(s.actor!==first.actor||s.staff!==first.staff||!s.modules||Object.keys({...s.modules,...rights}).some(key=>s.modules[key]!==rights[key])){window.parent.location.reload();throw Error('登入或權限已變更。')}
 db=s;db.receipts=logs;STOCK=s.inventory||{units:[],parking:[],warning:'未開放查詢'};renewStock()
}
function renewStock(){
 homes.clear();parks.clear();
 for(const x of STOCK.units)homes.set(x.id,x);
 for(const x of STOCK.parking)parks.set(pkKey(x),x);
 carRows=[...parks].map(([key,row])=>({...row,key,isCar:true}));
 unitRows=[...homes].map(([key,row])=>({...row,key}));
}
function offline(){
 connected=false;
 $('#hxPriceProjection')?.close();
 for(const x of [...STOCK.units,...STOCK.parking])if(x.status==='available'){x.status='pending';x.statusLabel='待核對'}
 STOCK.warning='連線中斷，售況請向控台核對。';renewStock()
}
function badConnection(){
 const bar=$('#connection');
 bar.textContent=unsure?reviewMessage(unsure):!connected?'尚未重新連線，暫停送出，售況待確認。':renews?'另有同仁更新，請儲存前先核對。':'';
 bar.hidden=!bar.textContent;
}
async function refresh(force=false,silent=false){
 if(postSaveSync)return postSaveSync;
 if(writing||refreshing||!port.active()||document.hidden)return;
 if(!force&&(Date.now()-lastAt<45000||$('#modal').open||$('#hxPriceProjection')))return;
 refreshing=true;
 try{
  const next=await port.send('fieldRead',{actor:db.actor,rev:connected&&!force?db.revision:''});
  lastAt=Date.now();
  if(next.unchanged)db.updated=next.updated||db.updated;
  if(!next.unchanged){
   if($('#modal').open||writing||$('#hxPriceProjection')){renews=next.revision!==db.revision;badConnection();return}
   const q=$('#universal')?.value;
   take(next);connected=true;renews=false;draw();if(q&&$('#universal')){$('#universal').value=q;renderSearch(q)}
  }
  if(force&&!silent)notice('已同步 '+db.updated.slice(11,16));
 }catch{offline();if(!$('#modal').open)draw()}
 finally{refreshing=false;badConnection()}
}
function mutation(n){
 const changed=(table)=>n[table].find(v=>{const old=db[table].find(o=>o.id===v.id);return !old||JSON.stringify(old)!==JSON.stringify(v)});
 const isNew=(table,r)=>r&&!db[table].some(v=>v.id===r.id);
 const a=changed('appointments'),c=changed('calls'),f=changed('followUps'),v=changed('customers');
 if(f)return {kind:'follow',row:{內容:f.內容,下次追蹤日:f.下次追蹤日},from:f.customerId};
 if(isNew('appointments',a)){
  const p=client(a.personId);
  return {kind:'appointment',row:{客戶姓名:a.客戶姓名,電話:a.電話,預約日期:a.預約日期,預約時段:a.預約時段,看屋需求:a.看屋需求||v?.客戶磨點||''},person:p?.personId||'',call:a.callId||'',details:v?visitFields(v):{}}
 }
 if(c)return {kind:'call',row:{date:c.date,time:c.time,source:c.source,area:c.area,result:c.result,caller:c.caller||'',number:c.number||'',memo:c.memo,personId:c.personId||''},call:isNew('calls',c)?'':c.id};
 if(v){
  const orig=client(v.personId);
  const arrival=!!orig&&(orig.prospect||isNew('customers',v));
  return {kind:arrival?'arrival':orig?'edit':'new',row:visitFields(v),from:arrival?orig.id:orig?v.id:'',appt:arrival?a?.id||'':''};
 }
 throw Error('資料沒有變更。')
}
function visitFields(v){const row=Object.fromEntries('姓名 電話 來源管道 居住行政區 年齡區間 職業 需求房型 賞屋戶別 樓層 客戶磨點 下次追蹤日'.split(' ').map(k=>[k,v[k]??'']));
 for(const key of ['購屋預算','再訪計畫'])if(v[key]!==undefined)row[key]=v[key];
 if(v.購屋動機!==undefined&&(!v.購屋動機||motives.includes(v.購屋動機)))row.購屋動機=v.購屋動機;
 return row;
}
function reviewMessage(id){if(id==='回籠登記')return '回籠儲存狀態待核對，請先查看日報，勿重送。';return '儲存狀態待核對，請勿重送。保留操作編號 '+id+'，向主管確認。'}
async function commit(fn,summary){
 if(unsure)throw Error(reviewMessage(unsure));
 if(navigator.onLine===false){offline();badConnection()}
 if(!connected||renews)throw Error('請保留輸入，回首頁按「更新」核對最新資料。');
 const n=copy(db),result=fn(n),cmd=Object.assign(mutation(n),{request:uid(),version:db.version,actor:db.actor,revision:db.revision});
 let saved;
 try{saved=await port.send('fieldWrite',cmd)}
 catch(ex){
  if(ex.code==='HX_DUPLICATE'){
   if(!confirm(ex.message+' 確認是不同人嗎？'))throw Error('請先確認客戶歸屬。');
   cmd.shared=true;
   try{saved=await port.send('fieldWrite',cmd)}catch(inner){ex=inner}
  }
  if(!saved){
   if(['HX_CHANGED','HX_BUSY','FIELD_INVALID','FORBIDDEN','VALIDATION_ERROR','FIELD_NOT_READY','HX_DUPLICATE'].includes(ex.code)){
    if(ex.code==='HX_CHANGED')renews=true;
    throw ex
   }
   try{
    const receipt=await port.send('fieldReceipt',{request:cmd.request});
    if(receipt.state==='完成')saved={ok:true,request:cmd.request,id:'hx-'+cmd.request};
   }catch{}
   if(!saved){unsure=cmd.request;badConnection();throw Error(reviewMessage(unsure))}
  }
 }
 if(!saved.ok||saved.request!==cmd.request){unsure=cmd.request;badConnection();throw Error(reviewMessage(unsure))}
 lastSaved=cmd.kind==='new'?saved.id:cmd.kind==='appointment'?(cmd.person||'prospect-'+saved.id):'';
 logs.unshift({time:now(),summary,person:mine()});
 // 編輯、預約、轉客等跨表動作仍等待完整資料。單筆新增使用伺服器正式編號。
 if(saved.id&&!saved.existing){
  if(cmd.kind==='new'||(cmd.kind==='arrival'&&!cmd.appt)){
   const row={...result,id:saved.id,personId:cmd.kind==='new'?saved.id:result.personId};
   syncConfirmedRow('customers',row);
   return row;
  }
  if(cmd.kind==='call'&&!cmd.call){
   const row=n.calls.find(c=>c.id===attemptId);
   if(row){syncConfirmedRow('calls',{...row,id:saved.id});return result}
  }
 }
 try{take(await port.send('fieldRead'));lastAt=Date.now();connected=true;renews=false}
 catch{offline();badConnection();notice('伺服器已確認儲存，請更新清單。')}
 if(result?.personId&&!client(result.personId)&&saved.id)result.personId=db.customers.find(p=>p.id===saved.id)?.personId||saved.id;
 return result
}
async function originalOpen(view,id){
 if(writing)throw Error('正在儲存，請稍候。');
 try{await port.legacy(view,id);closeDialog()}catch(err){fail(err.message)}
}
const oldPages={'customer-form':'customerForm','customer-list':'customerList',appointments:'appointments',tasks:'tasks',maintenance:'maintenance',schedule:'schedule','price-menu':'priceMenu'};
const canOpen=k=>k==='users'?!!port.manager:k==='team-overview'?canTeam():k==='reports'?!!(port.manager&&rights.reports):!!rights[oldPages[k]];
function openOriginal(key,id){if(!canOpen(key))return fail('此功能未開放。');return originalOpen(key,id)}
function stockStamp(){return STOCK.warning||(STOCK.stamp?'控台資料 '+STOCK.stamp.slice(5,16).replace('T',' ')+' ・ 成交狀態依本次同步核對':'房車資料待確認。')}
function bucket(r){return !r.area?'坪數待核對':r.area<30?'未滿 30 坪':r.area<45?'30 至未滿 45 坪':'45 坪以上'}
function more(){
 const links=[['schedule','排班與休假','cal'],['tasks','已購與交屋','clipboard'],['maintenance','售後維修','doc'],['users','帳號與權限','shield']];
 return head('更多功能',e(mine())+' ・ '+(port.manager?'主管':'業務'))+
 '<section class="panel pad stack">'+links.filter(([k])=>canOpen(k)).map(([k,t,i])=>button(t,'old',k,'',i)).join('')+'</section>'+
 '<details class="panel pad secondaryDesk"><summary>進階功能</summary><div class="stack">'+
 button('完整來客登記','old','customer-form','','pen')+button('客戶名單與追蹤','old','customer-list','','users')+
 button(port.manager?'主管首頁':'工作總覽','classic','','','home')+'</div></details>'+
 '<div class="hx-support">'+button('操作說明','help','','','doc')+button('登出 CRM','logout','','','shield')+'</div>';
}
function help(){
 dialog('現場操作說明','<div class="stack">'+summary('已購進度','客戶 → 已購，按戶查看拆款與更新進度。主管可在全組唯讀查詢。待核對請由更多 → 已購與交屋查原紀錄。')+summary('接待登記單','按「來客登記」，在訪客類別選「初訪」或「回籠」，直接填寫本次資料後按儲存。再訪不用先找舊客。電話詢問按「來電登記」。')+(canTeam()?summary('查全組或個人','今日搜尋和客戶頁預設查全組，可切換我的客戶。全組以每筆來訪列出，待辦與個人日報只算自己。'):'' )+summary('排班與休假','更多 → 排班與休假，點日期查看休假名單。確認人員及假別後再儲存。按更新資料可取得最新班表。')+summary('查客戶或房車','輸入稱呼、電話末四碼、戶別、車號或功能。房車只供查詢，請核對資料時間。')+summary('來人登記','新客先填稱呼即可儲存。「記回訪」只記聯繫，不計入回籠。從待補資料完成日報欄位。來電或預約要確認到場，才算來人。')+summary('接續紀錄','同號先核對本人再選回籠。舊預約首次串聯請核對歸屬。草稿只保留在本頁，切換帳號請先登出。')+summary('儲存與更正','收到伺服器回覆才顯示已儲存。遇到待核對請保留操作編號，勿重送。個人頁只列本人紀錄，主管可切換團隊統計，正式日報以原匯出回執為準。')+'</div>')
}

const $=s=>document.querySelector(s);
const ico=(name,size='')=>'<svg class="ic '+size+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[name]+'"/></svg>';
const button=(txt,act,id='',type='',icon='',disabled=false)=>((act==='reserve'||act==='book'||act==='fromCall')&&!rights.appointments||act==='match'&&!rights.priceMenu||act==='old'&&!canOpen(id)||act==='repairNew'&&!rights.maintenance||act==='page'&&id==='match'&&!rights.priceMenu)?'':'<button type="button" class="btn '+type+'" data-do="'+act+'" data-id="'+e(id)+'" '+(disabled?'disabled':'')+'>'+(icon?ico(icon):'')+e(txt)+'</button>';
const pill=(v,cls='')=>'<span class="tag '+cls+'">'+e(v)+'</span>';
const opt=(items,val)=>items.map(v=>'<option '+(String(v)===String(val)?'selected':'')+'>'+e(v)+'</option>').join('');
const motives=["首購自住","換屋自住","置產收租","為小孩置產","房產投資"];
function motiveField(value=''){
 return select('購屋動機','motive',choose([['','請選擇'],...motives.map(x=>[x,x])],value));
}
const choose=(items,val)=>items.map(([v,name])=>'<option value="'+e(v)+'" '+(v===val?'selected':'')+'>'+e(name)+'</option>').join('');
const field=(title,name,value='',extra='')=>'<div><label for="'+name+'">'+title+'</label><input name="'+name+'" id="'+name+'" value="'+e(value)+'" '+extra+'></div>';
const textArea=(title,name,value='',extra='')=>'<div><label for="'+name+'">'+title+'</label><textarea id="'+name+'" name="'+name+'" '+extra+'>'+e(value)+'</textarea></div>';
const select=(title,name,opts)=>'<div><label for="'+name+'">'+title+'</label><select name="'+name+'" id="'+name+'">'+opts+'</select></div>';
const empty=s=>'<div class="blank">'+s+'</div>';
const head=(title,sub,buttons='')=>'<div class="spread head wrap"><div><h1>'+title+'</h1><p>'+sub+'</p></div><div class="row wrap">'+buttons+'</div></div>';
const summary=(title,v,cls='')=>'<div class="note '+cls+'"><b>'+e(title)+'</b>'+e(v)+'</div>';
const callButton=()=>button('來電登記','call','','primary','call');
const original=(txt,k,type='')=>button(txt,'old',k,type);
const nav=[['today','今日','home'],['clients','客戶','users'],['match','房車','room'],['check','日報','clipboard'],['more','更多','check']];
let active='today',filter='all',current='',search='',toastTimer,rv=today(),attemptId='';
function dialog(title,body,wide=false){
 const w=$('#modal');w.classList.toggle('paper',body.includes('class="spread returnPerson"')||/data-save="(intake|call|reserve|fill)"/.test(body));
 w.classList.toggle('wide',wide);
 w.querySelector('.dlg').innerHTML='<div class="titlebar"><h2 id="dialogTitle">'+e(title)+'</h2><button class="box" data-do="close" aria-label="關閉">'+ico('cross')+'</button></div><div id="error" role="alert" hidden></div>'+body;
 if(!w.open)w.showModal();w.scrollTop=0;
}
function closeDialog(){const d=$('#modal');d.close();d.querySelector('.dlg').replaceChildren()}
function notice(msg){const t=$('#toast');t.textContent=msg;t.className='on';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.className='',3300)}
function fail(msg){
 if($('#modal').open){const more=$('#modal .paperExtras');if(more)more.open=true;$('#error').hidden=false;$('#error').textContent=msg;$('#modal').scrollTop=0}else notice(msg)
}
function go(page){
 if(page!=='check')dailyTeam=false;
 if(page==='clients')teamMode=false;
 closeDialog();filter='all';active=page;search='';if(page==='match')resetLookup();draw();window.scrollTo(0,0)
}
function draw(){
 $('#nav').innerHTML=nav.filter(([n])=>n!=='match'||rights.priceMenu).map(([n,t,i])=>'<button data-go="'+n+'"'+((active===n||n==='more'&&['sales','pending'].includes(active))?' aria-current="page"':'')+'>'+ico(i)+t+'</button>').join('');
 $('#role').innerHTML='<span class="pill">'+ico('reset','sm')+(connected?'更新':'重連')+'</span>';
 $('#saveHint').textContent='上次同步 '+db.updated.slice(11,16)+' ・ '+mine();
 if(!client(current))current=clientsList()[0]?.personId||'';
 $('#main').innerHTML=({today:home,clients:people,match:lookupPage,check:reportPage,pending:pendingPage,more:more})[active]();
 updateHarbour();
 if(active==='check'&&dailyTeam)loadDailyTotals();
 if(active==='clients')searchList();if(active==='match')renderLookup();
}
const types={follow:['待回訪','phone','記回訪'],visit:['今日預約','cal','帶入接待'],deal:['已購待辦','pen','看進度']};
function agenda(){
 const date=today(),tasks=[];
 for(const p of clientsList()){
  if(p.下次追蹤日&&p.下次追蹤日<=date&&!formal(p)&&!p.停追)tasks.push({kind:'follow',id:p.personId,p,date:p.下次追蹤日,name:p.姓名,note:p.接待補充||p.客戶磨點||'確認下一次回訪',act:'follow'});
 }
 for(const a of db.appointments.filter(visible)){
  if(['待到訪','待回籠'].includes(a.狀態)&&a.預約日期<=date)tasks.push({kind:'visit',id:a.id,p:client(a.personId),date:a.預約日期,time:a.預約時段,name:a.客戶姓名,note:(a.狀態==='待回籠'?'回籠':'初訪')+' ・ '+(a.看屋需求||client(a.personId)?.客戶磨點||'確認到場'),act:'arrival'});
 }
 for(const t of activeTasks()){
  const s=nextStage(t);if(!s)continue;
  const dateKey=t[s+'日期']||t.期限;
  if(!dateKey||dateKey>date)continue;
  tasks.push({kind:'deal',id:t.id,p:client(t.personId),date:dateKey,time:t[s+'時間']||t.指定時間,name:t.客戶姓名,note:t.戶別樓層+' ・ '+s+(t[s+'日期']?'待處理':'時間待確認'),act:'stage'});
 }
 for(const m of db.maintenance.filter(visible)){
  if(['已完成','完成'].includes(m.狀態))continue;
  tasks.push({kind:'deal',id:m.id,p:client(m.personId),date:m.建立時間.slice(0,10),name:m.通報人,note:'維修 ・ '+m.戶別+' '+m.問題描述,act:'repair'});
 }
 return tasks.sort((a,b)=>(a.date+(a.time||'00:00')).localeCompare(b.date+(b.time||'00:00')));
}
// 港都迎新。只更新今日頁的橫幅，不重繪接待表單。
const nyStart=Date.parse('2026-12-27T00:00:00+08:00');
const nyZero=Date.parse('2027-01-01T00:00:00+08:00');
const nyEnd=Date.parse('2027-01-02T00:00:00+08:00');
let nyTimer;
function deskDay(){
 const tm=new Date(today()+'T12:00:00Z');
 return (tm.getUTCMonth()+1)+' 月 '+tm.getUTCDate()+' 日　星期'+'日一二三四五六'[tm.getUTCDay()];
}
function harbour(){
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const colours=['#ff618d','#ffbe49','#fff096','#4efcca','#52cfff','#a58aff','#fe7bff','#ff68b5'];
 const stars=repeat(49,i=>`<circle cx="${(i*127+23)%312}" cy="${(17*i*i+33*i+6)%80}" r="${i%8?.65:1.13}" opacity="${.25+.1*(i%6)}"/>`);
 const blocks=repeat(34,i=>{
  const x=i*9.4,h=7+(i*53)%23;
  return `<path d="M${x} 120v-${h}h9v${h}z" fill="${i%2?'#122851':'#102141'}"/><path d="M${x+1} 118v-${h-4}h7v${h-4}z" fill="url(#ksGlass)"/>`;
 });
 // 高流高、低音塔的錯層蜂巢，對比臨港演出廳扁平的屋面。
 const cells=[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2]];
 const towerCells=cells.map(([c,r],i)=>{
  const x=53+13.5*c,y=51+15.6*r+(c%2?0:7.8);
  return `<g transform="translate(${x} ${y})"><use href="#ksHex" fill="${['#214aa5','#4451ac','#15307d'][i%3]}"/><use href="#ksHex" class="kmCell" style="animation-delay:${(c*.35+r*.16).toFixed(2)}s" fill="${i%2?'#06eaff':'#ee65ff'}"/><path d="M-9 0H9M-4.5-7.8l9 15.6m-9 0 9-15.6" stroke="#effaff" stroke-width=".85" opacity=".86"/></g>`;
 }).join('');
 const facade='M141 119V64H146V68H153V19H157Q163 5 169 19H173V68H180V64H185V119H169V83H157V119Z';
 const bands=repeat(23,i=>`<path d="M139 ${116-i*4.28}h48"/>`);
 // 每座車廂繞輪軸移動，吊架反向補償讓車廂保持直立。
 const wheel=repeat(24,i=>{
  const a=i*15,colour=colours[Math.floor(i/3)];
  return `<g transform="rotate(${a})">
   <path d="M0 0V-36L9.32-34.77 0-21-9.32-34.77Z" fill="none" stroke="${colour}" stroke-width=".94"/>
   <path d="M0-36A36 36 0 0 1 9.32-34.77" fill="none" stroke="${colour}" stroke-width="2.25"/>
   <g transform="translate(0 -40) rotate(${-a})"><g class="kmCab">
    <rect x="-2.9" y="-2.6" width="5.8" height="5.6" rx="1.65" fill="#0b1941" stroke="${colour}" stroke-width="1.3"/>
    <path d="M-2-.8H2" stroke="#fff5ce" stroke-width="1.6"/>
   </g></g></g>`;
 });
 const glints=repeat(115,i=>`<path d="M${i*43%312} ${122+i*7%18}h${2+i*19%10}" stroke="${colours[i%8]}" opacity="${.13+i%5*.1}"/>`);
 return `<svg class="khCity" viewBox="0 0 312 140" preserveAspectRatio="xMaxYMax meet" role="img" aria-label="左側高雄流行音樂中心、中央85大樓、右側夢時代摩天輪與港灣燈光">
 <defs>
  <linearGradient id="ksNight" x2="0" y2="1"><stop stop-color="#020c2c"/><stop offset=".44" stop-color="#172765"/><stop offset=".74" stop-color="#744594"/><stop offset="1" stop-color="#ff955d"/></linearGradient>
  <linearGradient id="ksFade"><stop stop-color="white" stop-opacity="0"/><stop offset=".145" stop-color="white"/></linearGradient>
  <mask id="ksEdge"><rect width="312" height="140" fill="url(#ksFade)"/></mask>
  <linearGradient id="ksWater" x2="0" y2="1"><stop stop-color="#225288"/><stop offset="1" stop-color="#061731"/></linearGradient>
  <linearGradient id="ksTeal"><stop stop-color="#35898e"/><stop offset=".25" stop-color="#09263e"/><stop offset=".5" stop-color="#397f8c"/><stop offset=".73" stop-color="#0c364a"/><stop offset="1" stop-color="#063248"/></linearGradient>
  <linearGradient id="ksBeam" x2="0" y2="1"><stop stop-color="#86f8ff" stop-opacity="0"/><stop offset="1" stop-color="#9effff" stop-opacity=".68"/></linearGradient>
  <linearGradient id="ksGlow" x2="0" y2="1"><stop stop-color="#ffb94b" stop-opacity="0"/><stop offset=".48" stop-color="#fffde5"/><stop offset=".56" stop-color="#ffc151"/><stop offset="1" stop-color="#fa7917" stop-opacity="0"/></linearGradient>
  <pattern id="ksGlass" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1h2m1 3h2" stroke="#ffe0a0" stroke-width="1.2"/><path d="M3 1h2" stroke="#81d5fb"/></pattern>
  <pattern id="ksPane" width="4.4" height="4.28" patternUnits="userSpaceOnUse"><path d="M.6 1h3" stroke="#84dbd3" stroke-width="1.4"/></pattern>
  <pattern id="ksGrid" width="18" height="10.4" patternUnits="userSpaceOnUse"><path d="M0 0H6L9 5.2 6 10.4H0L-3 5.2ZM9 5.2H15L18 0M15 5.2 18 10.4" stroke="#cdcfff" fill="none" stroke-width="1.1"/></pattern>
  <path id="ksHex" d="M-9 0-4.5-7.8H4.5L9 0 4.5 7.8H-4.5Z" stroke="#def6ff" stroke-width="1.8"/>
  <clipPath id="ksFace"><path d="${facade}"/></clipPath>
  <clipPath id="ksLevels"><path d="M140 64H185V120H140ZM153 18H173V64H153Z"/></clipPath>
  <filter id="ksSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
 </defs>
 <g mask="url(#ksEdge)">
 <rect width="312" height="120" fill="url(#ksNight)"/>
 <g fill="#eefbff">${stars}</g>
 <path d="M110 18a7 7 0 1 0 7 9 8 8 0 0 1-7-9" fill="#fff4c4"/>
 <path fill="#2c3371" d="M0 99 45 80 91 92 117 77 151 95 186 74 217 87 264 70 313 88V120H0Z"/>
 <g fill="url(#ksBeam)"><path class="kmRay" d="M52 108 10 0H43Z"/><path class="kmRay kmRight" d="M113 110 104 0H128Z"/><path class="kmRay" d="M208 108 194 0H216Z"/></g>
 ${blocks}
 <g class="kmMusic">
  <path d="M86 61 105 68 117 90 124 95 129 116H90Z" fill="#72227e" stroke="#ff9ed9" stroke-width="2"/>
  <path d="M86 61 105 68 117 90 124 95 129 116H90Z" fill="url(#ksGrid)"/>
  <path d="M48 113 53 68 61 43H85L100 52 106 67 101 76 107 85 106 101 115 116Z" fill="#302660" stroke="#ffa7e7" stroke-width="1.8"/>
  <path d="M73 44 87 49 98 54 105 66 100 77 106 86 105 100 112 112" fill="none" stroke="#f468de" stroke-width="3"/>
  ${towerCells}
  <path d="M24 104 40 92 67 86 86 90 103 98 98 117H31Z" fill="#253889" stroke="#befcff" stroke-width="2"/>
  <path d="M24 104 40 92 67 86 86 90 103 98 98 117H31Z" fill="url(#ksGrid)"/>
  <path d="M24 104 47 109 78 105 103 98 98 117H31Z" fill="#101b56" stroke="#ffb3ed" stroke-width="1.5"/>
  <path d="M31 106l8 11 8-8 8 8 9-10 8 10 9-13 7 13 9-17" stroke="#87eeff" fill="none" stroke-width="1.5"/>
  <path class="kmWave" d="M26 104 40 92 67 86 86 90 103 98 78 105 47 109 24 104" fill="none" stroke="#b3ffff" stroke-width="3"/>
 </g>
 <g class="km85">
  <path d="M163 2V15m-2-4h4m-5-3h6m-6 5h6" stroke="#ffe1a0" stroke-width="1.2"/>
  <path d="M153 19 158 22 164 13 173 19 179 25V66L185 64 190 69V119H174V83H158Z" fill="#0c2b48" stroke="#81ccd2" stroke-width="1"/>
  <path d="${facade}" fill="url(#ksTeal)" stroke="#dbf7fa" stroke-width="1.4"/>
  <g clip-path="url(#ksFace)">
   <rect x="140" y="18" width="48" height="104" fill="url(#ksPane)"/>
   <path d="M145 64v55m9-99v98m18-98v98m9-54v55" stroke="#074556" stroke-width="2.2"/>
   <path d="M153 32h20m-20 17h20m-31 29h43" stroke="#021b37" stroke-width="3.4"/>
   <g stroke="#ffcf72" stroke-width="1.5" opacity=".55">${bands}</g>
   <g clip-path="url(#ksLevels)"><rect class="kmRise" x="140" y="119" width="46" height="66" fill="url(#ksGlow)"/></g>
   <g stroke="#ffe5a5" stroke-width="1.65" class="kmGold">${bands}</g>
  </g>
  <path d="M141 118V64H146V68H153V19H157Q163 5 169 19H173V68H180V64H185V118M157 119V83H169V119" stroke="#ffe6a4" stroke-width="1.65" fill="none"/>
  <path d="M158 22h10m-10 4h10m-27 46h44" stroke="#ffe6a4" stroke-width="1.5"/>
  <circle cx="163" cy="2.5" r="1.8" fill="#ff8879"/>
 </g>
 <g class="kmDream">
  <g transform="translate(256 55)">
   <circle r="38" fill="#101841" opacity=".8"/>
   <g class="kmSpin">
    <circle r="21" fill="none" stroke="#ffee93" stroke-width="1.2"/>
    <circle r="33" fill="none" stroke="#ffa7cd"/>
    ${wheel}
    <g class="kmChase" fill="none" stroke="#fcffdc" stroke-linecap="round" stroke-dasharray="28 85.1">
     <circle r="36" stroke-width="6" filter="url(#ksSoft)"/>
     <circle r="36" stroke-width="2.7"/>
    </g>
   </g>
   <path d="M-24 48 0 0 24 48M-15 30H15M-10 20H10M-19 38H19" fill="none" stroke="#042143" stroke-width="4"/>
   <path d="M-24 48 0 0 24 48M-15 30H15M-10 20H10M-19 38H19" fill="none" stroke="#ffdefa" stroke-width="1.9"/>
   <circle r="4.2" fill="#ffcc57" stroke="white" stroke-width="1.6"/>
  </g>
  <path d="M200 119v-12l20-6h81v18Z" fill="#102658" stroke="#81eaff" stroke-width="1.5"/>
  <path d="M204 112H300m-92 4h92" stroke="#ffca80" stroke-width="2" stroke-dasharray="4 2"/>
  <path d="M212 106H300" stroke="#ffacd6" stroke-width="2"/>
 </g>
 <path d="M0 119H312" stroke="#ffdd97" stroke-width="2"/>
 <rect y="120" width="312" height="20" fill="url(#ksWater)"/>
 <g filter="url(#ksSoft)" stroke-width="8">
  <path d="M62 120l5 19m22-19-8 14" stroke="#79eaff" class="kmCell"/>
  <path d="M147 120l-3 14m33-14 3 17" stroke="#fcca64" class="kmGold"/>
  <path d="M232 120l6 18m34-18-6 16" stroke="#ff85f5" class="kmRainbow"/>
 </g>
 <g stroke-width="1.2">${glints}</g>
 </g></svg>`;
}
function updateHarbour(){
 clearTimeout(nyTimer);
 const cap=$('.deskcap');
 if(!cap||document.hidden)return;
 const now=Date.now(),left=nyZero-now;
 // 保持開啟跨日時，只校正橫幅日期，不打斷銷售正在輸入的資料。
 if(cap.dataset.day!==today()){
  cap.dataset.day=today();
  cap.querySelector('.deskdate').textContent=deskDay()+'　·　'+mine();
 }
 let banner=cap.querySelector('.khBanner');
 if(now<nyStart||now>=nyEnd){
  if(banner){banner.remove();cap.classList.remove('khSeason')}
  if(now<nyStart&&nyStart-now<2147483647)nyTimer=setTimeout(updateHarbour,nyStart-now);
  return;
 }
 if(!banner){
  cap.classList.add('khSeason');
  banner=document.createElement('div');banner.className='khBanner';
  banner.innerHTML=harbour()+'<div class="khCopy"><span class="khLabel"></span><div class="khClock" role="timer" aria-live="off"></div></div>';
  cap.append(banner);
 }
 const mode=left<=0?'greet':'count';
 const clock=banner.querySelector('.khClock');
 if(banner.dataset.phase!==mode){
  banner.dataset.phase=mode;
  banner.querySelector('.khLabel').textContent=left<=0?'新年快樂':'港都迎新 · 2027';
 }
 if(left>0){
  const t=Math.ceil(left/1000);
  const two=n=>String(Math.floor(n)%60).padStart(2,'0');
  clock.innerHTML=`<b>${Math.floor(t/86400)}</b>天 <b>${two((t%86400)/3600)}</b>時 <b>${two(t/60)}</b>分 <b>${two(t)}</b>秒`;
  nyTimer=setTimeout(updateHarbour,left%1000||1000);
 }else{
  clock.textContent='高雄，早安 2027';
  nyTimer=setTimeout(updateHarbour,nyEnd-now);
 }
}
document.addEventListener('visibilitychange',updateHarbour);
window.addEventListener('pageshow',updateHarbour);
window.addEventListener('pagehide',()=>clearTimeout(nyTimer));


function home(){
 const all=agenda(),late=all.filter(r=>r.date<today()).length,next=all.find(r=>r.kind==='visit'&&r.date===today());
 const shown=all.filter(r=>filter==='all'||filter===r.kind);
 if(shown.length&&!shown.some(r=>r.p?.personId===current))current=shown.find(r=>r.p)?.p?.personId||'';
 const metrics=Object.entries(types).map(([k,[title,i]])=>'<button class="stat" data-do="filter" data-id="'+k+'" aria-pressed="'+(filter===k)+'"><span class="iconbox '+(k==='deal'?'sign':k)+'">'+ico(i,'lg')+'</span><span class="caption">'+title+'</span><b class="statN">'+all.filter(r=>r.kind===k).length+'</b></button>').join('');
 const title=next?'待到場 '+next.time+'　'+next.name:'尚無其他當日預約';
 const date=deskDay();
 const count=unfinished().length;
 return `<section class="paperdesk">
 <div class="deskcap" data-day="${today()}"><div><div class="deskdate">${date}　·　${e(mine())}</div><h1>接待登記單</h1></div>
 <img src="${sky}" alt=""></div>
 <div class="paperbody">
 <div class="mainActions">
 <button data-do="new">${ico('pen')}<span>來客登記</span></button>
 <button data-do="call">${ico('call')}<span>來電登記</span></button>
 </div>
 <div class="apptBar">${button('預約賞屋','reserve','','plain','cal')}${button('預約清單','old','appointments','plain','time')}</div>
 </div></section>
 <div class="search universal paperFind">${ico('search')}<input id="universal" type="search" autocomplete="off" placeholder="${canTeam()?'找全組客戶、戶別或車位':'找客戶、電話末四碼、戶別或車位'}" aria-label="搜尋客戶、房車與功能" maxlength="60"></div>
 <section id="found" class="panel pad stack" aria-live="polite" hidden></section>
 <div id="daily"><div class="metrics">${metrics}<button class="stat" data-do="page" data-id="pending"><span class="iconbox waiting">${ico('doc','lg')}</span><span class="caption">待補資料</span><b class="statN">${count}</b></button></div>
 <div class="cols"><section class="panel list"><div class="titlebar"><h2>${filter==='all'?'今日清單':types[filter][0]}</h2>${filter==='all'?'<span class="small muted row mini">'+ico('time','sm')+(late?late+' 件逾期':'依時間排序')+'</span>':button('看全部','filter','all','plain tight')}</div>${shown.map((r,i)=>{
 const isLate=r.date<today(),key=r.p?.personId;
 return '<div class="item '+(current===key?'active':'')+'"><button class="line" data-do="'+(key?'person':r.act)+'" data-id="'+e(key||r.id)+'"><span class="time"><b class="'+(isLate?'rust':'')+'">'+e(isLate?md(r.date):r.time||'今日')+'</b>'+pill(isLate?'逾期':r.kind==='visit'?'預約':r.kind==='deal'?'已購':'回訪',isLate?'late':r.kind==='deal'?'sign':r.kind)+'</span><span class="av '+(isLate?'late':r.kind==='deal'?'sign':r.kind)+'">'+e(r.name?.[0]||'客')+'</span><span class="grow"><span class="name">'+e(r.name)+'</span><span class="hint one">'+e(r.note)+'</span></span></button>'+button(r.act==='repair'?'看通報':types[r.kind][2],r.act,r.id,'tight '+(i===0?'primary':''))+'</div>'}).join('')||empty('這個類別目前沒有待辦。')}
</section><aside class="pc stack">${shown.length&&client(current)?card(client(current)):overview()}</aside></div></div>`;
}
function overview(){return '<section class="panel pad stack"><h2>接待進度</h2>'+summary('今日來人 '+records().filter(x=>x.訪客日期===today()&&!x.prospect).length+' 組','預約確認到場後才計入來人。')+button('開啟日報核對','page','check','primary')+'</section>'}
// 主管查的是每筆來訪，不以同名或同電話合併，也不變更原接待人員。
let teamMode=false,teamStaff='',teamLimit=30,teamBusy=false,teamSync='';
const canTeam=()=>!!(port.manager&&rights.teamOverview&&rights.customerList&&port.canTeam?.());
function teamRows(){
 if(!canTeam())return [];
 const source=port.team?.();
 if(!Array.isArray(source))return [];
 const rows=new Map();
 for(const p of source)if(p?.id!=null&&String(p.id).trim())rows.set(String(p.id),p);
 // 剛在現場寫回的本人來訪可直接看到，未到場的預約不列入團隊來人。
 for(const p of records())if(!p.prospect&&p.id)rows.set(String(p.id),{...rows.get(String(p.id)),...p});
 return [...rows.values()].sort(order);
}
function matchesTeam(p,q){
 const key=compact(q);
 if(!key)return true;
 const digits=tel(q);
 return (/^\+?\d+$/.test(key)&&digits.length>=3&&tel(p.電話).includes(digits))||
  [p.姓名,p.接待人員,p.訪客日期,p.電話,HXDeals.search(p),p.賞屋戶別,full(p),p.車位編號,p.需求房型,p.居住行政區,p.來源管道,p.客戶磨點,p.接待補充].some(v=>compact(v).includes(key));
}
function teamItem(p){
 const name=String(p.姓名||'未填稱呼'),detail=[p.訪客日期,last4(p),p.成交戶別||full(p)||p.賞屋戶別,p.需求房型].filter(Boolean);
 return '<div class="item"><button class="line" data-do="teamVisit" data-id="'+e(p.id)+'"><span class="av">'+e(name[0])+'</span><span class="grow"><span class="name">'+e(name)+' '+pill(p.訪客類別||'來訪','visit')+'</span><span class="hint">'+e(detail.join(' ・ '))+'</span><span class="hx-owner">接待　'+e(p.接待人員||'未指定')+'</span></span>'+ico('arrow')+'</button></div>';
}
function teamDetail(id){
 if(!canTeam())return fail('團隊權限已改變，請重新登入。');
 const p=teamRows().find(v=>String(v.id)===id);
 if(!p)return fail('找不到原來的紀錄，請更新全組名單。');
 const fields=[['接待人員',p.接待人員||'未指定'],['來訪日期',p.訪客日期],['電話',p.電話],['來訪類別',p.訪客類別],['成交狀態',p.成交狀態],['成交戶別',p.成交戶別],['車位',p.車位編號],['賞屋戶別',full(p)||p.賞屋戶別],['需求房型',p.需求房型],['購屋預算',p.購屋預算],['居住區域',p.居住行政區],['年齡',p.年齡區間],['職業',p.職業],['媒體來源',p.來源管道],['購屋動機',p.購屋動機],['客戶磨點',p.客戶磨點],['接待補充',p.接待補充],['再訪計畫',p.再訪計畫],['下次追蹤',p.下次追蹤日]];
 const body=fields.filter(([,v])=>String(v??'').trim()).map(([label,v])=>'<div><dt>'+e(label)+'</dt><dd>'+e(v)+'</dd></div>').join('');
 const owned=records().find(r=>!r.prospect&&String(r.id)===id);
 dialog('全組來訪 ・ '+(p.姓名||'未填稱呼'),'<div class="stack"><dl class="hx-facts">'+body+'</dl>'+(owned?button('開啟我的客戶卡','person',owned.personId,'primary','users'):'')+'<p class="hint">全組查詢只供查看。需要管理其他人的接待紀錄，請由全組客戶上方的「團隊總覽」進入。</p></div>');
}
function clientTabs(){
 return canTeam()?'<div class="hx-scope" role="group" aria-label="客戶查詢範圍">'+chip('全組客戶','scope','team',teamMode)+chip('我的客戶','scope','mine',!teamMode)+'</div>':'';
}
function teamDirectory(){
 const rows=teamRows();
 const names=[...new Set(rows.map(r=>String(r.接待人員||'未指定')))].sort((a,b)=>a.localeCompare(b,'zh-Hant-TW'));
 if(!names.includes(teamStaff))teamStaff='';
 const opts=choose([['','全部接待人員'],...names.map(s=>[s,s])],teamStaff);
 return head('全組客戶','按來訪紀錄列出，初訪和回籠分開顯示。',button('團隊總覽','old','team-overview','','clipboard')+button(teamBusy?'更新中…':'更新全組','updateTeam','','tight','reset',teamBusy)+button('來客登記','new','','primary','pen'))+
 clientTabs()+'<section class="panel list hx-group"><div class="hx-query"><div class="search">'+ico('search')+'<input type="search" autocomplete="off" id="search" aria-label="搜尋全組客戶" maxlength="60" placeholder="姓名、電話末四碼、接待人員或戶別"></div><select id="teamStaff" aria-label="篩選接待人員">'+opts+'</select></div>'+(rights.tasks?'<div class="chips">'+chip('全部','clientFilter','all',true)+chip('已購','clientFilter','deal',false)+'</div>':'')+'<div class="spread wrap hx-tally"><b id="hx-team-total" aria-live="polite"></b><span class="hint">'+e(teamSync||'資料來自團隊客戶總覽')+'</span></div><div id="results"></div></section>';
}
function listTeam(){
 const rows=teamRows(),found=rows.filter(p=>(!teamStaff||String(p.接待人員||'未指定')===teamStaff)&&matchesTeam(p,search));
 $('#hx-team-total').textContent='符合 '+found.length+' 筆 ／ 全組 '+rows.length+' 筆';
 $('#results').innerHTML=found.length?'<div class="hx-grid">'+found.slice(0,teamLimit).map(teamItem).join('')+'</div>'+
 (found.length>teamLimit?button('再顯示 '+Math.min(found.length-teamLimit,30)+' 筆','moreTeam','','fill'):''):
 empty(rows.length?'沒有符合的來訪紀錄，請清除搜尋或更換接待人員。':'目前沒有讀到團隊來訪紀錄，請按「更新全組」確認。');
}
function scopePage(scope,q=''){
 teamMode=scope==='team'&&canTeam();teamLimit=30;teamStaff='';search=q;filter='all';active='clients';closeDialog();draw();window.scrollTo(0,0);
}
async function syncGroup(){
 if(teamBusy||!canTeam())return;
 teamBusy=true;
 const b=$('[data-do="updateTeam"]');
 if(b){b.disabled=true;b.textContent='更新中…'}
 try{
  await port.updateTeam();
  teamSync='全組已更新 '+now().slice(11,16);
 }catch(err){teamSync='更新未完成，保留上次資料';fail(err.message)}
 finally{
  teamBusy=false;
  if(active==='clients'&&teamMode&&!$('#modal').open)draw();
  else if(b){b.disabled=false;b.textContent='更新全組'}
 }
}


// Uses the field view's existing scope, permissions, formatting, and modal.
function buyerRows(){
 if(!rights.tasks||!port.purchases)return [];
 const group=teamMode&&canTeam(), units=new Map();
 const people=(group?teamRows():records()).filter(formal);
 for(const p of people){
  const keys=HXDeals.keys(p.成交戶別,false);
  for(const key of keys.length?keys:['unknown:'+p.id]){
   if(p.已刪進度?.includes(key)||(!keys.length&&p.已刪進度?.length))continue;
   if(!units.has(key))units.set(key,{key,people:[],tasks:[],review:!keys.length});
   const row=units.get(key);
   row.people.push(p);
   if(!hxDealParts_(p.成交戶別,false).every(v=>v.valid))row.review=true;
  }
 }
 for(const task of port.purchases.list(group)){
  if(task.取消||['退戶','取消','已取消'].includes(task.狀態)||(!group&&!visible(task)))continue;
  const parts=hxDealParts_(task.戶別樓層,false), keys=HXDeals.keys(task.戶別樓層,false);
  for(const key of keys){
   const row=units.get(key);if(!row)continue;
   if(keys.length!==1||parts.some(v=>!v.valid)||!row.people.some(p=>String(p.id)===String(task.客戶ID)&&p.接待人員===task.負責人))row.review=true;
   else row.tasks.push(task);
  }
 }
 return [...units.values()].map(row=>{
  const {people,tasks}=row;
  const dates=new Set(people.map(p=>p.成交日期).filter(Boolean));
  row.review ||= tasks.length!==1||dates.size>1;
  row.t=row.review?null:tasks[0];
  row.names=[...new Set(people.map(p=>p.姓名))].join('、');
  row.staff=[...new Set(people.map(p=>p.接待人員))].join('、');
  row.unit=row.key.startsWith('unknown:')?'戶別待確認':row.key;
  row.next=row.t?nextStage(row.t):'';
  row.date=row.next?row.t[row.next+'日期']:'';
  return row;
 }).sort((a,b)=>(a.review?'9999':a.next?a.date||'9998':'9999z').localeCompare(b.review?'9999':b.next?b.date||'9998':'9999z')||a.key.localeCompare(b.key));
}
function buyerCard(r){
 const {key,t,next,date}=r;
 const title='<div class="bu-head"><div><strong>'+e(r.unit)+'</strong><h2>'+e(r.names)+'</h2></div>'+pill(!t?'待核對':next?'待'+next:'已交屋',!t?'late':next?'visit':'ok')+'</div>';
 const owner='<div class="bu-owner">負責業務　'+e(r.staff)+'</div>';
 if(!t)return '<article class="bu-card">'+title+owner+'<p class="bu-alert">戶別或進度尚未一一對應，請至「更多 → 已購與交屋」核對原始紀錄。</p></article>';
 const count=stages.filter(k=>t[k+'完成時間']).length;
 const steps='<ol class="bu-steps">'+stages.map(k=>'<li class="'+(t[k+'完成時間']?'done':k===next?'now':'')+'"><span aria-hidden="true">'+(t[k+'完成時間']?'✓':k==='下訂'&&blankDeposit(t)?'—':stages.indexOf(k)+1)+'</span>'+k+'</li>').join('')+'</ol>';
 const timing=next?(date?md(date)+' '+(t[next+'時間']||''):'日期待排'):'';
 const action=next?(teamMode?'查看進度':'更新進度'):'查看紀錄';
 return '<article class="bu-card" data-unit="'+e(key)+'">'+title+owner+steps+
 '<div class="bu-when">'+ico('cal','sm')+'<b>'+e(next?(date&&date<today()?'逾期 ・ ':'')+next+'　'+timing:'已完成交屋')+'</b><span>'+(next?count+' / '+(blankDeposit(t)?5:6):'已結案')+'</span></div>'+
 '<div class="bu-pair">'+button('查看拆款','buPlan',key,'','doc')+button(action,'buStage',key,'primary','clipboard')+'</div></article>';
}
function listBuyers(){
 const key=compact(search);
 const rows=buyerRows().filter(r=>(!teamMode||!teamStaff||r.people.some(p=>p.接待人員===teamStaff))&&
  (!key||[r.names,r.staff,r.unit,r.review?'待核對':r.next?'待'+r.next:'已交屋',...r.people.flatMap(p=>[p.電話,p.需求房型,p.來源管道])].some(s=>compact(s).includes(key))));
 const pending=rows.filter(r=>r.review).length;
 const html='<div class="bu-total" aria-live="polite"><b>已購進度</b><span>'+rows.filter(r=>!r.key.startsWith('unknown:')).length+' 戶'+(pending?' ・ '+pending+' 筆待核對':'')+'</span></div>';
 $('#results').innerHTML=html+(rows.length?'<div class="bu-grid">'+rows.map(buyerCard).join('')+'</div>':empty(key||teamStaff?'找不到符合的已購客戶。':'目前沒有可顯示的已購進度。'));
}
function openPurchases(asTeam=false){
 if(!rights.tasks)return;
 closeDialog();active='clients';teamMode=!!(asTeam&&canTeam());filter='deal';search='';teamStaff='';draw();window.scrollTo(0,0);
}
function buyerByKey(key){
 const row=buyerRows().find(r=>r.key===key);
 if(!row?.t)throw Error('找不到對應的進度，請重新整理後核對。');
 return row;
}
function readBuyerPlan(t){
 try{const p=JSON.parse(t.拆款計畫);if(p&&planKeys.every(k=>Number.isSafeInteger(p[k])&&p[k]>=0))return p}catch{}
 return null;
}
const buMoney='type="number" min="0" step="0.0001" inputmode="decimal" required';
function buTotal(){
 const inputs=[...document.querySelectorAll('#modal .bu-money input')];
 const total=inputs.reduce((n,i)=>n+Math.round(Number(i.value)*10000),0);
 $('#buTotal').textContent=inputs.every(i=>i.validity.valid)&&Number.isSafeInteger(total)?cash(total/10000)+' 萬元':'待補';
}
function showBuyer(key,plan){
 const r=buyerByKey(key),{t,next}=r, values=readBuyerPlan(t);
 const intro='<div class="bu-context"><b>'+e(r.unit)+'　'+e(r.names)+'</b><small>負責業務　'+e(r.staff)+'</small></div>';
 const canWrite=visible(t)&&!teamMode;
 let html=intro;
 if(plan){
  if(canWrite&&(!t.簽約日期||!t.簽約時間)){
   html+='<small>原紀錄缺少簽約時間，儲存拆款時需一併補齊。</small><div class="bu-pair">'+field('簽約日期','buSignDate',t.簽約日期,'type="date" required'+(t.簽約日期?' readonly':''))+field('簽約時間','buSignTime',t.簽約時間,'type="time" required'+(t.簽約時間?' readonly':''))+'</div>';
  }
  html+='<div class="bu-pair bu-money">'+planKeys.map((k,i)=>field(k+'（萬元）','pay'+i,values?values[k]/10000:'',buMoney+(canWrite?'':' readonly'))).join('')+'</div><div class="bu-when">總價<b id="buTotal"></b></div><small>這是約定拆款，調整金額不會登記實收。</small>';
 }else{
  html+='<div class="bu-history">'+stages.map(k=>'<div><b>'+e(k)+'</b><span>'+e(t[k+'日期']||'')+' '+e(t[k+'時間']||'')+'</span>'+pill(t[k+'完成時間']?'已完成':k===next?'待處理':k==='下訂'&&blankDeposit(t)?'免補':!next?'未登記':'未到',''+(t[k+'完成時間']?'ok':k===next?'visit':'dim'))+'</div>').join('')+'</div>';
  if(next&&canWrite){
   html+='<div class="bu-pair">'+field(next+'日期','buDate',r.date||today(),'type="date" required')+(next==='下訂'?'':field(next+'時間','buTime',t[next+'時間']||'','type="time" required'))+'</div>';
   if(funds[next]){
    const received=t[next+'實收確認']==='已收';
    html+=field(funds[next]+'實收累計（萬元）','buAmount',t[next+'繳款金額']??'',buMoney.replace(' required','')+(received?' readonly':''));
    html+='<small>'+(values?'應繳 '+cash(values[funds[next]]/10000)+' 萬元。':'')+(received?'已登錄實收。如需更正，請到「已購與交屋」。':'完成時會計入實收，未收請填 0。')+'</small>';
   }
   html+='<label class="bu-done"><input type="checkbox" name="buComplete"> 確認已完成'+e(next)+'</label><small>未勾選只儲存安排。</small>';
  }
 }
 const editable=canWrite&&(plan||next);
 dialog(plan?'拆款明細':next?(canWrite?'更新進度':'查看進度'):'交屋紀錄',editable?form(plan?'buPlan':'buStage',key,html,plan?'儲存拆款':'儲存進度'):'<div class="stack">'+html+(teamMode?'<small>全組進度僅供查看。</small>':'')+'</div>');
 if(editable){const f=$('#modal form');f.dataset.task=t.id;f.dataset.step=next;f.dataset.version=JSON.stringify(t)}
 if(plan)buTotal();
}
async function saveBuyer(f,v){
 const {id:key,task,step,save,version}=f.dataset;
 const {t,next}=buyerByKey(key);
 if(teamMode||!visible(t)||String(t.id)!==task||step!==next||version!==JSON.stringify(t))throw Error('進度已變更，請關閉後重開。');
 let payload;
 if(save==='buPlan'){
  const plan=Object.fromEntries(planKeys.map((k,i)=>[k,Math.round(Number(v['pay'+i])*10000)]));
  if(!Number.isSafeInteger(Object.values(plan).reduce((a,b)=>a+b,0)))throw Error('請核對拆款金額。');
  payload={拆款計畫:JSON.stringify(plan),date:v.buSignDate,time:v.buSignTime};
 }else{
  const complete=!!v.buComplete;
  if(!next)throw Error('已交屋。');
  if(complete&&v.buDate>today())throw Error('日期還沒到，請先儲存安排。');
  if(complete&&funds[next]&&!v.buAmount)throw Error('請填寫繳款金額，無款項請填 0。');
  if(complete&&!confirm('確定將 '+key+' 的「'+next+'」標為完成？'+(funds[next]?' 實收累計 '+cash(v.buAmount)+' 萬元。':'')))return;
  payload={stage:next,complete,date:v.buDate,time:v.buTime||'',amount:v.buAmount?Number(v.buAmount):null};
 }
 if(!connected||renews||unsure||navigator.onLine===false)throw Error('請關閉後按更新，核對最新資料。');
 if(f.dataset.hold)throw Error('請勿重送，請關閉後更新資料。');
 const submit=f.querySelector('button[type=submit]');submit.textContent='儲存中…';
 try{await port.purchases.save(t,payload,key)}
 catch(err){
  if(err.uncertain)f.dataset.hold='1';
  submit.textContent=err.uncertain?'請先核對':save==='buPlan'?'儲存拆款':'儲存進度';
  throw err
 }
 try{take(await port.send('fieldRead'));lastAt=Date.now();connected=true;renews=false}
 catch{offline();badConnection()}
 finish(key+(save==='buPlan'?' 拆款已更新':payload.complete?' 已完成'+next:' 已儲存安排'));
}


function people(){
 if(filter==='deal'&&rights.tasks&&port.purchases){
  const group=teamMode&&canTeam();
  const options=choose([['','全部接待人員'],...[...new Set(teamRows().map(p=>p.接待人員))].map(v=>[v,v])],teamStaff);
  const filters=group?[['all','全部'],['deal','已購']]:[['all','全部'],['follow','待回訪'],['visit','有預約'],['deal','已購'],['fill','待補資料']];
  return head(group?'全組客戶':'我的客戶',group?'全組已購進度 ・ 僅供查看':e(mine())+' ・ 我的接待紀錄',group?button('團隊總覽','old','team-overview','','users'):button('預約行事曆','old','appointments','','cal'))+clientTabs()+
   '<section class="panel list bu-list"><div class="'+(group?'hx-query':'')+'"><div class="search">'+ico('search')+'<input type="search" id="search" placeholder="搜尋姓名、電話、戶別或進度" maxlength="48" autocomplete="off" aria-label="搜尋已購客戶"></div>'+(group?'<select id="teamStaff" aria-label="篩選接待人員">'+options+'</select>':'')+'</div><div class="chips clientFilters">'+filters.map(([id,l])=>chip(l,'clientFilter',id,filter===id)).join('')+'</div><div id="results"></div></section>';
 }

 if(teamMode&&canTeam())return teamDirectory();
 const filters=[['all','全部'],['follow','待回訪'],['visit','有預約'],['deal','已購'],['fill','待補資料']];
 return head('我的客戶',e(mine())+' ・ 我的接待紀錄',button('預約行事曆','old','appointments','','cal'))+clientTabs()+'<div class="cols"><div class="panel list"><div class="search">'+ico('search')+'<input type="search" placeholder="姓名、電話、戶別、需求或來源" maxlength="48" id="search" autocomplete="off" aria-label="搜尋客戶"></div><div class="chips clientFilters">'+filters.map(([id,l])=>chip(l,'clientFilter',id,filter===id)).join('')+'</div><div id="results"></div></div><aside class="pc" id="profile"></aside></div>'
}
function searchList(){
 const input=$('#search');if(!input)return;if(input.value!==search)input.value=search;
 if(filter==='deal'&&rights.tasks&&port.purchases)return listBuyers();if(teamMode&&canTeam())return listTeam();
 const list=findClients(search).filter(p=>clientAllows(p,filter));
 if(list.length&&!list.some(p=>p.personId===current))current=list[0].personId;
 $('#results').innerHTML=list.map(p=>'<div class="item '+(current===p.personId?'active':'')+'"><button class="line" data-do="person" data-id="'+e(p.personId)+'"><span class="av">'+e(p.姓名[0])+'</span><span class="grow"><span class="name">'+e(p.姓名)+' '+statusTag(p)+'</span><span class="hint">'+e([last4(p),p.成交戶別||full(p)||p.賞屋戶別,p.需求房型,p.來源管道,p.下次追蹤日&&'追蹤 '+md(p.下次追蹤日)].filter(Boolean).join(' ・ '))+'</span></span>'+ico('arrow')+'</button></div>').join('')||empty('沒有符合的客戶。');
 $('#profile').innerHTML=list.length?card(client(current)):'';
}
function statusTag(p){return formal(p)?pill(p.簽約狀態||'已購','ok'):p.prospect?pill('預約中','visit'):p.下次追蹤日&&p.下次追蹤日<today()&&!p.停追?pill('逾期回訪','late'):p.停追?pill('暫停追蹤','dim'):pill(p.訪客類別||'來客')}
function history(p){
 const id=p.personId,events=[
 ...records().filter(v=>v.personId===id&&!v.prospect).map(v=>[v.訪客日期+'T09:00',v.訪客類別+' ・ '+(full(v)||v.賞屋戶別||'未指定戶別')]),
 ...related('calls',id).map(v=>[v.date+'T'+v.time,'來電 ・ '+v.source+' ・ '+v.result]),
 ...related('followUps',id).map(v=>[v.建立時間,v.內容+(v.下次追蹤日?' ・ 下次 '+md(v.下次追蹤日):'')]),
 ...related('appointments',id).map(v=>[v.預約日期+'T'+v.預約時段,v.預約時段+' 預約 ・ '+v.狀態+(v.看屋需求?' ・ '+v.看屋需求:'')]),
 ...related('maintenance',id).map(v=>[v.建立時間,'維修 ・ '+v.狀態+' ・ '+v.問題描述]),
 ...related('tasks',id).flatMap(t=>stages.filter(s=>t[s+'完成時間']).map(k=>[t[k+'完成時間'],k+'已完成']))];
 return events.sort((a,b)=>b[0].localeCompare(a[0])).map(([d,t])=>'<div class="event"><time>'+md(d)+'</time><p>'+e(t)+'</p></div>');
}
function card(p){
 const id=p.personId,t=activeTasks().find(t=>t.personId===id),events=history(p);
 const due=records().find(r=>r.personId===id&&!r.prospect&&missing(r).length);
 const facts=[p.購屋動機,p.需求房型,p.購屋預算&&'預算 '+p.購屋預算+(/^[\d,.]+$/.test(p.購屋預算)?' 萬':''),p.來源管道].filter(Boolean);
 const room=p.成交戶別||full(p)||(p.賞屋戶別?p.賞屋戶別+' ・ 樓層待確認':'未指定');
 return `<section class="panel person pad stack"><div class="spread"><p class="kicker">客戶卡 ・ ${e(p.接待人員)}</p>${statusTag(p)}</div>
 <div class="row gap"><span class="av">${e(p.姓名[0])}</span><div><h2>${e(p.姓名)}</h2><p class="hint">${e(facts.join(' ・ '))}</p>${p.電話?'<p class="hint">'+e(p.電話)+'</p>':''}</div></div>
 ${summary((formal(p)?'成交戶別':p.prospect?'意向戶別':'上次看房')+'　'+room,[p.客戶磨點,p.再訪計畫&&'再訪計畫 ・ '+p.再訪計畫].filter(Boolean).join(' ／ ')||'可補充客戶最在意的條件。')}
 ${p.下次追蹤日&&!formal(p)?'<div class="small '+(p.下次追蹤日<today()?'rust':'blue')+'">下次追蹤　'+e(p.下次追蹤日)+'</div>':''}
 ${due?button('補齊 '+md(due.訪客日期)+' 資料 ・ '+missing(due).length+' 欄','fill',due.id,'','pen'):''}
 ${formal(p)&&!t&&p.已刪進度?.length&&HXDeals.keys(p.成交戶別,false).every(k=>p.已刪進度.includes(k))?'<p class="hint">進度已刪除，成交紀錄保留。</p>':(formal(p)||t)&&rights.tasks?button('已購進度','buPerson',id,'primary','clipboard'):'<div class="pair">'+button('查房車','match',id,'','room')+(p.prospect?button('預約清單','old','appointments','primary','cal'):button('記回訪','follow',id,'primary','phone'))+'</div>'}
 <div class="row wrap subactions">${!formal(p)?button('記來電','callClient',id,'tight'):''}${!formal(p)&&!p.prospect?button('回訪草稿','draft',id,'tight'):''}${!formal(p)&&(!p.prospect||openAppts(p).some(a=>a.預約日期<=today()))?button(p.prospect?'確認到場':'回籠登記','revisit',id,'tight'):''}${p.prospect?'':button('完整資料','edit',p.id,'tight')}${formal(p)?button('維修通報','repairNew',id,'tight'):(p.prospect?'':button('約看屋','book',id,'tight'))}</div>
 <div class="section stack"><div class="spread"><h3>最近往來</h3>${events.length>3?button('全部 '+events.length+' 筆','log',id,'plain tight'):''}</div><div class="timeline">${events.slice(0,3).join('')||'<small>尚無紀錄</small>'}</div></div></section>`;
}
function showCard(id){
 const p=client(id);if(!p)return;current=id;
 if($('#modal').open||$('#universal')?.value.trim()||matchMedia('(max-width:895px)').matches||!['clients','today'].includes(active))dialog('客戶資料',card(p));else draw();
}
function form(action,id,body,submit='儲存'){
 return '<form class="stack" data-save="'+action+'" data-id="'+e(id)+'">'+body+'<button class="btn primary fill" type="submit">'+e(submit)+'</button></form>'
}
function follow(p){
 const dates=[[1,'明天'],[3,'三天後'],[7,'一週後']].map(([n,t])=>button(t,'when',n,'tight')).join('');
 dialog('記回訪 ・ '+p.姓名,form('follow',p.personId,select('本次結果','result',opt(['已聯繫','未接通','等家人討論','想約再訪','暫停追蹤']))+textArea('談話重點','note','','maxlength="320" placeholder="例如，同樓層雙車位，週末再約"')+'<div class="row wrap">'+dates+'</div>'+field('下次追蹤日','when',day(1),'type="date" min="'+day(1)+'" required')+'<small>只有選擇「暫停追蹤」才會取消下一次提醒。</small>','儲存回訪'));
}
function planFields(budget='',plan=''){
 return '<div class="pair visitPlans">'+field('購屋預算','budget',budget,'maxlength="80" placeholder="例 1200 萬"')+field('再訪計畫','plan',plan,'maxlength="320" placeholder="例 週六帶家人來"')+'</div>';
}
function ageJob(age,job){
 return select('年齡區間','age',choose([['','待確認'],...ages.map(x=>[x,x])],age))+select('職業','job',choose([['','待確認'],...jobs.map(x=>[x,x])],job));
}
const reportInputs={source:'來源管道',area:'居住行政區',age:'年齡區間',job:'職業',layout:'需求房型',room:'賞屋戶別'};
function updateReport(f){
 const status=f.querySelector('.reportStatus');
 if(!status)return;
 const v={id:'draft',案場:'華雄天地',訪客日期:today(),接待人員:mine(),訪客類別:f.elements.visitKind?.value||'回籠',樓層:floorString(f.elements.floor.value)};
 for(const [name,key] of Object.entries(reportInputs))v[key]=f.elements[name].value;
 const gaps=missing(v);
 for(const [name,key] of Object.entries(reportInputs)){
  f.elements[name].labels[0].classList.toggle('reportGap',gaps.includes(key));
 }
 const checks=gaps.filter(k=>k.startsWith('戶別與'));
 const count=gaps.length-checks.length;
 const message=[count?'日報必填還缺 '+count+' 項':'',...checks.map(x=>'請核對'+x),gaps.length?'可先儲存':'日報必填欄位已齊'].filter(Boolean).join(' ・ ');
 status.classList.toggle('ready',!gaps.length);
 if(status.textContent!==message)status.textContent=message;
}
function reportNotice(f){
 const status=document.createElement('div');
 status.className='reportStatus';
 status.setAttribute('role','status');
 (f.querySelector('.sourceLine')||f.elements.source.closest('.pair')).before(status);
 f.addEventListener('input',()=>updateReport(f));
 f.addEventListener('change',()=>updateReport(f));
 updateReport(f);
}
function arrival(p,a,fromIntake=false){
 if(!p)throw Error('先到原預約頁核對客戶。');
 const homesList=['',...Object.keys(roomClasses)];
 const kind=p.prospect?'初訪':'回籠';
 const inline=fromIntake&&!p.prospect;
 const intro=inline?'<div class="spread returnPerson"><div><b>'+e(p.姓名)+'</b><small>'+e([last4(p),today()].filter(Boolean).join(' ・ '))+'</small></div>'+button('重選客戶','pickReturn','','tight')+'</div>':summary('沿用原客戶資料',kind+'以到場日計一次，不會覆蓋上次接待。');
 dialog(inline?'來客登記':'確認'+kind+' ・ '+p.姓名,form(a?'arrival':'revisit',a?.id||p.personId,intro+
 motiveField()+'<div class="pair">'+select('媒體來源','source',opt(sources,p.來源管道||'待確認'))+select('地區','area',opt(visitAreas,p.居住行政區||'待確認'))+'</div><div class="pair">'+ageJob(p.年齡區間,p.職業)+'</div>'+planFields(p.購屋預算??'')+'<div class="pair">'+select('賞屋戶別','room',opt(homesList,p.賞屋戶別))+field('樓層（可後補）','floor',p.樓層||'','maxlength="4" placeholder="12F"')+'</div><div class="pair">'+select('需求房型','layout',opt(['','2房','3房','4房','5房'],p.需求房型))+field('下次追蹤','when',day(3),'type="date" min="'+today()+'"')+'</div>'+textArea('本次關注重點','focus',p.客戶磨點||'','maxlength="250"'),'確認到場 ・ '+kind),inline);
 reportNotice($('#modal form'));
}
function book(p){
 dialog('預約帶看 ・ '+p.姓名,form('book',p.personId,field('日期','date',day(1),'required type="date" min="'+today()+'"')+field('時間','time','14:00','required type="time"')+'<small>如與已有預約重疊，請改選時間。此動作不會自動通知客戶。</small>','新增預約'));
}


function callForm(id,person=''){
 const prev=db.calls.find(v=>v.id===id&&visible(v)),source=prev?.source||'待確認',owner=prev?.personId||person;
 attemptId=prev?.id||uid();
 const customer=client(owner);
 dialog(prev?'補正這一筆來電':'來電登記',form('call',prev?.id||'',
 '<div class="pair date-time-pair">'+field('日期','date',prev?.date||today(),'required type="date" max="'+today()+'"')+field('時間','time',prev?.time||now().slice(11,16),'type="time" required')+'</div>'+
 '<div class="pair">'+select('來源','source',opt(sources,source))+select('地區','area',opt(areas,prev?.area||'待確認'))+'</div>'+
 entryChips('source',['FB','POP','591','介紹','路過'].map(k=>[k,k]),source)+
 select('結果','result',opt(['詢問格局','想約看屋','詢問車位','需要回電','其他'],prev?.result))+
 (prev?.apptId?'<div class="small">已關聯 '+e(customer?.姓名)+' ・ 保留原預約</div>':
 '<div class="pair">'+field('稱呼（可後補）','caller',customer?.姓名||prev?.caller||'','maxlength="24" autocomplete="off"')+field('來電號碼','number',customer?.電話||prev?.number||'','type="tel" maxlength="22" autocomplete="off"')+'</div><div class="small" id="callerHint" hidden></div>'+
 select('關聯客戶（可略過）','person',choose([['','不指定'],...clientsList().map(p=>[p.personId,p.姓名+' ・ '+p.電話])],owner)))+
 textArea('備註','memo',prev?.memo||'','maxlength="160"')+'<small>來電不列入來人。需要預約時，從日報按「帶入預約」。</small>',prev?'更新這一筆':'記錄來電'));
 const f=$('#modal form');
 if(!prev&&!person){
  const select=f.elements.person.closest('div'),memo=f.elements.memo.closest('div');
  if(select!==f && memo!==f && select.parentElement===f && memo.parentElement===f){
   const more=document.createElement('details');more.className='paperExtras';more.innerHTML='<summary>關聯客戶與備註</summary>';
   select.before(more);more.append(select,memo);
  }
 }
 function syncSelect(){
  f.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===f.elements.source.value)))
 }
 f.elements.source.oninput=syncSelect;
 if(!prev?.apptId){
  const hint=$('#callerHint'),contact=f.elements.number,link=f.elements.person;
  contact.oninput=()=>{
   const hits=clientsList().filter(c=>tel(contact.value).length>=8&&tel(c.電話)===tel(contact.value));
   if(link.value&&tel(client(link.value)?.電話)!==tel(contact.value))link.value='';
   hint.textContent=hits.length?'同號碼有 '+hits.map(p=>p.姓名).join('、')+'，請從下方選擇是否關聯。':'';
   hint.hidden=!hits.length;if(hits.length&&link.closest('details'))link.closest('details').open=true;
  };
  link.onchange=()=>{const p=client(link.value);if(p){f.elements.caller.value=p.姓名;contact.value=p.電話;hint.hidden=true}};
 }
}
const pending=v=>!v.source||!v.area||v.source==='待確認'||v.area==='待確認';
const roomClasses={A1:['3房','4房','5房'],A2:['2房','3房','5房'],A3:['2房','3房'],A5:['2房','4房'],A6:['2房'],A7:['3房'],B1:['3房','4房'],B2:['2房','3房'],B3:['2房','3房'],B5:['2房','4房'],B6:['2房'],B7:['2房','3房']};
function missing(v){
 const list=head11.filter(k=>!String(v[k]||'').trim()||v[k]==='待確認');
 if(v.賞屋戶別&&v.需求房型&&!roomClasses[v.賞屋戶別]?.includes(v.需求房型))list.push('戶別與房型對照');
 if(homes.size&&v.樓層&&v.賞屋戶別&&!homes.has(full(v)))list.push('戶別與樓層');
 return list
}
function reportData(){
 const calls=db.calls.filter(a=>visible(a)&&a.date===rv);
 const visits=records().filter(r=>!r.prospect&&r.訪客日期===rv);
 const gaps=visits.filter(r=>missing(r).length);
 return {calls,visits,gaps}
}
function counters(list){return '<div class="countergrid">'+list.map(([name,value])=>'<div class="soft"><small>'+e(name)+'</small><div class="bill">'+e(value)+'</div></div>').join('')+'</div>'}
function table(headers,rows){
 return '<div class="tableBox"><table><thead><tr>'+headers.map(s=>'<th>'+e(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function countBy(list,get){
 let m=new Map;for(const item of list){const v=get(item)||'待確認';m.set(v,(m.get(v)||0)+1)}return Array.from(m).sort((a,b)=>b[1]-a[1]);
}
function tagsFor(items,get){
 return '<div class="row wrap">'+(countBy(items,get).map(([v,n])=>pill(v+'　'+n,v==='待確認'?'sign':'')).join('')||'<small>尚無資料</small>')+'</div>'
}
function saveCsv(name,arr){
 const cell=x=>{let v=String(x??'');if(/^[\s]*[=+@-]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'};
 const blob=new Blob(['\uFEFF'+arr.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='現場核對_'+name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)
}
let dailyTeam=false;
const dailyAllowed=()=>!!(port.manager&&rights.reports&&rights.customerList&&rights.appointments);
function dailyTabs(){
 if(!dailyAllowed())return '';
 return '<div class="row wrap" role="group" aria-label="日報範圍">'+
 ['個人','團隊'].map((label,i)=>'<button type="button" data-do="dailyScope" data-id="'+i+'" aria-pressed="'+(dailyTeam===!!i)+'" class="btn '+(dailyTeam===!!i?'primary':'')+'">'+label+'</button>').join('')+'</div>';
}
function teamDailyPage(){
 return head('團隊日報核對','全案當日統計，預約與實際來訪分開計算。',button('週月報表','old','reports','','clipboard'))+dailyTabs()+
 '<section class="panel pad stack"><div class="row wrap"><h2>團隊接待紀錄</h2><input type="date" class="dateInput" aria-label="核對日期" id="reportDate" value="'+e(rv)+'" max="'+today()+'"></div><div id="dailyTotals" class="stack" aria-live="polite">讀取團隊資料中…</div></section>';
}
async function loadDailyTotals(){
 const box=$('#dailyTotals'),date=rv;
 if(!box||!dailyTeam||!dailyAllowed())return;
 try{
  const res=await port.send('fieldSummary',{date});
  if(!box.isConnected||rv!==date||!dailyTeam||!dailyAllowed())return;
  const v=res.values;
  if(res.date!==date||!Array.isArray(res.staff)||!['calls','first','returning','other','scheduled','arrived','missingCalls','missingVisits'].every(k=>Number.isInteger(v[k])&&v[k]>=0))throw Error();
  box.innerHTML=counters([['來電',v.calls],['初訪',v.first],['回籠',v.returning],['待核對',v.missingCalls+v.missingVisits]])+
   '<p class="hint">當日預約 '+v.scheduled+' 組，其中已到場 '+v.arrived+' 組。其他來訪 '+v.other+' 組。</p>'+
   '<h3>各業務接待組數</h3>'+(res.staff.length?table(['業務','初訪','回籠','其他'],res.staff.map(r=>[r.staff,r.first,r.returning,r.other])):'<p>當日尚無來訪紀錄。</p>')+
   '<small>待核對含來電 '+v.missingCalls+' 筆、來訪 '+v.missingVisits+' 筆。個人明細與下載請切回「個人」。</small>';
 }catch{if(box.isConnected)box.innerHTML='<p>團隊資料未載入，請重新核對。</p>'+button('重新讀取','dailyScope','1')}
}

function reportPage(){
 if(dailyTeam&&dailyAllowed())return teamDailyPage();
 const {calls,visits,gaps}=reportData(),todo=calls.filter(pending).length+gaps.length;
 const first=visits.filter(r=>r.訪客類別==='初訪').length,back=visits.filter(r=>r.訪客類別==='回籠').length;
 return head('個人日報核對','只列自己的來電與實際到場紀錄。',button('來客登記','new','','','pen')+callButton()+(!dailyAllowed()?button('週月報表','old','reports','','clipboard'):''))+dailyTabs()+`
 <div class="cols"><div class="stack"><section class="panel pad stack">
 <div class="row wrap"><h2>接待紀錄</h2><input type="date" aria-label="核對日期" id="reportDate" class="dateInput" value="${rv}" max="${today()}"></div>
 ${counters([['來電',calls.length],['初訪',first],['回籠',back],['待核對',todo]])}
 <div class="section stack"><h3>來電紀錄</h3>${calls.map(callRow).join('')||'<small>當天沒有來電。</small>'}
 <div class="section stack"><h3>來電媒體與地區</h3>${tagsFor(calls,c=>c.source)}${tagsFor(calls,c=>c.area)}</div>
 </div></section>
 <section class="panel pad stack"><h2>當日來訪</h2>${visits.map(v=>'<div class="spread"><div><b>'+e(v.姓名)+' ・ '+e(v.訪客類別)+'</b><p class="hint">'+e([v.來源管道,full(v)||v.賞屋戶別,v.接待人員].filter(Boolean).join(' ・ '))+'</p>'+(gaps.includes(v)?'<span class="small rust">'+e(missing(v).join('、'))+' 待核對</span>':'')+'</div>'+button(gaps.includes(v)?'補齊資料':'查看資料','fill',v.id,'tight')+'</div>').join('')||'<small>尚無已確認到場的客戶。</small>'}
 ${visits.length?table(head11,visits.map(v=>head11.map(k=>v[k]||'—'))):''}
 </section></div>
 <aside class="stack"><section class="panel pad stack"><h2>輸出前核對</h2>
 ${summary(todo?'有 '+todo+' 筆資料待核對':'日報欄位已核對','只核對自己的接待紀錄。缺欄的項目補齊後可下載。',todo?'warn':'')}
 ${button('下載來電核對表','download','calls','','doc',!calls.length||calls.some(pending))}
 ${button('下載來訪 11 欄','download','visits','','doc',!visits.length||gaps.length>0)}
 <small>核對表不含姓名、電話或備註。正式來訪仍走原匯出程序，請勿直接覆蓋主檔。</small></section>
 <section class="panel pad stack"><h3>本次操作紀錄</h3>${db.receipts.filter(v=>v.person===mine()).slice(0,6).map(v=>'<div class="spread"><span class="small">'+e(v.summary)+'</span><small>'+e(v.time.slice(5,16).replace('T',' '))+'</small></div>').join('')||'<small>還沒有操作紀錄。</small>'}</section></aside></div>`;
}
function exportRows(k){
 const {calls,visits,gaps}=reportData();
 if(k==='calls'&&calls.length&&!calls.some(pending))saveCsv('來電核對_'+rv,[['紀錄編號','日期','時間','來源管道','居住行政區','結果'],...calls.map(v=>[v.id,v.date,v.time,v.source,v.area,v.result])]);
 else if(k==='visits'&&visits.length&&!gaps.length)saveCsv('來訪11欄_'+rv,[head11,...visits.map(v=>head11.map(h=>v[h]))]);
 else fail('請先補齊資料。')
}
const intents=[
 ['車位','汽車停車車道車位停車場機械車格雙車兩台同層車庫平面車位兩個車位充電車位','您上次提到停車需求，兩個車位放在同一層，還是靠近電梯，哪個對您比較方便？我可以先照您的偏好核對。'],
 ['預算','總價單價折扣預算便宜價格價錢太貴負擔自備款付款貸款每個月月付銀行利息利率頭期款','上次聊到購屋預算，您比較想先看自備款安排，還是每月負擔？我可以整理付款資料讓您和家人討論。'],
 ['格局','採光空間房間格局客廳房型動線窗戶主臥餐廳朝向陽台景觀坪數實品屋','想再確認一下，您比較在意客廳採光還是房間大小？下次可以挑您方便的時段，現場比較兩個格局。'],
 ['家人','家人夫妻孩子小孩爸爸媽媽一起討論爸媽父母長輩太太先生老婆再約週末放假','上次您想和家人一起看看。我可以先整理上次看過的重點，平日傍晚或週末，哪個時段比較方便？'],
 ['交屋','交屋驗屋複驗入住裝潢搬家對保交付工期收款簽約','上次談到接下來的安排，我可以先整理待確認事項。您最想先知道時程，還是要準備哪些文件？']
];
function grams(s){
 const t=String(s).replace(/[^\u4e00-\u9fff]/g,'');return [...new Set([...t,...Array.from(t.slice(1),(_,i)=>t.slice(i,i+2))])]
}
// 小型多項式貝氏分類器。訓練語料都是通用例句，不讀取任何客戶庫或網路模型。
const lessons=[
 ['想確認兩個車位是否在同一層','雙車家庭想停同一層','兩台車希望靠電梯','平面車位離電梯會很遠嗎','汽車進出轉彎半徑'],
 ['每月的房貸要繳多少','預算內的總價有多少選擇','現金自備款不夠','頭期款和每月貸款負擔','要看總價和折扣'],
 ['客廳採光格局想再看一下','房間動線與餐廳大小','玄關動線','主臥可以放雙人床嗎','客廳朝向日照'],
 ['家人都要到齊才方便','等父母一起過來看房','和太太討論','先生和長輩一起討論','週末約家人'],
 ['驗屋預計哪一天','何時能裝潢入住','對保安排什麼時間','何時簽約交屋','複驗資料及交付']
];
const vocab=new Set();
const languageModels=lessons.map((docs,i)=>{
 const counts=new Map();let n=0;
 for(const doc of [...docs,intents[i][1]])for(const w of grams(doc)){vocab.add(w);counts.set(w,(counts.get(w)||0)+1);n++}
 return {counts,n};
});
function predict(s){
 const words=grams(s).filter(v=>vocab.has(v));if(!words.length)return -1;
 const rank=languageModels.map(({counts,n},i)=>({i,score:words.reduce((z,w)=>z+w.length*Math.log(((counts.get(w)||0)+.6)/(n+.6*vocab.size)),0)})).sort((x,y)=>y.score-x.score);
 return rank[0].score-rank[1].score>.95?rank[0].i:-1;
}
function draft(p){
 const i=predict((p.客戶磨點||'')+' '+(p.接待補充||'')), id=p.personId;
 dialog('回訪話術草稿',`<div class="stack">${summary(p.姓名+' ・ '+(full(p)||p.賞屋戶別||'尚未看房'),p.客戶磨點||'請手動選擇回訪主題。')}
 ${select('本機建議主題，可自由切換','topic',choose([['-1','一般回訪'],...intents.map(([t],k)=>[String(k),t])],String(i)))}
 ${textArea('可編輯草稿','message','','rows="6" maxlength="700"')}
 <div class="pair">${button('複製文字','copyDraft','','primary','doc')}${button('記錄回訪','follow',id)}</div><small>用本機文字分類模型挑選範本，不會上傳任何資料。請自行審閱，系統不會自動發送。</small></div>`);
 function build(){const k=Number($('#topic').value);$('#message').value=p.姓名+'您好，'+(k===-1?'想請問您上次看完後，還有哪個細節想再確認？我可以先幫您整理。':intents[k][2])}
 $('#topic').onchange=build;build();
}


const compact=v=>String(v??'').normalize('NFKC').toUpperCase().replaceAll('樓','F').replace(/[\s/／\-–—段棟號戶()（）]/gu,'');
const tel=v=>String(v||'').normalize('NFKC').replace(/\D/g,'').replace(/^886(?=9\d{8}$)/,'0');
const last4=p=>tel(p.電話).length>=4?'末四碼 '+tel(p.電話).slice(-4):'';
const chip=(label,act,id,on)=>'<button class="chip" type="button" data-do="'+act+'" data-id="'+e(id)+'" aria-pressed="'+!!on+'">'+e(label)+'</button>';
const openAppts=p=>related('appointments',p.personId).filter(a=>['待回籠','待到訪'].includes(a.狀態));
function clientAllows(p,f){
 if(f==='follow')return !formal(p)&&!p.停追&&p.下次追蹤日&&p.下次追蹤日<=today();
 if(f==='visit')return openAppts(p).length;
 if(f==='deal')return formal(p);
 if(f==='fill')return records().some(r=>r.personId===p.personId&&!r.prospect&&missing(r).length);
 return true
}
function findClients(q){
 const key=compact(q),phone=tel(q);
 return clientsList().filter(p=>!key||db.calls.some(c=>visible(c)&&c.personId===p.personId&&compact(c.memo).includes(key))||(/^\+?\d+$/.test(key)&&phone.length>=3&&tel(p.電話).includes(phone))||[p.姓名,p.電話,HXDeals.search(p),p.賞屋戶別,full(p),p.購屋預算,p.來源管道,p.居住行政區,p.客戶磨點,p.接待補充,p.需求房型,p.車位編號].some(v=>compact(v).includes(key)))
}
const toolsList=[
 ...(canTeam()?[['全組客戶','scope','team','團隊客戶 主管 名單','users']]:[]),
 ['來客登記','new','','新增來人 初訪 接待 登記客戶','pen'],['回籠登記','manualReturn','','再訪 舊客 回來看屋','reset'],['來電登記','call','','電話 進線','call'],['預約賞屋','reserve','','預約帶看 看屋','cal'],['預約清單','old','appointments','行事曆 改期','cal'],
 ['查戶別與格局','lookup','','樓層 房型 坪數 平面圖 銷控 房屋 可售','room'],['查車位','lookup','parking','停車 車格 地下室','car'],['待補資料','page','pending','缺漏 補件','pen'],
 ['我的客戶','page','clients','回訪 回籠 再訪 客戶名單 客戶卡','users'],['日報核對','page','check','報表 統計 匯出 Excel CSV','clipboard'],['排班管理','old','schedule','休假 排休 班表','cal'],['維修通報','old','maintenance','修繕 報修','doc'],['已購與交屋','page','sales','簽約 對保 驗屋 拆款 已購 收款 交屋','clipboard']
];
let carRows=[],unitRows=[];
const stockFree=r=>r.isCar?parkOK(r.key):available(r.key);
const stateText=r=>stockFree(r)?'可售':(r.status==='available'?'已售':r.statusLabel||'待核對');
function resultStock(q,rows){
 const key=compact(q).replace(/兩房|二房/g,'2房').replaceAll('三房','3房').replaceAll('四房','4房').replaceAll('五房','5房');
 if(!key)return rows;
 const matches=rows.filter(r=>[r.key,r.isCar?r.type:bucket(r),r.isCar?r.level:r.floor,r.isCar?'車位'+r.key:'',r.isCar?'':r.area+'坪',stateText(r)].some(v=>compact(v).includes(key)));
 const rank=r=>compact(r.key)===key||compact(r.key)===key+'F'?0:compact(r.key).startsWith(key)?1:2;
 return matches.sort((a,b)=>rank(a)-rank(b));
}
function stockItem(r){
 const info=r.isCar?r.type+' ・ '+r.level:(r.area?'約 '+r.area+' 坪':'坪數待核對');
 return '<div class="stockRow"><button class="stockLink" type="button" data-do="model" data-id="'+r.key+'"><span class="glyph">'+ico(r.isCar?'car':'room')+'</span><span><b>'+e(r.key)+'</b><small>'+e(info)+'</small></span>'+pill(stateText(r),stockFree(r)?'ok':'dim')+ico('arrow','sm')+'</button>'+(!r.isCar&&stockFree(r)?button('帶入登記','new',r.key,'tight'):'')+'</div>'
}
function renderSearch(value){
 const q=value.trim(),key=compact(q),out=$('#found');
 out.hidden=!q;$('#daily').hidden=!!q;
 if(!q){out.innerHTML='';return}
 const people=key?findClients(q):[],commands=key?toolsList.filter(a=>(a[1]!=='old'||canOpen(a[2]))&&(a[1]!=='lookup'||rights.priceMenu)&&(a[2]!=='sales'||rights.tasks)&&compact(a[0]+' '+a[3]).includes(key)):[],units=key?resultStock(q,unitRows):[],cars=key?resultStock(q,carRows):[];
 const grouped=canTeam()&&key?teamRows().filter(p=>matchesTeam(p,q)):[];
 const count=grouped.length+people.length+commands.length+units.length+cars.length;
 let html='<div class="spread"><h2>搜尋結果</h2>'+button('清除','clearSearch','','tight','cross')+'</div>';
 if(commands.length)html+='<div class="row wrap">'+commands.map(([n,a,k,,i])=>button(n,a,k,'',i)).join('')+'</div>';
 const calls=key?db.calls.filter(c=>visible(c)&&!c.personId&&[c.caller,c.number,c.memo].some(v=>compact(v).includes(key))):[];
 if(calls.length)html+='<section><h3>未關聯來電 ・ '+calls.length+'</h3>'+calls.map(c=>'<small>'+e(c.date)+'</small>'+callRow(c)).join('')+'</section>';
 if(grouped.length)html+='<section><div class="spread"><h3>全組客戶 ・ '+grouped.length+' 筆</h3>'+button('看全部','allTeam','','tight')+'</div>'+grouped.slice(0,5).map(teamItem).join('')+'</section>';
 if(people.length)html+='<section><div class="spread"><h3>我的客戶 ・ '+people.length+'</h3>'+(people.length>5?button('看全部','allClients','','tight'):'')+'</div>'+people.slice(0,5).map(p=>'<div class="item"><button class="line" data-do="person" data-id="'+e(p.personId)+'"><span class="av">'+e(p.姓名[0])+'</span><span class="grow"><b>'+e(p.姓名)+' '+statusTag(p)+'</b><span class="hint">'+e([last4(p),p.成交戶別||full(p)||p.賞屋戶別,p.需求房型].filter(Boolean).join(' ・ '))+'</span></span>'+ico('arrow')+'</button>'+(!formal(p)&&!p.prospect?button('記回訪','follow',p.personId,'tight'):'')+'</div>').join('')+'</section>';
 for(const [name,list,k] of [['戶別',units,'housing'],['車位',cars,'parking']]){
  if(!list.length)continue;
  html+='<section><div class="spread"><h3>'+name+' ・ '+list.length+' 筆</h3>'+button('看清單','lookup',k+'|'+q,'tight')+'</div><div class="stockList">'+list.slice(0,4).map(stockItem).join('')+'</div></section>'
 }
 if(units.length||cars.length)html+='<small>'+e(stockStamp())+'</small>';
 if(!count&&!calls.length)html+=empty('查無結果。可改用姓氏、電話末四碼、戶別或功能名稱搜尋。');
 out.innerHTML=html;
}
let lookup;
function resetLookup(mode='housing'){lookup={mode,query:'',wing:'',layout:'',free:false}}
function gotoLookup(raw){
 const parts=raw.split('|'),mode=parts[0]==='parking'?'parking':'housing';
 closeDialog();active='match';resetLookup(mode);
 lookup.query=parts.length>1?parts.slice(1).join('|'):['housing','parking'].includes(raw)?'':raw;
 draw();window.scrollTo(0,0)
}
// 全案以銷控唯一戶別、樓層車號計數，不跟著清單篩選或客戶筆數變動。
function stockSummary(){
 const title='<h2>全案售況</h2>';
 const states=['sold','available','reserved','closed','pending'];
 if(unitRows.length!==272||carRows.length!==335||unitRows.length!==STOCK.units.length||carRows.length!==STOCK.parking.length||
    ![...unitRows,...carRows].every(x=>states.includes(x.status))){
  return '<section class="panel pad">'+title+'<p>房車資料不完整，請更新後核對。</p></section>';
 }
 const sales=rows=>{
  let sold=0,free=0;
  for(const r of rows){
   if(r.status==='sold'||(r.isCar?soldPark(r.key):isSold(r.key)))sold++;
   else if(r.status==='available')free++;
  }
  return {sold,left:rows.length-sold,free};
 };
 const units=sales(unitRows),cars=sales(carRows);
 const uncertain=!connected||renews||STOCK.stale||STOCK.warning||!STOCK.stamp;
 const line=(label,key)=>'<div class="saleLine '+key+'"><span>'+label+'</span>'+
  (key==='free'&&uncertain?'<strong class="saleWait">待核對</strong>':'<span><b>'+units[key]+'</b> 戶</span><span><b>'+cars[key]+'</b> 車</span>')+'</div>';
 return '<section class="panel saleOverview" aria-label="全案售況"><div class="spread">'+title+
  '<small>共 '+unitRows.length+' 戶 ・ '+carRows.length+' 車</small></div>'+
  line('已售','sold')+line('剩餘未售','left')+line('其中可售','free')+
  '<small>未售含保留、待核對及未開放。'+(STOCK.stamp?'底表 '+e(STOCK.stamp.slice(0,10)):'')+'</small></section>';
}
function lookupPage(){
 const car=lookup.mode==='parking';
 return head('房車查詢',e(stockStamp()),button('價目表','old','price-menu','','doc')+button(car?'開車位圖':'開 3D 棟別圖','model',lookup.mode,'primary','map'))+stockSummary()+`<section class="panel pad stack">
 <div class="chips">${chip('戶別','lookupTab','housing',!car)}${chip('車位','lookupTab','parking',car)}</div>
 <div class="lookupFields"><div class="search">${ico('search')}<input type="search" id="lookupInput" value="${e(lookup.query)}" placeholder="${car?'查車號、車位規格，例如 B1-229':'查戶別、樓層或坪數，例如 B7-12F'}" aria-label="搜尋房車" autocomplete="off"></div>
 <select aria-label="棟別或地下樓層" id="lookupWing">${choose(car?[['','所有樓層'],['B1F','B1F'],['B2F','B2F'],['B3F','B3F']]:[['','全部棟別'],['A','A 棟'],['B','B 棟']],lookup.wing)}</select>
 <select aria-label="坪數或車位規格" id="lookupLayout">${choose([['',car?'所有規格':'全部坪數'],...[...new Set((car?carRows:unitRows).map(r=>car?r.type:bucket(r)))].sort().map(v=>[v,v])],lookup.layout)}</select>
 <label class="check"><input type="checkbox" id="lookupAvailable" ${lookup.free?'checked':''}>只看可售</label></div>
 <div class="spread wrap"><b id="lookupCount" role="status"></b><small>點編號查看圖面位置</small></div><div id="stockList" class="stockList"></div></section>`
}
function renderLookup(){
 const car=lookup.mode==='parking';
 const rows=resultStock(lookup.query,car?carRows:unitRows).filter(r=>(!lookup.free||stockFree(r))&&(!lookup.wing||lookup.wing===(car?r.level:r.building))&&(!lookup.layout||lookup.layout===(car?r.type:bucket(r))));
 $('#lookupCount').textContent=rows.length+(car?' 個車位':' 戶');
 $('#stockList').innerHTML=rows.map(stockItem).join('')||empty('沒有符合條件的資料，請調整篩選。')
}
async function open3D(key){
 if(!rights.priceMenu||!STOCK.units.length)throw Error('圖資尚未就緒。');
 if(!MAPDATA){notice('載入房車圖面…');MAPDATA=(await port.send('fieldLayout')).layout}
 if($('#hxPriceProjection'))return;
 const mode=key==='parking'||parks.has(key)?'parking':'housing';
 const d=document.createElement('dialog');d.id='hxPriceProjection';d.setAttribute('aria-label','華雄天地圖面');document.body.append(d);
 const s=copy(STOCK);
 for(const u of s.units)if(isSold(u.id))Object.assign(u,{status:'sold',statusLabel:'已售',crmSold:true});
 for(const p of s.parking)if(soldPark(pkKey(p)))Object.assign(p,{status:'sold',statusLabel:'已售',crmSold:true});
 d.addEventListener('close',()=>d.remove(),{once:true});
 try{openProjection(d,s,MAPDATA,mode,{unit:key,parking:[key]})}catch(err){d.remove();throw err}
}

const phoneValid=v=>/^[0-9\s+()-]+$/.test(v.normalize('NFKC'))&&tel(v).length>=8&&tel(v).length<=12;
const ages=['20以下','21-25','26-30','31-35','36-40','41-45','46-50','51-55','56-60','61-65','66以上'];
const jobs=['軍.警','公','教','自營商','電子業','傳產','服務業','上班族','金融業','自由業','醫.律','家管','退休','其他','護士'];
const cachedDrafts={};
function readDraft(kind){return cachedDrafts[kind]}
function dropDraft(kind){delete cachedDrafts[kind]}
function clearDrafts(){for(const k of ['intake','reserve'])dropDraft(k)}
function discardDraft(btn){
 const f=btn.closest('form'),kind=f.dataset.save;
 if(!confirm('清空這張尚未送出的草稿？已儲存的紀錄會保留。'))return;
 dropDraft(kind);intake(kind);
}
function persistIntake(f){
 const kind=f.dataset.save;if(kind==='fill')return;
 const v=Object.fromEntries(new FormData(f));
 cachedDrafts[kind]=v;
 let msg='本頁暫存中，重整或登出會清除';
 f.querySelector('.draftMsg').textContent=msg;
 f.querySelector('[data-do="discard"]').hidden=false;
}
const entryChips=(name,items,selected)=>'<div class="chips" data-name="'+name+'">'+items.map(([v,t])=>chip(t,'chip',v,v===selected)).join('')+'</div>';
function setChip(b){
 const f=b.closest('form'),name=b.closest('[data-name]').dataset.name;
 const t=f.elements[name];t.value=b.dataset.id;if(f.dataset.save==='call')t.dispatchEvent(new Event('input',{bubbles:true}));else{inputIntake(t);updateReport(f)}
}
function inputIntake(t){
 const f=t.closest('form'),name=t.name;
 if(name==='room'||name==='floor')syncRoom(f);
 if(name==='tel')showDuplicates(f);
 f.querySelectorAll('[data-name="'+name+'"] .chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===t.value)));
 persistIntake(f)
}
const floorString=s=>String(s||'').normalize('NFKC').trim().toUpperCase().replace('樓','F').replace(/^0+(\d)/,'$1').replace(/^(\d+)$/,'$1F');
function syncRoom(f){
 const room=f.elements.room.value,floor=floorString(f.elements.floor.value),u=homes.get(room+'-'+floor);
 const hint=f.querySelector('.roomHint');
 hint.textContent=u?u.id+' ・ '+(u.area?'約 '+u.area+' 坪':'坪數待核對'):floor?'請確認戶別和樓層。':'';

}
function phoneMatches(f){
 const number=tel(f.elements.tel.value),id=f.dataset.id,owner=records().find(p=>p.id===id)?.personId;
 return number.length>=8?clientsList().filter(p=>p.personId!==owner&&tel(p.電話)===number):[];
}
function showDuplicates(f){
 const matches=phoneMatches(f),host=f.querySelector('.duplicate');
 if(f.elements.visitKind?.value==='回籠'){host.hidden=true;host.replaceChildren();return}
 host.hidden=!matches.length;
 host.innerHTML=matches.length?'<b>找到相同電話，請先核對</b><p>只有本人再訪才沿用原卡。家人共用電話可另存新客。</p>'+matches.map(p=>button(p.姓名+' ・ '+(formal(p)||f.dataset.save==='fill'?'查看原卡':f.dataset.save==='reserve'?'沿用預約':p.prospect?'確認到場':'帶入回籠'),'reuse',p.personId,'tight')).join(''):''
}
function updateVisitKind(f){
 const returning=f.elements.visitKind.value==='回籠';
 f.querySelector('[type=submit]').textContent=returning?'儲存回籠':'儲存來客';
 // 切換類別只改本次來訪，保留現場人員剛輸入的內容。
 if(returning)for(const section of f.querySelectorAll('details'))section.open=true;
 showDuplicates(f);
}
async function registerReturn(fields){
 if(unsure)throw Error(reviewMessage(unsure));
 if(!connected||renews||navigator.onLine===false)throw Error('請保留輸入，按「更新」核對最新資料。');
 const number=tel(fields.電話),name=fields.姓名,date=today();
 const same=r=>!r.prospect&&r.姓名===name&&tel(r.電話)===number;
 const previous=records().filter(same);
 if(previous.some(x=>x.訪客日期===date)&&!confirm('今天已有來訪，確認為另一次到場嗎？'))return;
 // 只有本人名下姓名與完整電話都吻合且唯一時才關聯。共用電話不會帶入別人的資料。
 const people=number?clientsList().filter(same):[];
 if(people.length===1&&previous.every(r=>r.personId===people[0].personId)){
  const person=people[0];
  const due=openAppts(person).filter(a=>a.預約日期===date);
  const ap=due.length===1?due[0]:null;
  return commit(d=>nextVisit(d,person,ap?d.appointments.find(a=>a.id===ap.id):null,{...fields,停追:false}),'回籠登記');
 }
 // 無可唯一關聯的原卡時使用完整登記的新增功能，不更改任何舊列。
 const state=await port.send('fieldRead',{actor:db.actor,rev:db.revision});
 if(!state.unchanged||date!==today()){renews=true;throw Error('資料或日期已有更新，請先重新核對。')}
 let saved;
 try{
  saved=await port.addReturn({...fields,電話:number,訪客日期:date,接待人員:mine()});
  if(!saved?.id||saved.訪客類別!=='回籠'||saved.訪客日期!==date)throw Error('未收到回籠確認');
 }catch(err){
  if(['FORBIDDEN','VALIDATION_ERROR','INVALID_SESSION','UNAUTHORIZED'].includes(err.code))throw err;
  unsure='回籠登記';badConnection();throw Error(reviewMessage(unsure));
 }
 logs.unshift({time:now(),summary:'回籠登記',person:mine()});
 const row={...saved,personId:saved.id,接待人員:mine()};
 syncConfirmedRow('customers',row);
 return row;
}
function pickReturn(query=''){
 dialog('選擇舊客戶','<div class="stack">'+'<div class="search">'+ico('search')+
  '<input id="returnQuery" type="search" aria-label="搜尋我的舊客戶" placeholder="姓名、電話末四碼或戶別" autocomplete="off" maxlength="48"></div>'+
  '<div id="returnMatches" aria-live="polite"></div></div>',true);
 $('#returnQuery').value=query;
 listReturns();
 $('#returnQuery').focus({preventScroll:true});
}
function listReturns(all=false){
 const query=$('#returnQuery').value.trim(),key=compact(query),number=tel(query);
 // 依原客戶識別碼篩選，保留同名、共用電話的不同客戶。
 const sold=new Set(records().filter(formal).map(r=>r.personId));
 const rows=clientsList().filter(p=>!p.prospect&&!sold.has(p.personId)&&(
  !query||(key&&[p.姓名,p.賞屋戶別,full(p)].some(x=>compact(x).includes(key)))||
  (/^\+?\d+$/.test(key)&&number&&tel(p.電話).includes(number))
 ));
 const shown=all?rows:rows.slice(0,8);
 const title=query?'符合的客戶':'我的近期來客';
 $('#returnMatches').innerHTML='<p class="hint">'+title+' ・ '+rows.length+' 組</p>'+
  (shown.map(p=>{
   const info=[last4(p),full(p)||p.賞屋戶別,p.訪客日期===today()?'今天已到場':p.訪客日期&&'上次 '+md(p.訪客日期)].filter(Boolean).join(' ・ ');
   return '<button type="button" class="returnRow" data-do="returnChoice" data-id="'+e(p.personId)+'"><span><b>'+e(p.姓名)+'</b><small>'+e(info)+'</small></span>'+ico('arrow')+'</button>';
  }).join('')||empty(query?'找不到符合的舊客戶，請核對姓名或電話。':'目前沒有可登記回籠的客戶。'))+
  (shown.length<rows.length?button('顯示全部','allReturns','','plain fill'):'')+
  '<p class="hint">只列出你接待過的未成交客戶。首次預約請從今日清單帶入接待。</p>';
}
function arriveClient(p,fromIntake=false){
 if(p?.prospect&&!openAppts(p).some(x=>x.預約日期<=today()))throw Error('尚未到預約日，請先調整預約日期。');
 if(!p||formal(p))throw Error('請從已購進度查看。');
 const due=openAppts(p).filter(a=>a.預約日期<=today()).sort((a,b)=>b.預約日期.localeCompare(a.預約日期));
 if(due.length>1){dialog('選擇到場預約','<div class="stack">'+due.map(a=>button(a.預約日期+'　'+a.預約時段,fromIntake?'intakeArrival':'arrival',a.id)).join('')+'</div>');return}
 arrival(p,due[0],fromIntake);
}
function useExisting(id,b){
 const p=client(id),f=b.closest('form'),k=f.dataset.save;
 if(formal(p)||k==='fill')return showCard(id);
 const v=Object.fromEntries(new FormData(f));
 if(k==='reserve'&&p.prospect)return openOriginal('appointments');
 if(k==='reserve'){book(p);$('#date').value=v.date;$('#time').value=v.time}
 else{
  arriveClient(p,k==='intake');
  const target=$('#modal form');
  if(!target)return;
  for(const key of ['room','floor','layout','focus','when','area','source','motive','age','job','budget','plan'])if(v[key]&&v[key]!=='待確認')target.elements[key].value=v[key];
  updateReport(target);
 }
 const target=$('#modal form');if(target)target.dataset.fromDraft=k;
}
function intake(kind='intake',id='',unit='',requested=''){
 const isFill=kind==='fill',reserve=kind==='reserve',r=isFill?records().find(v=>v.id===id):null;
 if(isFill&&(!r||r.prospect))throw Error('找不到來訪紀錄。');
 const prev=isFill?null:readDraft(kind),v=prev||{},u=homes.get(unit);
 if(prev&&u&&!confirm('已有未送出的來客草稿。要把 '+u.id+' 帶入這張草稿嗎？'))return intake(kind);
 const source=v.source||r?.來源管道||'待確認',room=u?.house||v.room||r?.賞屋戶別||'',layout=v.layout||r?.需求房型||'';
 const when=v.when??r?.下次追蹤日??'';
 const main=`<div class="entryTop"><span>${e(mine())} ・ ${e(r?.訪客日期||today())}${reserve?'':r?' ・ '+e(r.訪客類別):''}</span><small>尚未送出</small></div>
 ${kind==='intake'?select('訪客類別','visitKind',opt(['初訪','回籠'],requested||v.visitKind||'初訪')):''}
 <div class="pair">${field('客戶稱呼 *','who',v.who??r?.姓名??'','required maxlength="24" placeholder="例如 林小姐" autocomplete="off"')}${field('聯絡電話','tel',v.tel??r?.電話??'','type="tel" maxlength="22" placeholder="可後補" autocomplete="off"')}</div><div class="note warn duplicate" hidden></div>
 ${reserve?'<div class="pair date-time-pair">'+field('預約日期 *','date',v.date||today(),'required type="date" min="'+today()+'"')+field('時段 *','time',v.time||'14:00','required type="time"')+'</div>':''}
 <div class="sourceLine">${reserve?select('客戶來源','source',opt(sources,source)):'<div class="pair">'+select('客戶來源','source',opt(sources,source))+motiveField(v.motive??r?.購屋動機??'')+'</div>'}${entryChips('source',['FB','POP','591','介紹','路過'].map(k=>[k,k]),source)}</div>
 <div class="tri">${select('需求房型','layout',choose([['','待確認'],...['2房','3房','4房','5房'].map(k=>[k,k])],layout))}${select('賞屋戶別','room',choose([['','未指定'],...Object.keys(roomClasses).map(k=>[k,k])],room))}${field('樓層','floor',u?.floor||v.floor||r?.樓層||'','inputmode="numeric" maxlength="4" placeholder="例 12"')}</div>
 <small class="roomHint"></small>
 ${reserve?'':planFields(v.budget??r?.購屋預算??'',v.plan??r?.再訪計畫??'')}
 ${field('需求或備註','focus',v.focus??r?.客戶磨點??'','maxlength="320" placeholder="例如 週末帶家人看三房"')}
 ${!reserve?'<div class="sourceLine">'+field('下次追蹤','when',when,'type="date"')+entryChips('when',[[day(1),'明天'],[day(3),'三天後'],[day(7),'一週後'],['','未定']],when)+'</div>':''}
 <details ${isFill||v.age||v.job||v.area&&v.area!=='待確認'?'open':''}><summary>地區、年齡、職業${isFill?'':'（可後補）'}</summary><div class="tri">
 ${select('居住行政區','area',opt(visitAreas,v.area||r?.居住行政區||'待確認'))}${ageJob(v.age||r?.年齡區間,v.job||r?.職業)}</div></details>
 <div class="entryTop">${isFill?'<small>只更正本次來訪，保留其他紀錄。</small>':'<small class="draftMsg">'+(prev?'已接續此分頁草稿':reserve?'預約不列入來人。':'只填稱呼也能先存，稍後可從待補資料繼續。')+'</small>'+button('清空草稿','discard','','plain tight')}</div>`;
 dialog(isFill?'補正來訪資料':reserve?'預約賞屋':'來客登記',form(kind,id,main,isFill?'儲存這筆來訪':reserve?'建立預約':'儲存來客').replace('class="stack"','class="stack intake" autocomplete="off"'),true);
 const f=$('form.intake');showDuplicates(f);
 if(!reserve){
  const demographics=f.elements.age.closest('details'),grid=f.elements.room.closest('.tri');
  grid.prepend(...demographics.querySelector('.tri').children);
  grid.classList.add('visitGrid');
  demographics.remove();
  reportNotice(f);
 }
 if(!isFill)f.querySelector('[data-do="discard"]').hidden=!prev;
 if(!reserve&&!isFill){
  const start=f.elements.focus.parentElement,end=f.querySelector('.draftMsg').parentElement;
  const extra=document.createElement('details');
  extra.className='paperExtras'; extra.innerHTML='<summary>需求備註與下次追蹤</summary><div class="stack"></div>';
  start.before(extra);while(extra.nextElementSibling!==end)extra.lastElementChild.append(extra.nextElementSibling);
  extra.open=true;
  f.addEventListener('invalid',ev=>{for(let x=ev.target.parentElement;x&&x!==f;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true},true);
  updateVisitKind(f);
  if(requested)persistIntake(f);
  if(!prev)f.elements.who.focus({preventScroll:true});
 }
 if(u){syncRoom(f);persistIntake(f)}
}
async function saveIntake(f,v){
 const k=f.dataset.save,fill=k==='fill',reserve=k==='reserve',id=f.dataset.id;
 const r=fill?records().find(p=>p.id===id):null;
 if(fill&&!r)throw Error('這筆來訪已變更，請重新核對。');
 if(!v.who.trim())throw Error('請填寫客戶稱呼。');
 if(v.tel.trim()&&!phoneValid(v.tel))throw Error('請輸入 8 至 12 碼電話，或先留空。');
 const floor=floorString(v.floor);
 if(floor&&(!v.room||!/^\d{1,2}F$/.test(floor)))throw Error('請核對戶別與樓層。');
 if(floor&&homes.size&&!homes.has(v.room+'-'+floor))throw Error('請核對戶別與樓層，或先清空樓層。');
 if(!reserve&&v.when&&v.when<today()&&v.when!==r?.下次追蹤日)throw Error('追蹤日請選今天或以後。');
 if(reserve&&db.appointments.some(a=>visible(a)&&a.預約日期===v.date&&a.預約時段===v.time&&['待到訪','待回籠'].includes(a.狀態)))throw Error('此時段已有預約，請選其他時間。');
 const returning=k==='intake'&&v.visitKind==='回籠';
 const matches=phoneMatches(f);
 if(!returning&&matches.length&&!confirm('這支電話已登記。若為同一人請取消並沿用原卡。確認是不同人共用電話嗎？'))return;
 const pid=r?.personId||uid();
 const fields={姓名:v.who.trim(),電話:v.tel.trim(),來源管道:v.source,居住行政區:v.area,年齡區間:v.age,職業:v.job,需求房型:v.layout,賞屋戶別:v.room,樓層:floor,客戶磨點:v.focus.trim(),下次追蹤日:v.when||''};
 if(!reserve){
  fields.購屋預算=v.budget.trim();
  fields.再訪計畫=v.plan.trim();
  if(v.motive&&!motives.includes(v.motive))throw Error('請重新選擇購屋動機。');
  if(!fill||v.motive||!r.購屋動機||motives.includes(r.購屋動機))fields.購屋動機=v.motive||'';
 }
 if(returning){
  const saved=await registerReturn(fields);
  if(!saved)return;
  dropDraft(k);rv=today();current=saved.personId;teamMode=false;search='';filter='all';
  return finish(fields.姓名+' ・ 回籠已儲存'+(missing(saved).length?'，可至待補資料補齊。':'，已列入今日來訪。'),'clients');
 }
 const result=await commit(d=>{
  if(fill){
   const old=d.customers.find(x=>x.id===id&&visible(x));
   if(!old)throw Error('無法更新這筆資料。');
   if(fields.下次追蹤日&&fields.下次追蹤日!==old.下次追蹤日)old.停追=false;
   Object.assign(old,fields);
   if(r.id===client(pid)?.id){
    for(const a of d.appointments.filter(a=>visible(a)&&a.personId===pid&&['待到訪','待回籠'].includes(a.狀態)))Object.assign(a,{客戶姓名:old.姓名,電話:old.電話});
    for(const t of d.tasks.filter(t=>visible(t)&&t.personId===pid))t.客戶姓名=old.姓名
   }
   return old;
  }
  const newRow={id:pid,personId:pid,案場:'華雄天地',建立時間:now(),接待人員:mine(),建立者姓名:mine(),訪客日期:reserve?'':today(),訪客類別:reserve?'':'初訪',prospect:reserve,成交狀態:'未成交',...fields};
  d.customers.push(newRow);
  if(reserve)d.appointments.unshift({id:uid(),personId:pid,客戶姓名:fields.姓名,電話:fields.電話,預約日期:v.date,預約時段:v.time,建立者姓名:mine(),狀態:'待到訪',看屋需求:fields.客戶磨點});
  return newRow
 },reserve?'預約賞屋':fill?'修正來訪':'初訪登記');
 if(!fill)dropDraft(k);
 current=lastSaved||pid;
 if(!fill){rv=today();if(active==='clients'&&teamMode){teamMode=false;search='';filter='all'}}
 const left=missing(result).length;
 finish(reserve?'已建立預約，實際到場後才計入來人。':fields.姓名+' ・ 已儲存'+(left?'，還有 '+left+' 欄待核對。':'，日報欄位已齊。'),fill?active:reserve?(v.date===today()?'today':'clients'):'clients');
 if(!fill&&!reserve&&matchMedia('(max-width:895px)').matches)showCard(current)
}
function unfinished(){
 return [...records().filter(v=>!v.prospect&&missing(v).length).map(v=>({id:v.id,act:'fill',date:v.訪客日期,title:v.姓名+' ・ '+v.訪客類別,desc:missing(v).join('、')})),...db.calls.filter(c=>visible(c)&&pending(c)).map(c=>({id:c.id,act:'call',date:c.date,title:c.time+' 來電',desc:[c.source==='待確認'?'來源':'',c.area==='待確認'?'地區':''].filter(Boolean).join('、')}))].sort((a,b)=>b.date.localeCompare(a.date))
}
function pendingPage(){
 const rows=unfinished();
 return head('待補資料','共 '+rows.length+' 筆 ・ 只列出日報缺少或需要核對的欄位。',button('日報核對','page','check','','clipboard'))+'<section class="panel pad stack">'+(rows.map(r=>'<div class="spread queue"><div class="grow"><b>'+e(r.title)+'</b><p class="hint">'+e(r.date)+' ・ '+e(r.desc)+'</p></div>'+button('接著填',r.act,r.id,'tight','pen')+'</div>').join('')||empty('目前沒有待補資料。'))+'</section>'
}

function findCall(id){return db.calls.find(c=>c.id===id&&visible(c))}
function showBooking(id){
 const r=findCall(id);if(!r)return;
 if(r.apptId){const p=client(r.personId);if(p){current=p.personId;go('clients');showCard(current)}return}
 const p=client(r.personId);
 dialog('從來電帶入預約',form('fromCall',id,summary('來電 ・ '+r.source+' / '+r.area,'只建立預約。等實際到場時，才會計入初訪或回籠。')+
 (p?'<b>'+e(p.姓名)+' ・ 沿用客戶卡</b>':field('客戶稱呼','title',r.caller||'','required maxlength="24" placeholder="例如 林小姐"')+field('聯絡電話','telephone',r.number||'','type="tel" placeholder="可後補" maxlength="22"')+'<small>到場時沿用本次預約資料。</small>')+
 field('預約日期','date',today(),'type="date" required min="'+today()+'"')+
 field('時間','time','15:00','type="time" required')+textArea('看屋需求','interest',r.memo||'','maxlength="180"'),'建立預約'));
}
async function saveBooking(id,v){
 const r=findCall(id);if(!r||r.apptId)throw Error('此通來電已有預約，請到客戶卡查看。');
 const p=client(r.personId);if(!p&&!v.title?.trim())throw Error('請填客戶稱呼。');
 if(!p&&v.telephone?.trim()&&!phoneValid(v.telephone))throw Error('請核對電話，或先留空。');
 if(!p&&v.telephone?.trim()&&clientsList().some(c=>tel(c.電話)===tel(v.telephone))&&!confirm('電話已登記。若是同一人，取消並從來電按「修改」選關聯客戶。確認是共用電話的不同人嗎？'))return;
 if(p&&formal(p))throw Error('已成交客戶請從已購進度處理。');
 if(db.appointments.some(x=>visible(x)&&x.預約日期===v.date&&x.預約時段===v.time&&['待到訪','待回籠'].includes(x.狀態)&&(x.建立者姓名===(p?.接待人員||mine())||x.personId===p?.personId)))throw Error('時段已排預約，請選其他時間。');
 const pid=p?.personId||uid(),a=uid(),area=r.area,region=areas.includes(area)?visitAreas[areas.indexOf(area)]:'待確認';
 await commit(d=>{
  const row=d.calls.find(t=>t.id===id);row.personId=pid;row.apptId=a;
  const target=p||{id:pid,personId:pid,prospect:true,建立時間:now(),建立者姓名:mine(),接待人員:mine(),案場:'華雄天地',姓名:v.title.trim(),電話:v.telephone.trim(),來源管道:r.source,居住行政區:region,客戶磨點:v.interest.trim()};
  if(!p)d.customers.push(target);
  d.appointments.unshift({id:a,personId:pid,callId:id,客戶姓名:target.姓名,電話:target.電話,預約日期:v.date,預約時段:v.time,建立者姓名:target.接待人員,狀態:target.prospect?'待到訪':'待回籠',看屋需求:v.interest.trim()});
 },'來電轉預約');
 current=lastSaved||pid;finish('預約已建立，尚未計入來人。',v.date===today()?'today':'clients');
}
function callRow(c){
 return '<div class="stack callItem"><div class="spread"><div class="grow"><b>'+e(c.time)+'　'+e(c.source)+' ・ '+e(c.area)+'</b><p class="hint">'+e(c.result)+(c.personId?' ・ '+e(client(c.personId)?.姓名||'待查'):c.caller?' ・ '+e(c.caller):'')+' '+e(c.memo)+'</p></div>'+button(pending(c)?'補資料':'修改','call',c.id,'tight')+'</div>'+(!formal(client(c.personId)||{})?button(c.apptId?'已轉預約 ・ 看客戶卡':'帶入預約','fromCall',c.id,'tight','cal'):'')+'</div>';
}


function finish(msg,page=active){closeDialog();if(page!==active)go(page);else draw();notice(connected?msg:'已存入伺服器，請重新同步。')}
async function submitTrial(form,v){
 const {save:k,id}=form.dataset,p=client(id);
 if(k==='buPlan'||k==='buStage')return saveBuyer(form,v);if(k==='intake'||k==='reserve'||k==='fill')return saveIntake(form,v);
 if(k==='follow'){
  const pause=v.result==='暫停追蹤',date=pause?'':v.when;
  if(!p||(!pause&&date<=today()))throw Error('請選明天或以後的追蹤日。');
  const body=[v.result,v.note.trim()].filter(Boolean).join(' ・ ');
  await commit(d=>{noteFollow(d,p,body,date);d.customers.find(x=>x.id===p.id).停追=pause},'客戶回訪');
  return finish(pause?'已暫停追蹤':p.姓名+' ・ 下次追蹤 '+date)
 }
 if(k==='fromCall')return saveBooking(id,v);
 if(k==='call'){
  if(v.number?.trim()&&!phoneValid(v.number))throw Error('請輸入 8 至 12 碼電話，或先留空。');
  if(v.person&&!client(v.person))throw Error('無法關聯這位客戶。');
  const entry={...(v.caller!==undefined?{caller:v.caller.trim(),number:v.number.trim()}:{}),source:v.source,area:v.area,date:v.date,time:v.time,result:v.result,memo:v.memo.trim(),personId:v.person};
  const row=db.calls.find(x=>x.id===id&&visible(x));
  if(!id&&db.calls.some(x=>visible(x)&&x.time===v.time&&x.date===v.date&&x.area===v.area&&x.source===v.source)&&!confirm('同分鐘有相同來源和地區的來電。確定是另一通嗎？'))return;
  await commit(d=>{
   if(id&&!row)throw Error('來電資料不存在，請重新核對。');
   if(row){
    if(row.apptId)entry.personId=row.personId;
    Object.assign(d.calls.find(x=>x.id===id),entry);
    const prospect=d.customers.find(x=>x.personId===row.personId&&x.prospect);
    if(row.apptId&&prospect){prospect.來源管道=entry.source;prospect.居住行政區=visitAreas[areas.indexOf(entry.area)]}
   }
   else if(!d.calls.some(x=>x.id===attemptId))d.calls.unshift({...entry,id:attemptId,建立者姓名:mine(),建立時間:now()})
  },id?'補正來電':'來電登記');
  rv=v.date;return finish(pending(entry)?'已記下，尚有待確認欄位。':'來電已儲存。','check')
 }
 if(k==='book'){
  if(!p)throw Error('找不到這位客戶。');
  if(db.appointments.some(a=>visible(a)&&a.預約日期===v.date&&a.預約時段===v.time&&['待到訪','待回籠'].includes(a.狀態)&&(a.personId===id||a.建立者姓名===p.接待人員)))throw Error('這個時段已有預約，請選其他時間。');
  await commit(d=>d.appointments.unshift({id:uid(),personId:id,客戶姓名:p.姓名,電話:p.電話,建立者姓名:p.接待人員,預約日期:v.date,預約時段:v.time,狀態:p.prospect?'待到訪':'待回籠'}),'預約帶看');
  if(form.dataset.fromDraft)dropDraft(form.dataset.fromDraft);
  return finish('預約已儲存。')
 }
 if(k==='arrival'||k==='revisit'){
  const floor=v.floor.trim().toUpperCase().replace('樓','F').replace(/^(\d+)$/,'$1F');
  const ap=k==='arrival'?db.appointments.find(a=>a.id===id&&visible(a)):null;
  if(k==='arrival'&&!ap)throw Error('預約已變更。');
  const person=ap?client(ap.personId):p;if(!person)throw Error('找不到來客。');
  if(floor&&(!v.room||!/^\d{1,2}F$/.test(floor)))throw Error("請核對戶別與樓層。");
  if(floor&&homes.size&&!homes.has(v.room+'-'+floor))throw Error('樓層與戶別不符，請核對或留空。');
  if(records().some(x=>x.personId===person.personId&&x.訪客日期===today())&&!confirm('今天已有來訪，確認為另一次到場嗎？'))return;
  const edits={購屋預算:v.budget.trim(),再訪計畫:v.plan.trim(),年齡區間:v.age,職業:v.job,購屋動機:v.motive||'',賞屋戶別:v.room,樓層:floor,居住行政區:v.area,來源管道:v.source,需求房型:v.layout,客戶磨點:v.focus.trim(),下次追蹤日:v.when,停追:false};
  const r=await commit(d=>nextVisit(d,person,ap?d.appointments.find(x=>x.id===id):null,edits),'確認到場');
  if(form.dataset.fromDraft)dropDraft(form.dataset.fromDraft);
  current=r.personId;rv=today();return finish(r.姓名+' ・ '+r.訪客類別+'已列入今日來訪。')
 }
 }
document.addEventListener('submit',async ev=>{
 const form=ev.target;if(!form.dataset.save)return;ev.preventDefault();
 if(writing||refreshing){fail('正在同步，請稍候。');return}
 const values=Object.fromEntries(new FormData(form));writing=true;
 const controls=[...form.querySelectorAll('button,input,textarea,select')].filter(x=>!x.disabled);
 controls.forEach(x=>x.disabled=true);form.setAttribute('aria-busy','true');
 try{
  if(postSaveSync){
   await postSaveSync;
   if(!connected||renews)throw Error('上一筆已儲存，請更新清單後再送出本筆。');
  }
  await submitTrial(form,values)
 }catch(err){fail(err.message)}
 finally{controls.forEach(x=>x.disabled=false);writing=false;form.removeAttribute('aria-busy');badConnection()}
});
document.addEventListener('input',ev=>{
 const t=ev.target;
 if(t.closest('.bu-money'))buTotal();if(t.id==='search'){search=t.value;teamLimit=30;searchList()}
 if(t.id==='universal')renderSearch(t.value);
 if(t.id==='returnQuery')listReturns();
 if(t.id==='lookupInput'){lookup.query=t.value;renderLookup()}
 if(t.name!=='visitKind'&&t.closest('form.intake'))inputIntake(t);
});
document.addEventListener('change',ev=>{
 const t=ev.target,v=t.value;
 if(t.name==='visitKind'&&!writing){updateVisitKind(t.form);persistIntake(t.form);return}
 if(t.id==='result'&&$('#when'))$('#when').disabled=v==='暫停追蹤';
 if(t.id==='teamStaff'){teamStaff=v;teamLimit=30;searchList()}
 if(t.id==='reportDate'&&v){rv=v;draw()}
 if(t.id==='lookupAvailable'){lookup.free=t.checked;renderLookup()}
 if(t.id==='lookupWing'){lookup.wing=v;renderLookup()}
 if(t.id==='lookupLayout'){lookup.layout=v;renderLookup()}
});
async function doAction(b){
 const {go:page,do:k,id}=b.dataset;
 if(writing)return;
 if(page){if(page==='clients'&&canTeam())scopePage('team');else go(page);return}
 if(k==='page'&&id==='sales')return openOriginal('tasks');
 const p=client(id);
 switch(k){
 case 'dailyScope':if(active==='check'&&dailyAllowed()){dailyTeam=id==='1';draw()}return;
 case 'page':if(id==='clients'&&canTeam())scopePage('mine');else go(id);break;
  case 'scope':if(filter==='deal'&&rights.tasks)return openPurchases(id==='team');return scopePage(id);
  case 'allTeam':return scopePage('team',$('#universal')?.value||'');
  case 'moreTeam':teamLimit+=30;return searchList();
  case 'teamVisit':return teamDetail(id);
  case 'updateTeam':return syncGroup();
 case 'person':showCard(id);break;
 case 'filter':filter=filter===id?'all':id;draw();break;
 case 'old':openOriginal(id);break;
 case 'exitOriginal':exitOriginal();break;
 case 'edit':openOriginal('customer-form',id);break;
 case 'editTask':openOriginal('tasks',id);break;
 case 'help':help();break;
 case 'close':closeDialog();break;
 case 'call':callForm(id);break;
 case 'fromCall':showBooking(id);break;
 case 'log':dialog('完整往來 ・ '+p.姓名,'<div class="timeline">'+history(p).join('')+'</div>');break;
 case 'follow':follow(p);break;
 case 'draft':draft(p);break;
 case 'copyDraft':{const t=$('#message');t.select();try{await navigator.clipboard.writeText(t.value);b.textContent='已複製'}catch{fail('瀏覽器未允許複製，已選取草稿。')}break}
 case 'when':if(!$('#when').disabled)$('#when').value=day(+id);break;
 case 'book':book(p);break;
 case 'intakeArrival':
 case 'arrival':{const a=db.appointments.find(a=>a.id===id&&visible(a));if(!a)throw Error('預約已變更。');arrival(client(a.personId),a,k==='intakeArrival');break}
 case 'returnChoice':return arriveClient(p,true);
 case 'manualReturn':return intake('intake','','','回籠');
 case 'pickReturn':return pickReturn();
 case 'allReturns':return listReturns(true);
 case 'revisit':return arriveClient(p);
 case 'stage':return openOriginal('tasks',id);
 case 'repair':case 'repairNew':return openOriginal('maintenance');
 case 'reload':
  if(canTeam())await syncGroup();
  else if(active==='clients'&&rights.tasks&&port.purchases)await port.purchases.refresh();
  return refresh(true);
 case 'classic':return originalOpen('dashboard');
 case 'logout':return port.logout();
 case 'new':intake('intake','',id);break;
 case 'reserve':intake('reserve');break;
 case 'fill':intake('fill',id);break;
 case 'chip':setChip(b);break;
 case 'discard':discardDraft(b);break;
 case 'reuse':return useExisting(id,b);
 case 'buPlan':case 'buStage':return showBuyer(id,k==='buPlan');
 case 'buPerson':{
  const rows=records().filter(x=>x.personId===id&&formal(x));
  if(!rows.length)return openOriginal('tasks');
  openPurchases();search=rows[0].姓名||'';searchList();return;
 }
 case 'clientFilter':filter=id;draw();break;
 case 'clearSearch':$('#universal').value='';renderSearch('');$('#universal').focus();break;
 case 'match':current=id;return gotoLookup(full(p)||p.賞屋戶別||'');
 case 'lookup':return gotoLookup(id);
 case 'lookupTab':resetLookup(id);draw();break;
 case 'model':return open3D(id);
 case 'allClients':{const q=$('#universal').value;go('clients');search=q;searchList();break}
 case 'callClient':callForm('',id);break;
 case 'download':exportRows(id);break;
 }
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-do],[data-go]');if(b&&!b.disabled)doAction(b).catch(err=>fail(err.message))});
$('#modal').addEventListener('close',()=>{if(!$('#modal').open)$('#modal .dlg').replaceChildren()});

$('#modal').addEventListener('cancel',ev=>{if(writing)ev.preventDefault()});
let shownDate=today();
window.hxNavigate=page=>{
 if(!port.active()||writing)return;
 if(page==='clients')scopePage(canTeam()?'team':'mine');
 else if(nav.some(([key])=>key===page)&&(page!=='match'||rights.priceMenu))go(page);
};
window.hxRefresh=(force,silent=false)=>{if(shownDate!==today()){shownDate=today();rv=shownDate;force=true}return refresh(force,silent)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.hxRefresh(true)});
window.addEventListener('offline',()=>{offline();if(!$('#modal').open)draw();badConnection()});
window.addEventListener('online',()=>window.hxRefresh(true));
window.addEventListener('pagehide',clearDrafts);
window.setInterval(()=>window.hxRefresh(false),60000);
take(first);draw();badConnection();

};
