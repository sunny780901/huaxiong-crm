/* 華雄天地｜共用導覽、資料狀態、班表。帳號與所有寫入動作沿用 CRM。 */
window.HXUI=(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 // 僅限首次讀取，使用者決定是否重新連線。離開讀取頁後不干預輸入或送出。
 window.addEventListener('DOMContentLoaded',()=>{
  const startup=$('hx-startup');
  if(!startup)return;
  const visible=()=>startup.isConnected&&!$('hx-gate').hidden&&!$('loading-screen').classList.contains('hidden');
  const retry=$('hx-reconnect');
  retry.addEventListener('click',()=>{if(visible()){retry.disabled=true;window.location.reload()}});
  setTimeout(()=>{if(visible())$('hx-slow').hidden=false},15000);
 },{once:true});
 const paths={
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
 shield:'M12 2 4 5v6c0 6 8 11 8 11s8-5 8-11V5zM8.5 12l2.4 2.4 4.6-5',};
 const svg=key=>'<svg class="hx-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
 const nav=[['today','今日','home'],['clients','客戶','users'],['match','房車','room'],['check','日報','clipboard'],['more','更多','check']];
 const iconMap={teamOverview:'users',customerForm:'pen',customerList:'users',appointments:'cal',tasks:'clipboard',reports:'doc',maintenance:'check',schedule:'time',priceMenu:'room'};
 const labels={
 'customer-form':['來客資料','填寫資料','customer-form-element','成交資訊','hx-deal'],
 appointments:['預約賞屋','新增預約','appointment-form','預約清單','hx-bookings'],
 tasks:['已購・拆款與交屋','新增進度','task-form','查進度','tasks-list-container'],
 maintenance:['售後維修','新增通報','maintenance-form','維修清單','maintenance-list-container'],
 users:['帳號與權限','管理帳號','user-management-form','同仁名單','user-management-list'],
 reports:['銷售報表','銷售概況','report-period-label','人員業績','hx-sales'],
 schedule:['排班與休假','看班表','hx-month','登記休假','hx-leave']
 };
 let initialized=false,stamp='',busy=false,selectedDate='',version=0;
 const time=()=>new Date().toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false});
 const updateText=(s,alert=false)=>{const box=$('hx-stamp');box.textContent=s;box.classList.toggle('hx-warn',alert)};
 function synced(){version++;stamp=time();updateText('資料更新於 '+stamp)}
 function stale(){updateText('未能更新，顯示 '+stamp+' 的資料',true)}
 function matches(data){
  const u=data?.session;
  return !!u&&u.lineId===currentUser.lineId&&u.role===currentUser.role&&normalizeReceptionStaffName(u.name)===normalizeReceptionStaffName(currentUser.name);
 }
 async function sync(){
  if(busy)return;
  const button=$('hx-sync-btn'),was=version;
  busy=true;button.disabled=true;updateText('更新中…');
  try{
   const data=await apiPost('getAll',{compactCustomerLists:true},null,true);
   if(was!==version){stale();return}
   if(!data){
    if(isInvalidAuthSession(currentUser.lastErrorCode)||currentUser.lastErrorCode==='FORBIDDEN'){location.reload();return}
    stale();return;
   }
   if(!matches(data)){location.reload();return}
   const key=document.querySelector('.view-section:not(.hidden)')?.id.slice(5);
   const before=JSON.stringify(currentUser.permissions);
   if(before!==JSON.stringify(data.session.permissions)){location.reload();return}
   acceptAppData(data);initAppUI();
   if(key==='reports')requestAnimationFrame(renderSalesReports);
  }catch{stale()}finally{busy=false;button.disabled=false}
 }
 function jump(id){
  const dest=$(id);
  if(dest)dest.scrollIntoView({block:'start',behavior:'instant'});
 }
 function initViews(){
  for(const button of document.querySelectorAll('#view-dashboard .module-grid button')){
   const host=button.querySelector('div');
   if(host)host.innerHTML=svg(iconMap[button.dataset.moduleKey]||'shield');
  }
  for(const sec of document.querySelectorAll('.view-section:not(#view-dashboard)')){
   const head=sec.firstElementChild,key=sec.id.slice(5),details=labels[key];
   head.classList.add('hx-title');
   const back=head.querySelector('button');
   if(back)back.innerHTML=svg('arrow')+'全部功能';
   if(!details)continue;
   const [heading,a,i,b,j]=details,h=head.querySelector('h2');
   if(h)h.textContent=heading;
   const jumps=document.createElement('div');jumps.className='hx-jumps';
   for(const [title,id] of [[a,i],[b,j]]){
    const btn=document.createElement('button');btn.type='button';btn.textContent=title;
    btn.addEventListener('click',()=>jump(id));jumps.append(btn);
   }
   head.append(jumps);
  }
  $('hx-top').querySelector('#hx-logo').addEventListener('click',()=>open('today'));
  $('hx-sync-btn').addEventListener('click',sync);
  $('hx-today').addEventListener('click',()=>selectDay(formatDateKey(new Date())));
  $('hx-leave-form').elements['日期'].addEventListener('change',ev=>selectDay(ev.target.value));
  $('schedule-calendar').addEventListener('click',ev=>{
   const b=ev.target.closest('[data-hx-day]');if(!b)return;
   selectDay(b.dataset.hxDay);$('schedule-calendar').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  });
  $('hx-agenda-toggle').addEventListener('click',()=>{
   const list=$('hx-bookings').classList.toggle('hx-list-mode');
   $('hx-agenda-toggle').textContent=list?'切換月曆':'切換清單';
  });
  if(matchMedia('(max-width:760px)').matches)$('hx-agenda-toggle').click();
 }
 function open(key){
  if(window.hxPortal?.navigate(key))return;
  const dest={today:'dashboard',clients:'customer-list',match:'price-menu',check:'reports',more:'dashboard'}[key];
  if(dest)switchView(dest);
 }
 function mount(){
  $('hx-gate').hidden=true;$('hx-bar').hidden=false;$('hx-foot').hidden=false;
  if(!initialized){
   initViews();initialized=true;
   for(const [key,title,ico] of nav){
    const el=document.createElement('button');el.dataset.hxRoute=key;el.type='button';el.innerHTML=svg(ico)+title;
    el.addEventListener('click',()=>open(key));$('hx-nav').append(el);
   }
  }
  const p=currentUser.permissions,m=p.modules||{};
  const full=p.fieldDesk===true&&m.customerList&&m.customerForm&&['專案經理','銷售主任'].includes(currentUser.role);
  for(const btn of document.querySelectorAll('[data-hx-route]')){
   const key=btn.dataset.hxRoute;
   btn.hidden=({today:false,more:!full,match:!m.priceMenu,check:!full&&(!m.reports||!p.viewReports),clients:!m.customerList})[key];
  }
  active(document.querySelector('.view-section:not(.hidden)')?.id.slice(5)||'dashboard');
 }
 function active(id){
  const saved=$('crm-save-toast');if(saved)saved.style.opacity='0';
  const current=({'customer-list':'clients','team-overview':'clients','customer-form':'clients',reports:'check','price-menu':'match'})[id]||'more';
  for(const btn of document.querySelectorAll('[data-hx-route]')){
   if(btn.dataset.hxRoute===current)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');
  }
  if(id==='schedule')renderScheduleCalendar();
  if(id==='appointments')renderAppointmentsList();
 }
 function selected(key){selectedDate=key;$('schedule-staff-select').dataset.hxPick=''}
 function selectDay(key){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(key))return;
  const day=new Date(key+'T00:00:00');
  if(isNaN(day))return;
  selectedDate=key;scheduleCalendarMonth=new Date(day.getFullYear(),day.getMonth(),1);
  renderScheduleCalendar();
 }
 function calendar(container,label,cursor){
  const y=cursor.getFullYear(),m=cursor.getMonth(),today=formatDateKey(new Date());
  const when=d=>formatDateKey(new Date(y,m,d)),start=when(1),prefix=start.slice(0,7);
  if(!selectedDate.startsWith(prefix))selectedDate=today.startsWith(prefix)?today:start;
  const rows=(appData.schedules||[]).filter(r=>LEAVE_TYPES.includes(String(r.狀態||''))&&String(r.日期).startsWith(prefix));
  const colors=buildScheduleStaffColors(),color=name=>colors[normalizeReceptionStaffName(name)]||{text:'#36577b',background:'#deedff'};
  const e=escapeHtml;
  label.textContent=y+' 年 '+(m+1)+' 月';
  const days=Array.from('日一二三四五六',s=>'<span>'+s+'</span>');
  days.push('<span aria-hidden="true"></span>'.repeat(new Date(y,m,1).getDay()));
  for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
   const key=when(i),list=rows.filter(r=>r.日期===key);
   const desc=key+' '+(list.map(r=>(r.人員||'待確認')+r.狀態).join('、')||'無排休');
   days.push('<button type="button" data-hx-day="'+key+'" aria-pressed="'+(key===selectedDate)+'" aria-label="'+e(desc)+'" title="'+e(desc)+'"'+(key===today?' aria-current="date"':'')+'><b>'+i+'</b><span class="hx-dots">'+list.map(r=>'<i style="background:'+color(r.人員).text+'"></i>').join('')+'</span></button>');
  }
  container.innerHTML=days.join('');
  const key=selectedDate,list=rows.filter(r=>r.日期===key);
  $('hx-leave-form').elements['日期'].value=key;
  const staff=$('schedule-staff-select'),mine=normalizeReceptionStaffName(currentUser.name);
  if(!staff.dataset.hxPick&&Array.from(staff.options).some(o=>o.value===mine)){staff.value=mine;staff.dataset.hxPick='1'}
  $('schedule-staff-legend').innerHTML=getActiveStaffNames().filter(Boolean).map(name=>'<span><i style="background:'+color(name).text+'"></i>'+e(name)+'</span>').join('');
  $('hx-roster').innerHTML='<div class="hx-roster-title"><b>'+(m+1)+' 月 '+Number(key.slice(-2))+' 日</b><span>'+(list.length?'已排休 '+list.length+' 人':'尚無人排休')+'</span></div>'+list.map(r=>'<div class="hx-row"><i style="background:'+color(r.人員).text+'"></i><strong>'+e(r.人員||'人員待確認')+'</strong><span>'+e(r.狀態)+'</span>'+(canEditOwnedRecord(r)?'<button type="button" aria-label="取消'+e(r.人員)+'休假" '+crmActionAttributes('deleteScheduleEntry',r.id)+'>取消休假</button>':'')+'</div>').join('');
 }
 return {mount,active,synced,stale,matches,selected,calendar,changed:()=>version++};
})();
