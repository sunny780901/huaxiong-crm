/* 只在原 CRM 登入完成後進入現場工作台，沿用 apiPost。 */
window.hxPortal=(()=>{
 'use strict';
 let frame,back,owner,started=false,dirty=false,failed=false,attempt=0;
 const signed=()=>currentUser.permissions?.fieldDesk===true&&['銷售主任','專案經理'].includes(currentUser.role)&&currentUser.lineId&&currentUser.permissions?.modules?.customerList&&currentUser.permissions?.modules?.customerForm;
 const identity=()=>[currentUser.lineId,currentUser.role,currentUser.name].join('|');
 function reset(){
  clearEntry();attempt++;
  frame?.remove();back?.remove();frame=null;back=null;owner=null;started=false;dirty=false;failed=false;
  document.documentElement.classList.remove('hx-full');
 }
 function available(){return signed()&&owner===identity()}
 // 無原卡的回籠沿用既有完整表單。限制為當日新增，不傳舊客編號或成交資料。
 async function addReturn(row){
  if(!available()||!currentUser.permissions.modules.customerForm)throw Object.assign(Error('請重新登入。'),{code:'FORBIDDEN'});
  const date=new Date(Date.now()+28800000).toISOString().slice(0,10);
  const staff=normalizeReceptionStaffName(currentUser.name);
  if(row.訪客日期!==date||normalizeReceptionStaffName(row.接待人員)!==staff||!row.姓名?.trim())
   throw Object.assign(Error('請核對日期、姓名與接待人員。'),{code:'VALIDATION_ERROR'});
  const fields=Object.fromEntries('姓名 電話 來源管道 居住行政區 年齡區間 職業 購屋動機 購屋預算 再訪計畫 需求房型 賞屋戶別 樓層 客戶磨點 下次追蹤日'.split(' ').map(k=>[k,row[k]??'']));
  const failure={};
  const res=await apiPost('addCustomer',{...fields,案場:'華雄天地',訪客日期:date,接待人員:staff,訪客類別:'回籠',成交狀態:'未成交'},null,true,failure);
  if(!available())throw Error('請重新登入後核對日報。');
  dirty=true;
  if(!res)throw Object.assign(Error(failure.message||'尚未收到系統確認。'),{code:currentUser.lastErrorCode||'UNKNOWN'});
  return res;
 }
 async function send(action,data={}){
  if(!available())throw Error('登入身分已變更，請重新登入。');
  const failure={};
  const res=await apiPost(action,data,null,true,failure);
  if(!available())throw Error('登入身分已變更，請重新登入。');
  if(!res){
   const code=currentUser.lastErrorCode||'UNKNOWN';
   if((code==='FORBIDDEN'&&action==='fieldRead'&&frame&&!frame.hidden)||['SESSION_REVOKED','INVALID_SESSION','TOKEN_EXPIRED','UNAUTHORIZED','SESSION_EXPIRED'].includes(code)||isInvalidAuthSession(code)){reset();location.reload()}
   throw Object.assign(Error(failure.message||'尚未收到系統確認。'),{code});
  }
  if(res.version!=='C2.20261212.1')throw Error('資料版本尚未同步，請更新工作台。');
  if(action==='fieldWrite')dirty=true;
  return res;
 }
 // 保留 getAll 的正式團隊範圍。個人快照永遠不混入其他接待人員的紀錄。
 const isManager=()=>available()&&currentUser.role==='專案經理'&&currentUser.permissions?.manageUsers===true;
 function teamAllowed(){
  const p=currentUser.permissions;
  return isManager()&&p.viewAllCustomers===true&&p.modules?.teamOverview===true&&p.modules?.customerList===true;
 }
 function teamSource(){
  if(!teamAllowed())return null;
  const rows=appData.teamCustomers;
  return Array.isArray(rows)?rows:null;
 }
 async function updateTeam(){
  if(!teamAllowed())throw Error('目前沒有團隊客戶權限。');
  const a=attempt;
  const data=await apiPost('getAll',{compactCustomerLists:true},null,true);
  if(!data||a!==attempt||!teamAllowed())throw Error('全組名單更新失敗，已保留上次讀取的資料。');
  const s=data.session,p=s?.permissions;
  if(!s||s.lineId!==currentUser.lineId||s.role!==currentUser.role||s.name!==currentUser.name||
     !p?.fieldDesk||!p.manageUsers||!p.viewAllCustomers||!p.modules?.teamOverview||!p.modules?.customerList||!p.modules?.customerForm){
   reset();location.reload();throw Error('登入或權限有變更，請重新登入。');
  }
  if(!Array.isArray(data.teamCustomers)&&!(data.teamCustomers===null&&Array.isArray(data.customers)))throw Error('全組資料不完整，請稍後再試。');
  acceptAppData(data);initAppUI();dirty=false;
 }
 let panel=null,delay=0;
 function clearEntry(){
  clearTimeout(delay);panel?.remove();panel=null;
  document.documentElement.classList.remove('hx-entering');
 }
 function entryStatus(id,message=''){
  if(id!==attempt||!available())return;
  clearEntry();
  const shell=document.createElement('section');panel=shell;
  shell.id='hx-entry';shell.setAttribute('role','status');
  shell.innerHTML='<div><small>華雄天地　／　銷售工作台</small><h2></h2><p></p><div class="hx-options"></div></div>';
  shell.querySelector('h2').textContent=message?'現場接待暫時無法開啟':'正在讀取現場資料…';
  const hint=shell.querySelector('p');
  hint.textContent=message||'正在核對登入身分和接待紀錄。';
  const actions=shell.querySelector('.hx-options');
  const add=(title,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=title.includes('全部功能')?'開啟全部功能':title;if(title.includes('全部功能'))b.setAttribute('aria-label',title);b.onclick=fn;actions.appendChild(b)};
  if(message)add('重試新版',()=>{if(id===attempt){reset();ready()}});
  const useOld=()=>add('開啟原 CRM 全部功能',()=>{
   if(id!==attempt||!available())return;
   attempt++;failed=true;clearEntry();frame?.remove();frame=null;original();back.textContent='今日';
  });
  if(message)useOld();
  else delay=setTimeout(()=>{
   if(panel!==shell||id!==attempt)return;
   hint.textContent='讀取比平常久。可以繼續等候，或先開啟全部功能。';useOld();
  },15000);
  document.body.append(shell);document.documentElement.classList.add('hx-entering');
 }
 function entryFailure(id,err){
  if(id!==attempt||!available())return;
  // 保留未開放現場模組時的原入口。讀取中斷時不自動換頁。
  if(!isManager()&&err?.message==='功能尚未開放'){
   clearEntry();original();failed=true;back.textContent='重連今日';return;
  }
  const reason=navigator.onLine===false?'目前沒有網路，連線後再按重試。':
   err?.code==='FORBIDDEN'?'帳號目前無法使用現場功能。請先確認登入身分。':
   err?.code==='FIELD_NOT_READY'?'現場資料表尚未就緒。':
   err?.message?.includes('不同步')?'版本尚未同步，請關閉舊分頁再重開。':
   '未能載入完整資料。請檢查連線後重試，不必重新登記。';
  entryStatus(id,reason);
 }


 function show(){
  if(!frame||!available())return;
  document.documentElement.classList.add('hx-full');back.hidden=true;frame.hidden=false;frame.focus();
 }
 function original(){
  document.documentElement.classList.remove('hx-full');
  if(frame)frame.hidden=true;
  if(back)back.hidden=false;
 }
 function navigate(page){
  if(!available())return false;
  if(failed){if(page!=='today')return false;reset();ready();return true}
  if(!frame?.contentWindow?.hxNavigate)return false;
  show();frame.contentWindow.hxNavigate(page);frame.contentWindow.hxRefresh?.(true,true);return true;
 }
 async function legacy(view='dashboard',id=''){
  if(!available())throw Error('請重新登入。');
  // 登入已取得班表等資料。只有已儲存的接待異動會讓部分清單需要重讀。
  if(dirty&&['dashboard','reports','appointments','customer-form','customer-list','team-overview','tasks'].includes(view)){
   const v=await apiPost('getAll',{compactCustomerLists:true},null,true);
   if(!available())throw Error('請重新登入。');
   if(!v){
    if(isInvalidAuthSession(currentUser.lastErrorCode)||currentUser.lastErrorCode==='FORBIDDEN'){reset();location.reload();return}
    if(id)throw Error('未能核對最新紀錄，請更新後再編輯。');
    HXUI.stale();
   }else{
    if(!HXUI.matches(v)){reset();location.reload();return}
    acceptAppData(v);initAppUI();dirty=false;
    if(!available())throw Error('帳號已變更。');
   }
  }
  if(view==='reports'&&!(currentUser.role==='專案經理'&&currentUser.permissions?.viewReports))throw Error('無報表權限。');
  const modules={'team-overview':'teamOverview',reports:'reports','customer-list':'customerList','customer-form':'customerForm','price-menu':'priceMenu',appointments:'appointments',maintenance:'maintenance',schedule:'schedule',tasks:'tasks'};
  if(view==='users'&&!isManager())throw Error('只有專案經理可以管理帳號。');
  if(view==='team-overview'&&!teamAllowed())throw Error('此功能尚未開放。');
  if(view!=='dashboard'&&view!=='users'&&(!modules[view]||!currentUser.permissions.modules[modules[view]]))throw Error('此功能尚未開放。');
  if(id&&view==='customer-form'&&!appData.customers.some(c=>String(c.id)===id))throw Error('找不到這筆客戶，請核對後再試。');
  switchView(view);original();window.scrollTo(0,0);
  if(id&&view==='customer-form')editCustomer(id);
  if(id&&view==='tasks'&&appData.tasks.some(t=>String(t.id)===id))editTask(id);
 }
 // Only return the fields used by the cards, scoped to the current account.
 function purchaseRows(group=false){
  if(!available()||!currentUser.permissions?.modules?.tasks||(group&&!teamAllowed()))return [];
  const names=['id','負責人','客戶ID','客戶姓名','戶別樓層','狀態','目前流程','期限','指定時間','拆款計畫'];
  for(const stage of TASK_STAGES)for(const suffix of ['日期','時間','完成時間','繳款金額','實收確認'])names.push(stage+suffix);
  return (appData.tasks||[]).filter(t=>group||t.負責人===currentUser.name).map(t=>{
   const x=Object.fromEntries(names.map(k=>[k,t[k]??'']));
   for(const k of TASK_STAGES){
    x[k+'日期']=normalizeTaskDate(x[k+'日期']);
    x[k+'時間']=normalizeTaskTime(x[k+'時間']);
    x[k+'繳款金額']=normalizeTaskAmount(x[k+'繳款金額']);
   }
   x.簽約時間 ||= normalizeTaskTime(x.指定時間);
   x.簽約日期 ||= normalizeTaskDate(x.期限);
   return x;
  });
 }
 async function refreshPurchases(){
  const n=attempt;
  if(!available()||!currentUser.permissions?.modules?.tasks)throw Error('請重新登入。');
  const data=await apiPost('getAll',{compactCustomerLists:true},null,true);
  if(!data||!Array.isArray(data.tasks)||!available()||n!==attempt)throw Error('無法核對已購資料，請關閉後按更新。');
  if(!HXUI.matches(data)||!data.session.permissions?.fieldDesk||!data.session.permissions.modules?.tasks||
    JSON.stringify(currentUser.permissions)!==JSON.stringify(data.session.permissions)){
   reset();location.reload();throw Error('權限已變更，請重新登入。');
  }
  acceptAppData(data);initAppUI();dirty=false;
 }
 async function savePurchase(before,payload,key){
  const n=attempt,id=String(before.id);
  await refreshPurchases();
  const t=purchaseRows().find(x=>String(x.id)===id);
  const matches=(appData.tasks||[]).filter(x=>!['已取消','取消','退戶'].includes(x.狀態)&&HXDeals.keys(x.戶別樓層,false).includes(key));
  const customer=t&&(appData.customers||[]).find(p=>String(p.id)===String(t.客戶ID)&&p.接待人員===currentUser.name&&p.成交狀態==='正式成交'&&!['已取消','取消','退戶'].includes(p.簽約狀態)&&HXDeals.keys(p.成交戶別,false).includes(key));
  if(!customer||!id||matches.length!==1||String(matches[0].id)!==id||!canEditOwnedRecord(matches[0],t.負責人)||JSON.stringify(t)!==JSON.stringify(before))
   throw Error('進度或歸屬已變更，請關閉後按更新再核對。');
  const plan=!!payload.拆款計畫,stage=payload.stage;
  const body=plan?{戶別樓層:t.戶別樓層,客戶姓名:t.客戶姓名,期限:t.簽約日期||payload.date,指定時間:t.簽約時間||payload.time,拆款計畫:payload.拆款計畫}:payload;
  if(plan&&(!body.期限||!body.指定時間))throw Error('請補齊簽約日期與時間。');
  const failure={};
  const result=await apiPost(plan?'updateTask':'advanceTaskStage',body,id,true,failure);
  const uncertain=()=>Object.assign(Error('未能確認儲存結果，請勿重送。關閉後按更新，核對該戶進度。'),{uncertain:true});
  if(!available()||n!==attempt)throw uncertain();
  if(!result&&['VALIDATION_ERROR','FORBIDDEN','INVALID_STAGE_ORDER','NOT_FOUND'].includes(currentUser.lastErrorCode))throw Error(failure.message||'未儲存，請核對資料。');
  if(!result||String(result.id)!==id)throw uncertain();
  if(plan){
   if(result.拆款計畫!==body.拆款計畫)throw uncertain();
  }else if(result[stage+'日期']!==body.date||(stage!=='下訂'&&result[stage+'時間']!==body.time)||
    (body.amount!=null&&normalizeTaskAmount(result[stage+'繳款金額'])!==String(body.amount))||
    (body.complete&&!result[stage+'完成時間']))throw uncertain();
  upsertLocalRecord('tasks',result,id);renderChangedModule('tasks');
  return result;
 }
 const purchases={list:purchaseRows,refresh:refreshPurchases,save:savePurchase};

 function ready(){
  if(!signed()){if(started)reset();return}
  if(started&&available())return;
  reset();owner=identity();started=true;
  const style=document.createElement('style');
  style.textContent='.hx-entering body>:not(#hx-entry):not(#hx-frame):not(script){visibility:hidden!important}#hx-entry{position:fixed;inset:0;z-index:2147483490;display:grid;place-items:center;background:linear-gradient(140deg,#f7fcff,#c7e6ff 60%,#def6f6);color:#133d61;padding:22px;overflow:auto}#hx-entry>div{width:min(430px,100%);padding:28px 24px;border-radius:22px;border:1px solid white;background:#ffffffdb;box-shadow:0 15px 48px #11639820}#hx-entry h2{font-size:22px;font-weight:700;margin:12px 0}#hx-entry p{line-height:1.7}#hx-entry button{margin:16px 10px 0 0;background:#085e9a;color:white;border-radius:12px;padding:12px 16px;font-weight:bold}#hx-entry button+button{color:#07578e;background:#e2f2fb}.hx-full,.hx-full body{overflow:hidden!important}.hx-full body>:not(#hx-frame):not(script):not(style){display:none!important}#hx-frame{position:fixed;inset:0;width:100%;height:100dvh;border:none;z-index:2147483400;background:#e2f4ff}#hx-return{position:fixed;z-index:45;left:12px;bottom:calc(72px + env(safe-area-inset-bottom));border-radius:14px;padding:11px 16px;background:#075b94;color:white;font-weight:bold;box-shadow:0 6px 17px #113b6744}#hx-return[hidden],#hx-frame[hidden]{display:none!important}';
  style.id='hx-portal-style';if(!document.getElementById(style.id))document.head.append(style);
  back=document.createElement('button');back.id='hx-return';back.textContent='今日';back.hidden=true;back.type='button';
  document.getElementById('hx-nav').prepend(back);
  back.onclick=()=>navigate('today');
  const id=++attempt;
  entryStatus(id);
  frame=document.createElement('iframe');frame.title='華雄天地現場工作台';frame.id='hx-frame';frame.hidden=true;
  // 已通過登入及權限檢查。讓接待資料和工作台檔案同時載入，僅交給原登入身分。
  const initialRead=send('fieldRead').then(value=>({value}),error=>({error}));
  frame.onload=async()=>{
   if(id!==attempt||!available())return;
   try{
    if(!frame.contentWindow.hxOpen)return entryFailure(id);
    const {value:first,error}=await initialRead;
    if(error)throw error;
    if(id!==attempt||!available())return;
    frame.contentWindow.hxOpen(first,{send,addReturn,purchases,legacy,manager:isManager(),canTeam:teamAllowed,team:teamSource,updateTeam,logout:()=>logoutCRM(),active:()=>!!frame&&!frame.hidden&&available()});
    clearEntry();show();
   }catch(err){entryFailure(id,err)}
  };
  frame.onerror=()=>entryFailure(id);frame.src='assets/field.html?v=20261220-7';document.body.append(frame);
 }
 let reportSequence=0,reportKey='';
 function maySeeTotals(){
  const p=currentUser.permissions?.modules;
  return currentUser.role==='專案經理'&&currentUser.permissions?.viewReports&&p?.reports&&p?.customerList&&p?.appointments;
 }
 async function report(input,force=false){
  const root=document.getElementById('view-reports');
  if(!root||root.classList.contains('hidden'))return;
  let box=document.getElementById('hx-summary');
  if(!maySeeTotals()){box?.remove();return}
  const day=input.value,key=identity()+'|'+day;
  if(key===reportKey&&!force)return;
  const seq=++reportSequence;
  reportKey=key;
  if(!box){
   box=document.createElement('section');box.id='hx-summary';
   box.style.cssText='padding:18px;border-radius:20px;border:1px solid #bcddeb;background:linear-gradient(120deg,#fff,#e1f6ff);color:#153f5e;margin:14px 0';
   box.setAttribute('aria-live','polite');
   root.firstElementChild.after(box);
  }
  const label=document.createElement('strong'),line=document.createElement('div'),note=document.createElement('p'),reload=document.createElement('button');
  label.textContent=day+'　現場單日核對';
  line.textContent='讀取中…';line.style.cssText='display:flex;flex-wrap:wrap;gap:14px;margin:11px 0;font-weight:650';
  note.style.cssText='font-size:14px;line-height:1.65;color:#395b71';
  reload.textContent='更新';reload.type='button';reload.disabled=true;
  reload.style.cssText='margin-left:12px;color:#075e93;font-weight:bold;padding:6px 12px;border:1px solid #b4d5e6;border-radius:12px;background:#fff';
  reload.onclick=()=>report(input,true);
  box.replaceChildren(label,reload,line,note);
  const res=await apiPost('fieldSummary',{date:day},null,true);
  if(seq!==reportSequence||key!==identity()+'|'+input.value||!maySeeTotals())return;
  reportKey='';reload.disabled=false;
  if(!res||res.version!=='C2.20261212.1'||res.date!==day||!res.values){
   line.textContent='無法取得現場核對數，請查看下方報表或稍後更新。';return
  }
  const v=res.values;
  line.replaceChildren();
  for(const [title,n] of [['來電',v.calls],['當日預約',v.scheduled],['其中已到場',v.arrived],['初訪',v.first],['回籠',v.returning],['其他來訪',v.other]]){
   const item=document.createElement('span');item.textContent=title+' '+n;line.append(item)
  }
  if(res.staff?.length){
   const panel=document.createElement('details'),title=document.createElement('summary'),table=document.createElement('table');
   title.textContent='各業務來人組數（'+res.staff.length+' 位）';title.style.cssText='cursor:pointer;padding:9px 0;font-weight:bold';
   table.style.cssText='width:100%;font-size:14px;table-layout:fixed;text-align:left;margin:4px 0 12px';
   for(const row of [['接待人員','初訪','回籠','其他'],...res.staff.map(v=>[v.staff,v.first,v.returning,v.other])]){
    const tr=table.insertRow();
    row.forEach(x=>{const td=tr.insertCell();td.textContent=x;td.style.cssText='border-bottom:1px solid #bdd7e5;padding:7px;overflow-wrap:anywhere'});
   }
   panel.append(title,table);box.insertBefore(panel,note);
  }
  note.textContent='來訪 11 欄待補 '+v.missingVisits+' 筆，來電待補 '+v.missingCalls+' 筆。來電只計現場快記。預約按預定日期統計，排除取消。到場以預約狀態為準，請勿再加進來訪。此區不寫入正式日報。更新於 '+res.updated;
 }
 return {ready,reset,report,navigate};
})();
