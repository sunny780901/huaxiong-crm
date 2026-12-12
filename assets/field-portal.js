/* 只在原 CRM 登入完成後進入現場工作台，沿用 apiPost。 */
window.hxPortal=(()=>{
 'use strict';
 let frame,back,owner,started=false,dirty=false,failed=false,attempt=0;
 const signed=()=>currentUser.permissions?.fieldDesk===true&&['銷售主任','專案經理'].includes(currentUser.role)&&currentUser.lineId&&currentUser.permissions?.modules?.customerList&&currentUser.permissions?.modules?.customerForm;
 const identity=()=>[currentUser.lineId,currentUser.role,currentUser.name].join('|');
 function reset(){
  attempt++;
  frame?.remove();back?.remove();frame=null;back=null;owner=null;started=false;dirty=false;failed=false;
  document.documentElement.classList.remove('hx-full');
 }
 function available(){return signed()&&owner===identity()}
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
  if(res.version!=='C2.20261212.1')throw Error('現場版前後端不同步，請使用原 CRM。');
  if(action==='fieldWrite')dirty=true;
  return res;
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
 async function legacy(view='dashboard',id=''){
  if(!available())throw Error('請重新登入。');
  if(dirty||view!=='dashboard'){
   const v=await apiPost('getAll',{compactCustomerLists:true},null,true);
   if(!v||!available())throw Error('原 CRM 讀取失敗，請稍後重試。');
   acceptAppData(v);initAppUI();dirty=false;
   if(!available())throw Error('帳號已變更。');
  }
  if(view==='reports'&&!(currentUser.role==='專案經理'&&currentUser.permissions?.viewReports))throw Error('無報表權限。');
  const modules={reports:'reports','customer-list':'customerList','customer-form':'customerForm','price-menu':'priceMenu',appointments:'appointments',maintenance:'maintenance',schedule:'schedule',tasks:'tasks'};
  if(view!=='dashboard'&&(!modules[view]||!currentUser.permissions.modules[modules[view]]))throw Error('此功能尚未開放。');
  if(id&&view==='customer-form'&&!appData.customers.some(c=>String(c.id)===id))throw Error('找不到這筆客戶，請核對後再試。');
  original();switchView(view);
  if(id&&view==='customer-form')editCustomer(id);
  if(id&&view==='tasks'&&appData.tasks.some(t=>String(t.id)===id))editTask(id);
 }
 function ready(){
  if(!signed()){if(started)reset();return}
  if(started&&available())return;
  reset();owner=identity();started=true;
  const style=document.createElement('style');
  style.textContent='.hx-full,.hx-full body{overflow:hidden!important}.hx-full body>:not(#hx-frame):not(script):not(style){display:none!important}#hx-frame{position:fixed;inset:0;width:100%;height:100dvh;border:none;z-index:2147483400;background:#e2f4ff}#hx-return{position:fixed;z-index:45;left:12px;bottom:calc(72px + env(safe-area-inset-bottom));border-radius:14px;padding:11px 16px;background:#075b94;color:white;font-weight:bold;box-shadow:0 6px 17px #113b6744}#hx-return[hidden],#hx-frame[hidden]{display:none!important}';
  document.head.append(style);
  back=document.createElement('button');back.id='hx-return';back.textContent='回現場首頁';back.hidden=true;back.type='button';
  document.body.append(back);
  back.onclick=()=>{if(failed){reset();ready();return}if(available()){show();frame.contentWindow.hxRefresh?.(true)}else reset()};
  const id=++attempt;
  frame=document.createElement('iframe');frame.title='華雄天地現場工作台';frame.id='hx-frame';frame.hidden=true;
  function fallback(){
   if(id!==attempt)return;
   original();failed=true;back.textContent='現場版未連線 · 重新讀取';
  }
  frame.onload=async()=>{
   if(id!==attempt||!available())return;
   try{
    if(!frame.contentWindow.hxOpen)return fallback();
    const first=await send('fieldRead');
    if(id!==attempt||!available())return;
    frame.contentWindow.hxOpen(first,{send,legacy,manager:currentUser.role==='專案經理'&&currentUser.permissions?.manageUsers===true,logout:()=>logoutCRM(),active:()=>!!frame&&!frame.hidden&&available()});
    if(document.getElementById('view-dashboard')?.classList.contains('hidden'))original();else show();
   }catch{fallback()}
  };
  frame.onerror=fallback;frame.src='assets/field.html?v=20261212-2';document.body.append(frame);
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
   line.textContent='無法取得現場核對數，請使用原報表或稍後更新。';return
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
 return {ready,reset,report};
})();
