function projectionInventory(inventory, layout) {
  const status = item => ({
    eligible: item.status==='available',
    state: String(item.statusLabel || '待核對'),
    color: /^#[0-9a-f]{6}$/i.test(item.statusColor) ? item.statusColor :
      (item.crmSold && item.status==='sold' ? '#FF5050' : null)
  });
  const units = inventory.units.map(item=>{
    const match = /^([AB])([123567])-(\d{1,2})F$/.exec(item.id);
    if (!match || item.house!==match[1]+match[2] || item.floor!==match[3]+'F' ||
        item.building!==match[1]) throw Error('房屋編號與圖面不符');
    return {key:item.id, house:item.house, floor:Number(match[3]), wing:item.building,
      area:Number(item.area)||0,...status(item)};
  });
  const unitKeys = new Set(units.map(r=>r.key));
  const spaces = inventory.parking.map(item=>{
    const label = String(item.id).match(/^\d+[A-Z]?/)?.[0];
    const floor = /^B([123])F$/.exec(item.level)?.[1];
    const key = 'B'+floor+'-'+label;
    const rect = layout.bays[key];
    if (!label || !floor || !Array.isArray(rect) || rect.length!==5 || !rect.every(Number.isFinite)) {
      throw Error('車位編號與圖面不符');
    }
    return {key,label,floor:Number(floor),kind:String(item.type||'未列規格'),
      link:unitKeys.has(item.assignedUnit)?item.assignedUnit:'',rect,...status(item)};
  });
  if (!spaces.length || !units.length || new Set(spaces.map(r=>r.key)).size!==spaces.length ||
      unitKeys.size!==units.length) throw Error('請檢查庫存編號');
  return {units,spaces};
}

function openProjection(dialog,inventory,layout,mode,opening) {
  const data = projectionInventory(inventory,layout);
  const assets = layout.plans;
  const host = document.createElement('div');
  const root = host.attachShadow({mode:'open'});
  dialog.append(host);
  const html = value => String(value??'').replace(/[&<>"']/g,ch=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[ch]));
  const number = new Intl.NumberFormat('zh-TW',{maximumFractionDigits:2});
  const detail = r => {
    const size = r.house ? formatArea(r) : html(r.kind);
    return size;
  };
  const lifetime = new AbortController();
  let disposed=false;
  root.innerHTML = `<style>
:host{
  --text:#12395a; --light:#436785; --blue:#026ab3; --line:#246c9c30;
  --glow:#08bafa; --sky:#daf3ff; --paper:#f8fdff; --tap:42px;
  font-family:"Segoe UI Variable Text","Segoe UI","Microsoft JhengHei UI","Microsoft JhengHei","PingFang TC",sans-serif;
  font-variant-numeric:tabular-nums;
  color:var(--text);
  background:#e4f4fc;
}
*{box-sizing:border-box}
[hidden]{display:none!important}
h1,h2,p{margin:0}
:host{
  min-width:310px;
  min-height:100vh;min-height:100svh;
  background:
    radial-gradient(ellipse 60% 64% at 26% 30%,#f9fdff 2%,#f6fcff8c 45%,transparent 82%),
    radial-gradient(ellipse 50% 68% at 81% 26%,#ebfcff8a,transparent 78%),
    linear-gradient(148deg,#e6f5ff 8%,#c7e9ff 50%,#9ccbee 100%);
}
button,input,select{font:inherit;color:inherit}
button,input{border:0;background:none;padding:0}
button,select{cursor:pointer}
button{touch-action:manipulation}
button:disabled{cursor:default;opacity:.36}
button:focus-visible,input:focus-visible,select:focus-visible,canvas:focus-visible{
  outline:3px solid #087bbb;outline-offset:2px
}
button{transition:background .17s,color .17s,box-shadow .17s}
.ico{
  font-family:"Segoe UI Symbol",system-ui,sans-serif;font-size:17px;font-style:normal;
  display:inline-grid;place-items:center;vertical-align:middle;font-weight:400;line-height:1;
}
.sr{position:absolute;height:1px;width:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.shell{width:100%;max-width:1930px;margin:auto}
header{
  display:grid;grid-template-columns:1fr max-content 1fr;
  align-items:center;gap:22px;
  padding:0 clamp(20px,3.55vw,74px);
  height:82px;position:relative;z-index:10;
  border-bottom:1px solid #5f9dc638;box-shadow:0 1px #fff9;
  background:linear-gradient(115deg,#fff9,#effaff78);
  -webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);
}
.identity{display:flex;align-items:center;gap:16px}
.identity h1{font:700 clamp(22px,2vw,30px)/1 "PMingLiU","MingLiU",serif;color:#123451;letter-spacing:.1em;white-space:nowrap}
.identity small{font-size:14px;font-weight:600;color:#456c89;letter-spacing:.12em;white-space:nowrap;padding-left:17px;border-left:1px solid #3171a74d}
.modes{
  display:inline-flex;align-items:stretch;padding:4px;
  border:1px solid #fff;box-shadow:0 3px 15px #397c9e13,inset 0 2px 9px #0e82c322;
  background:#b8dcf773;border-radius:30px;
}
.modes button{
  display:flex;align-items:center;justify-content:center;gap:9px;
  min-width:126px;min-height:40px;border-radius:25px;font-size:15px;font-weight:600;
  color:#395d78;padding:0 21px;
}
.modes button:hover{background:#ffffff80}
.modes button[aria-pressed="true"]{
  background:linear-gradient(124deg,#0879be,#085590);color:white;
  box-shadow:inset 0 1px 1px #c2ecff9e,0 3px 9px #005d9f47;
}
.search{position:relative;justify-self:end;width:min(100%,269px)}
.search form{position:relative;display:flex;align-items:center}
.search input{
  border-radius:30px;border:1px solid #78adcd77;
  background:rgba(250,254,255,.72);width:100%;height:43px;
  font-size:14px;padding:0 42px 0 17px;box-shadow:inset 0 1px 2px #277fbd0e;
}
.search input::placeholder{color:#50718b;opacity:1}
.search form button{position:absolute;right:0;top:0;display:grid;place-items:center;height:43px;width:43px;color:#204e73;border-radius:50%}
.search form button:hover{color:#047dce}
.results{
  background:#f6fcfff7;border:1px solid #fff;border-radius:18px;padding:6px;
  position:absolute;right:0;top:calc(100% + 10px);width:max(270px,100%);
  box-shadow:0 15px 42px #16477335,0 0 0 1px var(--line);
  max-height:min(60vh,375px);overflow:auto;font-size:14px;z-index:12;
}
.results button,.results p{display:flex;align-items:center;width:100%;text-align:left;justify-content:space-between;padding:12px}
.results button:hover,.results button:focus-visible{border-radius:12px;background:#d5efff}
.results small{color:#42667e;font-size:13px}

main{
  --rail-width:72px;
  display:grid;position:relative;isolation:isolate;
  grid-template-columns:minmax(0,1fr) clamp(405px,34.5vw,560px);
  min-height:692px;height:calc(100vh - 82px);height:calc(100svh - 82px);
  padding:0 clamp(46px,5.2vw,106px) 0 clamp(18px,2vw,48px);
  gap:clamp(4px,1.3vw,26px);
}
:host{overflow-x:clip}
main::before,main::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
main::before{
  background-image:radial-gradient(#4f98c74d .72px,transparent .9px);
  background-size:19px 19px;
  mask-image:linear-gradient(125deg,black,transparent 37%,#0006);
}
main::after{
  background:radial-gradient(ellipse at 31% 74%,#f7fdffbf 0%,transparent 42%),
    linear-gradient(10deg,#b6def0ab,transparent 43%);
}
.model{position:relative;min-width:0;min-height:0}
#stage{position:absolute;display:block;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;user-select:none}
#stage.drag{cursor:grabbing}
#stage.hit{cursor:pointer}
.rail{
  position:absolute;top:50%;left:0;transform:translateY(-52%);
  display:flex;flex-direction:column;align-items:center;gap:2px;
  padding:8px 4px;border:1px solid #fff9;border-radius:26px;
  background:linear-gradient(160deg,#f9fdff91,#f2fbff56);
  box-shadow:0 10px 42px #5287a81f,inset 0 0 18px #fff5;
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
}
.rail button{
  width:49px;min-height:36px;display:grid;place-items:center;font-size:14px;font-weight:600;
  color:#385f7c;border-radius:19px;position:relative;font-variant-numeric:tabular-nums;
}
.rail button[aria-pressed=true]{
  background:linear-gradient(120deg,#037ac3,#105988);color:#fff;box-shadow:0 2px 7px #367ca349;
}
.rail button:hover:not(:disabled):not([aria-pressed=true]){color:#0866a1;background:#fffc}
.rail .ico{font-size:14px}
.rail .keys{max-height:calc(100svh - 335px);min-height:265px;overflow:auto;scrollbar-width:none;display:grid;gap:2px}
.rail .keys.garage{min-height:0}
.rail .keys::-webkit-scrollbar{display:none}
.rail .keys.garage button{height:48px}
.dock{
  position:absolute;bottom:clamp(31px,5.2vh,67px);
  left:calc(50% + var(--rail-width)/2);transform:translateX(-50%);
  display:flex;align-items:center;justify-content:center;
  gap:2px;padding:5px;
  background:linear-gradient(110deg,#ffffffd4,#eff9ffb3);border:1px solid #fffe;
  box-shadow:0 6px 22px #29648d21,0 0 0 1px #5b9fc82e,inset 0 1px 2px #fff;
  -webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-radius:29px;
}
.dock button{
  display:flex;align-items:center;justify-content:center;gap:5px;
  height:var(--tap);min-width:var(--tap);border-radius:24px;color:#164e75;
}
.dock .home{font-weight:600;white-space:nowrap;padding:0 13px;font-size:14px}
.dock button:hover:not(:disabled){background:#bfdef7a3;color:#0767a5}
.divider{height:20px;width:1px;background:#6399bc59;flex-shrink:0;margin:0 4px}
#dragHint{
  position:absolute;bottom:clamp(7px,1.92vh,21px);left:calc(50% + var(--rail-width)/2);
  transform:translateX(-50%);white-space:nowrap;color:#365f79;font-size:13px;
  letter-spacing:.03em;pointer-events:none;
}
#pointHint{
  position:absolute;pointer-events:none;font-size:13px;padding:7px 12px;
  background:#103f64ed;color:#fff;box-shadow:0 6px 20px #163d5c33;
  border:1px solid #ffffffa6;border-radius:12px;white-space:nowrap;z-index:5;
}
.deck-region{display:flex;align-items:center;min-width:0;position:relative;perspective:1700px}
.deck{
  width:100%;position:relative;isolation:isolate;
  --step:clamp(30px,4.05svh,40px);margin:calc(var(--step)*2 + 10px) 0 38px;perspective:1500px;
  --glass-r:clamp(22px,1.9vw,32px);
}
.ghost,.glass{
  background:linear-gradient(133deg,#fbfeffcd 3%,#f7fcff87 43%,#f3fcffa3 100%);
  border:1.5px solid #ffffffed;
  border-radius:var(--glass-r);
  box-shadow:inset 0 0 0 1px #afdaf59c,inset 0 0 26px #fcffff80,0 15px 38px #3d78a323;
}
.ghost{
  position:absolute;inset:0;text-align:left;
  background:linear-gradient(145deg,#ecfcffda,#83caf569 40%,#d2efff8c);
  box-shadow:inset 0 0 0 1px #72b2de7a,inset 1px 0 6px #fff,6px 9px 24px #427ca01c;
  transform-origin:90% 50%;color:#215776;
  transition:transform .32s ease;
}
.ghost::before{
  content:"";position:absolute;left:7%;right:39%;top:calc(var(--step) * .5);
  height:2px;background:linear-gradient(90deg,#37b9eb99 6%,transparent 6.5% 8%,#50c1f070 8% 11%,transparent 11% 13%,#ffffffaa 13%,#ffffff18);
}
.ghost span{position:absolute;right:23px;top:0;height:var(--step);font-size:14px;font-weight:650;letter-spacing:.035em;display:flex;gap:9px;align-items:center}
.ghost .ico{font-size:11px}
.ghost.rear{
  transform:translate3d(9%,calc(-2 * var(--step) - 11px),-35px) rotateY(-2.6deg) rotateZ(1.15deg);
  background:linear-gradient(135deg,#d8f6ffca,#79c2ef88 35%,#d9eff778);
}
.ghost.middle{transform:translate3d(4.5%,calc(-1 * var(--step) - 5px),-16px) rotateY(-1.4deg) rotateZ(.55deg)}
.ghost:hover{background:#e3f7ffe3;color:var(--blue)}
.glass{
  --pad:clamp(17px,1.66vw,30px);
  position:relative;padding:var(--pad);transform-origin:70% 50%;
  background:linear-gradient(142deg,#f8fdffed,#effaffd6 43%,#e6f6ffd1 74%,#ecfaffde);
  -webkit-backdrop-filter:blur(19px) saturate(125%);backdrop-filter:blur(19px) saturate(125%);
  box-shadow:inset 0 0 0 1px #c0e2f3, inset 0 0 23px #fff9,0 25px 65px #3275a53b,0 4px 12px #4280ab12;
  touch-action:pan-y;user-select:none;
}
.glass::before{position:absolute;content:"";height:2px;left:11%;right:10%;top:-1px;
  background:linear-gradient(90deg,transparent,#fff,#6ae4ff,#fff,transparent);pointer-events:none}
.card-hd,.card-meta,.selection,.between{display:flex;justify-content:space-between;align-items:center;gap:10px}
.card-hd{cursor:grab}
.card-hd:active{cursor:grabbing}
.floor{display:flex;align-items:center;gap:14px;min-width:0}
h2{font-size:clamp(34px,3.25vw,54px);font-weight:600;line-height:1.06;letter-spacing:-.045em;color:#123e65}
#wing{display:flex;border-radius:25px;padding:3px;background:#bcdef681;border:1px solid #7fb3d337}
#wing button{
  min-width:54px;height:31px;font-size:14px;border-radius:20px;padding:0 11px;
  color:var(--light);font-weight:600;white-space:nowrap;
}
#wing button[aria-pressed=true]{color:var(--blue);background:#fff;box-shadow:0 2px 6px #31779b2e}
.flip{display:flex;align-items:center;gap:7px}
.flip button{
  width:38px;height:38px;border-radius:50%;display:grid;place-items:center;
  border:1px solid #90bedf8c;background:#f9fdff99;color:#174b71;
}
.flip button:hover{background:#fff;color:#067fb4}
.flip .ico{font-size:15px}
#parkingLabel{font-size:16px;font-weight:600;white-space:nowrap}
.card-meta{font-size:13px;color:var(--light);margin:11px 0 13px;min-height:21px}
.card-meta small{display:flex;align-items:center;gap:6px;font-size:12px;white-space:nowrap}
.card-meta .ico{font-size:14px}
.plan{
  margin:0 0 16px;position:relative;border-radius:14px;overflow:hidden;
  background-color:#d9f0fe85;
  background-image:linear-gradient(#7cb2d531 1px,transparent 1px),linear-gradient(90deg,#7cb2d531 1px,transparent 1px);
  background-size:17px 17px;box-shadow:inset 0 0 0 1px #5aabd535;
}
.plan canvas{width:100%;height:clamp(108px,17.8svh,188px);display:block;touch-action:pan-y;cursor:pointer}
.selection{
  padding:14px 0 15px;min-height:72px;
  border-top:1px solid var(--line);border-bottom:1px solid var(--line);
}
.selection h3{font-size:21px;letter-spacing:-.02em;font-weight:650;line-height:1.18;margin:0;white-space:nowrap}
.selection small{display:block;margin-top:5px;font-size:13px;color:#446782}
.tag,.jump{font-size:13px;white-space:nowrap}
.tag{display:inline-flex;align-items:center;gap:5px;border-radius:7px;padding:4px 9px;
  color:#18364d;background:var(--fill,#ffffff90);border:1px solid #59789020;line-height:1.4}
.selection .tag{font-size:14px}
.links{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.jump{
  color:#045f9c;display:inline-flex;align-items:center;gap:6px;border:1px solid #85b9de;
  border-radius:22px;padding:8px 12px;background:#effaffc4;font-weight:650;
}
.jump:hover{background:#d4eeff}
.jump .ico{font-size:12px}
.list-hd,.item{
  display:grid;align-items:center;
  grid-template-columns:1fr 1.25fr 1fr;gap:6px;
  padding:0 13px;
}
.list-hd{height:35px;font-size:12px;color:#486c88;letter-spacing:.05em}
.list-hd span:last-child,.item .tag{justify-self:end}
.item{
  width:100%;font-size:14px;color:#294d69;text-align:left;
  border-radius:10px;min-height:clamp(34px,4.45svh,49px);border:1px solid transparent;
}
.item b{font-size:15px;font-weight:650;color:#1b4665}
.item:hover{background:#faffffb8}
.item[aria-pressed="true"]{
  background:linear-gradient(104deg,#c6ecffbf,#f6fcffdf);
  border-color:#61b7e9;box-shadow:inset 3px 0 #067dc7;
}
.item[aria-pressed="true"] b{color:#035e99}
#records{overflow-y:auto;overscroll-behavior:contain;scrollbar-color:#7fbce0 transparent;scrollbar-width:thin}
#records .blank{font-size:14px;color:#456780;line-height:1.6;padding:18px 12px;min-height:120px}
.row-state{justify-self:end}
[data-view="parking"] #records{height:clamp(225px,37svh,401px);padding-right:5px}
[data-view="housing"] #records{height:calc(clamp(34px,4.45svh,49px) * 6 + 1px)}
#filter{
  font-size:13px;padding:7px 26px 7px 11px;
  background:#f9fdffaf;border:1px solid #93bcdb;max-width:145px;border-radius:12px
}
#filterBox{margin-top:13px}
#filterBox .help{color:#386485;font-size:13px}
#foot{
  display:flex;justify-content:center;align-items:center;gap:8px;
  color:#426785;font-size:12px;letter-spacing:.025em;
  position:absolute;bottom:-30px;left:0;right:0;
}
#foot span+span{border-left:1px solid #608caa7d;padding-left:8px}
@media(max-height:835px) and (min-width:901px){
  header{height:70px}
  main{height:calc(100svh - 70px);min-height:626px}
  .glass{padding:17px 19px}
  .deck{--step:29px;margin:67px 0 31px}
  .card-meta{margin:6px 0 10px}
  .plan{margin-bottom:11px}
  .plan canvas{height:clamp(94px,15.5svh,140px)}
  .selection{padding:9px 0;min-height:60px}
  .list-hd{height:30px}
  h2{font-size:37px}
  .item{min-height:clamp(32px,4.5svh,37px)}
  [data-view="housing"] #records{height:calc(6 * clamp(32px,4.5svh,37px) + 1px)}
  .item .tag{padding:3px 8px;font-size:12px}
  .dock{bottom:35px}
  #dragHint{bottom:9px}
  #foot{bottom:-26px}
}
@media(max-width:1100px){
  main{grid-template-columns:minmax(0,1fr) 385px;padding-left:12px;--rail-width:55px;gap:7px}
  .identity small{display:none}
  .rail button{width:40px}
  .modes button{min-width:104px;padding:0 13px}
}
@media(max-width:900px){
  header{height:70px;gap:15px;padding:0 20px}
  main{display:flex;flex-direction:column;gap:0;height:auto;min-height:0;padding:0 14px 46px}
  .model{height:clamp(455px,65svh,740px);flex-shrink:0}
  .deck-region{width:min(580px,92%);margin:0 auto;transform:translateX(-2%)}
  .deck{--step:34px;margin:89px 0 8px}
  .identity h1{font-size:22px}
  .search{width:100%}
  .search input{padding-left:13px;font-size:13px}
  .modes button{padding:0 10px;min-width:91px;font-size:14px}
  .rail .keys{max-height:clamp(190px,40svh,400px);min-height:0}
  .glass{--pad:21px}
  .item{min-height:43px}
  [data-view="housing"] #records{height:auto}
  #foot{bottom:-31px}
  #dragHint{bottom:3px;font-size:12px}
  .dock{bottom:28px}
}
@media(max-width:650px){
  header{height:auto;grid-template-columns:1fr 1.25fr;gap:13px;padding:14px 17px 11px}
  .modes{grid-row:2;grid-column:1/-1;justify-self:stretch;padding:3px}
  .modes button{flex:1;min-height:37px}
  .identity h1{font-size:23px}
  .search input{height:38px;font-size:14px}
  .search form button{height:38px;width:38px}
  main{padding:0 8px 46px;--rail-width:46px}
  .model{height:clamp(370px,54svh,545px)}
  .rail{padding:5px 2px;top:44%}
  .rail .keys{max-height:clamp(155px,28svh,285px)}
  .rail button{min-height:34px;font-size:13px;width:39px}
  .dock{padding:3px;bottom:28px;gap:0;--tap:39px}
  .dock .home{padding:0 11px;font-size:13px}
  .dock .ico{font-size:15px}
  .deck-region{width:min(94%,470px)}
  .deck{--step:30px;margin-top:76px}
  .glass{--pad:16px}
  .ghost.rear{transform:translate3d(5%,-68px,-29px) rotateZ(.9deg)}
  .ghost.middle{transform:translate3d(2.5%,-34px,-14px) rotateZ(.45deg)}
  .ghost span{font-size:13px}
  .flip{gap:4px}
  .flip button{width:34px;height:34px}
  .floor{gap:9px}
  #wing button{min-width:47px;padding:0 7px;font-size:13px}
  .selection{gap:7px;min-height:65px}
  .selection h3{font-size:18px}
  .selection .tag{font-size:13px}
  .item{padding:0 10px}
  #dragHint{font-size:11.5px}
  .card-meta{font-size:12px}
  .card-meta small{font-size:11px}
  .jump{padding:8px 9px}
  .plan canvas{height:clamp(100px,33vw,155px)}
}
@media(max-width:370px){
  .identity h1{font-size:20px}
  .glass{--pad:12px}
  .flip button{width:32px;height:32px}
  .card-meta small .ico{display:none}
  .selection{flex-wrap:wrap}
  .dock{--tap:34px}
  #wing button{min-width:41px;padding:0 5px}
  .search input{padding-left:10px}
  #foot{font-size:11px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}
}

  :host{display:block;line-height:normal;letter-spacing:normal;color-scheme:light;text-align:left}
  .identity h1{font-size:clamp(21px,1.7vw,29px)}
  #exitProjection{
    display:inline-flex;align-items:center;justify-content:center;gap:6px;
    background:#f9fdffbc;min-height:38px;border:1px solid #96bfdc;
    border-radius:24px;padding:0 13px;color:#174c72;font-size:14px;white-space:nowrap;
  }
  #exitProjection .ico{font-size:14px}
  #exitProjection:hover{background:#fff;color:#0669ac;border-color:#2a8bbd}
  .selection small{font-variant-numeric:tabular-nums}
  .list-hd,.item{grid-template-columns:.72fr 1.18fr 1fr 1fr;gap:4px;padding-inline:10px}
  .amount{text-align:right;white-space:nowrap;color:#164463}
  .item .amount{font-weight:600}
  #foot{font-size:12px;flex-wrap:wrap}
  @media(max-width:700px){
    .identity{gap:8px}
    .identity h1{font-size:19px}
    #exitProjection{min-height:34px;padding:0 10px}
    #exitProjection span{display:none}
    .list-hd,.item{padding-inline:6px;font-size:13px;grid-template-columns:.7fr 1.05fr .97fr 1fr}
    .list-hd{font-size:11.5px}
    .item .tag{font-size:12px;padding:4px 6px}
    .selection small{font-size:12px}
    .selection{flex-wrap:wrap}
    #foot{font-size:11px;gap:4px}
  }
  @media(max-width:375px){
    .identity h1{font-size:17px}
    .list-hd,.item{padding-inline:3px;gap:3px}
    .item .tag{font-size:11.5px;padding-inline:4px}
  }

/* 外層對話框是唯一縱向捲動區，畫布保留橫向旋轉。 */
:host{min-width:0;min-height:100%;overflow:visible}
#hxPlanJump{display:none}
@media(max-width:900px){
 header{position:sticky;top:0;z-index:20;padding:9px 14px;gap:9px 12px;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);height:auto;background:linear-gradient(120deg,#fafdfdf5,#def2fff7)}
 .identity{grid-column:1;grid-row:1;min-width:0;gap:7px}
 .search{grid-column:2;grid-row:1;min-width:0;max-width:100%}
 .search input{min-width:0;width:100%;padding-right:34px;font-size:16px;line-height:1.2;height:39px}
 .search input::placeholder{font-size:13px}
 .search form button{width:34px;height:38px}
 .modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-column:1/-1;grid-row:2;justify-self:stretch;gap:4px;padding:3px}
 .modes button,.modes #hxPlanJump{min-width:0;padding:0 6px;gap:5px;font-size:14px;min-height:40px;white-space:nowrap}
 .modes #hxPlanJump{display:flex;background:#fafeff;color:#075e95;box-shadow:0 2px 4px #307aa625}
 .model{height:clamp(310px,46svh,480px)}
 #stage{touch-action:pan-y pinch-zoom}
 .deck-region{margin:auto;transform:none;width:min(100%,590px)}
 .ghost{display:none}
 .deck{margin:9px 0 calc(12px + env(safe-area-inset-bottom))}
 .glass{--pad:15px}
 .card-meta{margin:7px 0 9px}
 .plan{margin-bottom:11px}
 .plan canvas{height:clamp(116px,37vw,222px)}
 #records{overscroll-behavior-y:auto}
 [data-view="housing"] #records{height:auto}
 .rail .keys{max-height:clamp(140px,24svh,300px)}
 .rail{top:44%}
 .dock{bottom:27px}
 #dragHint{bottom:4px}
 .list-hd,.item{grid-template-columns:.78fr 1.03fr .83fr minmax(72px,1fr);gap:4px}
}
@media(max-width:375px){
 header{padding-inline:9px;gap:8px}
 .identity h1{font-size:16px;letter-spacing:.04em}
 .search input{padding-left:9px}
 .search input::placeholder{font-size:12px}
 .modes button,.modes #hxPlanJump{padding-inline:3px;gap:3px;font-size:13px}
 .glass{--pad:11px}
 .card-meta{gap:4px;flex-wrap:wrap;font-size:12px}
 .list-hd,.item{font-size:12px}
 .rail button{font-size:12px}
}
@media(max-width:900px) and (max-height:520px){
 header{padding-block:5px;gap:5px}
 .plan canvas{height:clamp(105px,40svh,165px)}
 .model{height:285px}
 .rail .keys{max-height:133px}
 .card-meta{margin:5px 0}
}
@media(min-width:651px) and (max-width:900px) and (max-height:520px){
 header{grid-template-columns:auto minmax(260px,1fr) minmax(130px,200px);height:60px;gap:6px}
 .modes{grid-column:2;grid-row:1}
 .search{grid-column:3;grid-row:1}
 .identity h1{font-size:16px}
 #exitProjection span{display:none}
 .modes button,.modes #hxPlanJump{font-size:13px;padding:0 3px}
}

</style>
<div class="shell">
  <header>
    <div class="identity"><button id="exitProjection" type="button" title="返回房車查詢 (Esc)" aria-label="返回房車查詢" autofocus><i class="ico" aria-hidden="true">←</i><span>返回</span></button><h1>房車圖面</h1></div>
    <nav class="modes" aria-label="投影模式">
      <button type="button" data-mode="housing" aria-pressed="true"><i class="ico" aria-hidden="true">⌂</i>銷控表</button>
      <button type="button" data-mode="parking" aria-pressed="false"><i class="ico" aria-hidden="true">P</i>車位表</button>
      <button type="button" id="hxPlanJump" aria-controls="sheet">看平面圖</button>
    </nav>
    <div class="search">
      <form id="find" role="search">
        <input type="text" id="query" placeholder="搜尋戶別或車位" aria-label="搜尋戶別或車位，例如 B7/12F 或 B2-171" autocomplete="off" aria-controls="results" maxlength="32">
        <button type="submit" aria-label="搜尋"><i class="ico" aria-hidden="true">⌕</i></button>
      </form>
      <div class="results" id="results" hidden></div>
    </div>
  </header>
  <main id="display" data-view="housing">
    <section class="model" aria-label="立體模型">
      <canvas id="stage" aria-label="拖曳旋轉立體模型，點選樓層或車格" role="img"></canvas>
      <div id="pointHint" hidden></div>
      <nav id="rail" class="rail" aria-label="樓層快速選擇">
        <button data-move="1" id="higher" aria-label="往上一層"><i class="ico" aria-hidden="true">↑</i></button>
        <div id="levels" class="keys"></div>
        <button data-move="-1" id="lower" aria-label="往下一層"><i class="ico" aria-hidden="true">↓</i></button>
      </nav>
      <div class="dock" role="group" aria-label="調整立體模型視角">
        <button type="button" data-camera="left" title="向左旋轉" aria-label="向左旋轉"><i class="ico" aria-hidden="true" style="transform:scaleX(-1)">↻</i></button>
        <button type="button" data-camera="home" class="home" title="恢復預設視角">回正</button>
        <button type="button" data-camera="right" title="向右旋轉" aria-label="向右旋轉"><i class="ico" aria-hidden="true">↻</i></button>
        <span class="divider"></span>
        <button type="button" data-camera="out" title="縮小" aria-label="縮小"><i class="ico" aria-hidden="true">−</i></button>
        <button type="button" data-camera="in" title="放大" aria-label="放大"><i class="ico" aria-hidden="true">＋</i></button>
      </div>
      <p id="dragHint">拖曳旋轉 · 點選樓層與戶別</p>
    </section>
    <section class="deck-region" aria-label="分層玻璃控表">
      <div class="deck">
        <button class="ghost rear" id="farLayer"></button>
        <button class="ghost middle" id="nearLayer"></button>
        <div class="glass" id="sheet">
          <div class="card-hd">
            <div class="floor">
              <h2 id="floor"></h2>
              <div id="wing" role="group" aria-label="棟別" title="點選或左右滑動切換棟別">
                <button data-wing="A">A 棟</button><button data-wing="B">B 棟</button>
              </div>
              <span id="parkingLabel" hidden>地下車位</span>
            </div>
            <div class="flip">
              <button id="prev" title="上一張" aria-label="上一張"><i class="ico" aria-hidden="true">‹</i></button>
              <button id="next" title="下一張" aria-label="下一張"><i class="ico" aria-hidden="true">›</i></button>
            </div>
          </div>
          <div class="card-meta"><span id="summary"></span><small><i class="ico" aria-hidden="true">↔</i>左右滑動翻層</small></div>
          <div class="plan" id="planBox"><canvas id="plan" role="img" aria-label="本層平面示意，點選戶別"></canvas></div>
          <div class="selection" id="selection" aria-live="polite"></div>
          <div class="between" id="filterBox" hidden>
            <div class="help" id="range"></div>
            <select id="filter" aria-label="篩選車位狀態"></select>
          </div>
          <div class="list-hd"><span id="firstColumn"></span><span id="secondColumn"></span><span class="amount">樓層</span><span>狀態</span></div>
          <div id="records" role="group" aria-label="本層清單"></div>
        </div>
        <div id="foot"><span>華雄天地</span><span>售況以控台確認為準</span></div>
      </div>
    </section>
    <div class="sr" id="announcement" role="status" aria-live="polite"></div>
  </main>
</div>
`;
  const $ = id => root.getElementById(id);
  const all = selector => [...root.querySelectorAll(selector)];
  $('exitProjection').onclick=()=>dialog.close();
  dialog.showModal();
  const unitsById = new Map(data.units.map(unit => [unit.key, unit]));
  const spacesById = new Map(data.spaces.map(space => [space.key, space]));
  const references = new Map();
  for (const spot of data.spaces) {
    if (!spot.link) continue;
    if (!references.has(spot.link)) references.set(spot.link, []);
    references.get(spot.link).push(spot);
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = $("stage");
  const sheet = $("sheet");
  const TAU = Math.PI * 2;
  const rad = Math.PI / 180;
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const seq = (n, start = 0) => Array.from({length:n}, (_,i) => i + start);
  const roomOrder = {A:["A1","A2","A3","A5","A6","A7"], B:["B7","B6","B5","B3","B2","B1"]};

  const firstHome = unitsById.get(opening?.unit) || unitsById.get("B7-12F") || data.units[0];
  const defaultParking = data.spaces.find(p=>p.eligible && p.floor===2) ||
    data.spaces.find(p=>p.eligible) || data.spaces[0];
  const firstSpot = spacesById.get(opening?.parking[0]) || (opening ? defaultParking :
    references.get(firstHome.key)?.[0] || spacesById.get("B2-172") || data.spaces[0]);
  const view = {mode:mode==="parking"?"parking":"housing", wing:firstHome.wing, floor:firstHome.floor,
    garage:firstSpot.floor, unit:firstHome.key, space:firstSpot.key, filter:"全部狀態"};
  const housing = () => view.mode === "housing";
  const active = () => housing() ? unitsById.get(view.unit) : spacesById.get(view.space);
  const currentFloor = () => housing() ? view.floor : view.garage;
  const floorName = n => housing() ? n + "F" : "B" + n;
  const unitTitle = u => u.key.replace("-", "/");
  const formatArea = u => u.area > 0 ? u.area.toFixed(2) + " 坪" : "坪數未列";
  const floors = wing => seq(wing === "A" ? 27 : 28, wing === "A" ? 3 : 2);
  const floorRange = () => housing() ? floors(view.wing) : [1,2,3];
  const formatLabel = r => r.house ? unitTitle(r) : r.key;
  const pages = n => {
    const range = floorRange();
    const pos = range.indexOf(currentFloor());
    return range[(pos + n + range.length) % range.length];
  };
  const unitsAt = (wing, floor) => roomOrder[wing].map(h => unitsById.get(h + "-" + floor + "F")).filter(Boolean);
  const parkingAt = level => data.spaces.filter(s => s.floor === level);
  const getRows = () => housing() ? unitsAt(view.wing,view.floor) : parkingAt(view.garage);
  const isVisible = row => housing() || view.filter === "全部狀態" || view.filter === row.state;
  const rowColor = item => item.color ? item.color + "80" : (item.state === "待核對" ? "#fad08a80" : "#f9fdffb3");
  const statusTag = row => `<span class="tag" style="--fill:${rowColor(row)}">${html(row.state)}</span>`;
  const images = new Map();
  function planImage(name){
    if (images.has(name)) return images.get(name);
    const image = new Image();
    images.set(name,image);
    image.onload = () => {
      if (housing()) paintPlan();
      else requestDraw();
    };
    image.src = assets[name];
    return image;
  }
  function setupCanvas(canvas, ratioLimit=2) {
    const ratio = Math.min(ratioLimit, Math.max(1.15, devicePixelRatio || 1));
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (width < 2 || height < 2) return null;
    const pixels = [Math.round(width*ratio), Math.round(height*ratio)];
    if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) {
      canvas.width=pixels[0];
      canvas.height=pixels[1];
    }
    const c = canvas.getContext("2d");
    c.setTransform(pixels[0]/width,0,0,pixels[1]/height,0,0);
    c.clearRect(0,0,width,height);
    c.lineCap="round";
    c.lineJoin="round";
    return {c,width,height};
  }
  function trace(c, points, close=true){
    c.beginPath();
    c.moveTo(points[0][0],points[0][1]);
    for(let i=1;i<points.length;i++) c.lineTo(points[i][0],points[i][1]);
    if(close) c.closePath();
  }
  function surface(c, points, color, edge, thickness=1){
    trace(c,points);
    if(color){c.fillStyle=color;c.fill();}
    if(edge){c.lineWidth=thickness;c.strokeStyle=edge;c.stroke();}
  }
  function stroke(c, points, color, width=1){
    trace(c,points,false);
    c.strokeStyle=color;
    c.lineWidth=width;
    c.stroke();
  }
  function blend(c, start, end, stops){
    const g=c.createLinearGradient(...start,...end);
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));
    return g;
  }
  function inPolygon(x,y,poly) {
    let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [xi,yi]=poly[i], [xj,yj]=poly[j];
      if((yi>y)!==(yj>y) && x < (xj-xi)*(y-yi)/(yj-yi)+xi) inside=!inside;
    }
    return inside;
  }
  function shakeIn(delta,swap=false){
    if(reduce.matches) return;
    const s = Math.sign(delta) || 1;
    sheet.getAnimations().forEach(a=>a.cancel());
    sheet.animate([
      {opacity:.12, transform:`translate3d(${s*27}%,${swap?28:6}px,-160px) rotateY(${s*-26}deg) rotateZ(${s*3}deg)`},
      {opacity:1,transform:"translate3d(0,0,0) rotateY(0deg)"}
    ],{duration:swap?530:375,easing:"cubic-bezier(.17,.76,.25,1)"});
    for(const layer of [$("nearLayer"), $("farLayer")]){
      layer.animate([{opacity:.22,translate:`${-s*24}px 18px`},{opacity:1,translate:"0 0"}],{duration:425,easing:"ease-out"});
    }
  }
  function revealModel(){
    if(reduce.matches) return;
    stage.getAnimations().forEach(a=>a.cancel());
    stage.animate([{opacity:.1,transform:"translateY(45px) scale(.86)"},{opacity:1,transform:"none"}],
      {duration:520,easing:"cubic-bezier(.2,.74,.3,1)"});
  }
  function pick(key,showModel=false){
    const row=unitsById.get(key)||spacesById.get(key);
    if (!row) return;
    choose(key,showModel);
  }
  function choose(key,showModel=false){
    const row=unitsById.get(key) || spacesById.get(key);
    if(!row) return;
    const oldMode=view.mode, oldWing=view.wing, oldFloor=currentFloor();
    if(row.house){
      view.mode="housing";
      view.wing=row.wing;
      view.floor=row.floor;
      view.unit=row.key;
    }else{
      view.mode="parking";
      view.garage=row.floor;
      if(!isVisible(row)) view.filter="全部狀態";
      view.space=row.key;
    }
    const changed = oldMode!==view.mode;
    const flipped = oldWing!==view.wing || oldFloor!==currentFloor();
    if(changed) resetCamera();
    if(!housing() && (changed || showModel || camera.zoom>1.1)) centerParking(row, changed);
    if(housing() && (changed || showModel || camera.zoom>1.1 || Math.cos(camera.yaw*rad)<.405)) faceUnit(row);
    if(changed || flipped) {
      renderPage();
      shakeIn(currentFloor()-oldFloor || (view.wing==="B"?1:-1),changed);
      if(changed) revealModel();
    } else {
      renderRows(true);
      requestDraw();
      if(housing()) paintPlan();
    }
    if(showModel && innerWidth<=900) root.querySelector(".model").scrollIntoView({behavior:reduce.matches?"instant":"smooth",block:"start"});
    $("announcement").textContent=formatLabel(row)+"，"+row.state;
  }
  function changeFloor(n,dir,otherWing=view.wing){
    const oldWing = view.wing;
    const old = active();
    if(housing()){
      view.wing = otherWing;
      view.floor = clamp(n,otherWing==="A"?3:2,29);
      const rows=unitsAt(otherWing,view.floor);
      const matching=rows.find(u=>old && u.house.slice(1)===old.house.slice(1));
      view.unit=(matching || rows[0])?.key || "";
    }else{
      view.garage=n;
      const candidates = parkingAt(n).filter(isVisible);
      view.space=(candidates.find(x=>x.link===view.unit) || candidates[0])?.key || "";
    }
    if(camera.zoom>1.1 || oldWing!==view.wing) resetCamera();
    renderPage();
    shakeIn(dir);
    $("announcement").textContent=(housing()?view.wing+" 棟 ":"")+floorName(currentFloor());
  }
  const handheld=matchMedia("(max-width:900px)");
const jump=$("hxPlanJump"), topBar=root.querySelector("header");
function jumpText(){
 const text=dialog.scrollTop>100?"回立體圖":housing()?"看平面圖":"車位清單";
 if(jump.textContent!==text)jump.textContent=text;
}
function jumpToSheet(){
 const bounds=dialog.getBoundingClientRect(),banner=topBar.offsetHeight;
 const card=sheet.getBoundingClientRect();
 const top=dialog.scrollTop+card.top-bounds.top-banner-8;
 const lower=housing()?$("planBox").getBoundingClientRect().bottom:card.top;
 const fit=dialog.scrollTop+lower-bounds.bottom+12;
 dialog.scrollTop=Math.max(0,top,fit);jumpText();
}
jump.addEventListener("click",()=>{
 if(dialog.scrollTop>100){dialog.scrollTop=0;jumpText()}else jumpToSheet();
});
dialog.addEventListener("scroll",jumpText,{passive:true,signal:lifetime.signal});
function setMode(mode){
 dialog.scrollTop=0;
    if(mode===view.mode){shakeIn(1,true);revealModel();return;}
    if(mode==="parking"){
      const assigned = references.get(view.unit);
      const space = assigned?.[0] || spacesById.get(view.space) || parkingAt(view.garage)[0];
      view.filter="全部狀態";
      choose(space.key);
    }else{
      const home=unitsById.get(view.unit) || unitsAt(view.wing,view.floor)[0];
      choose(home.key);
    }
  }
  function renderPage(){
    const isHome=housing();
    $("display").dataset.view=view.mode;
  jumpText();
    all("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===view.mode)));
    all("[data-wing]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.wing===view.wing)));
    $("floor").textContent=floorName(currentFloor());
    $("wing").hidden=$("planBox").hidden=!isHome;
    $("parkingLabel").hidden=$("filterBox").hidden=isHome;
    $("filter").value=view.filter;
    $("firstColumn").textContent=isHome?"戶別":"車位編號";
    $("secondColumn").textContent=isHome?"權狀坪數":"規格";
    $("dragHint").textContent=isHome?"拖曳旋轉 · 點選樓層與戶別":"拖曳旋轉 · 點選車格 · 放大查看編號";
    const rows=getRows();
    const count=rows.filter(r=>r.state==="可售").length;
    const noun=isHome?"戶":"位";
    $("summary").textContent=`本層 ${rows.length} ${noun}　可售 ${count} ${noun}`;
    for(const [id,n] of [["farLayer",-1],["nearLayer",1]]){
      const name=floorName(pages(n));
      $(id).innerHTML=`<span>${isHome?view.wing+" 棟　":""}${name}<i class="ico" aria-hidden="true">${n<0?"‹":"›"}</i></span>`;
      $(id).setAttribute("aria-label","翻至 "+name);
    }
    const order=isHome?floorRange().reverse():floorRange();
    $("levels").classList.toggle("garage",!isHome);
    $("levels").innerHTML=order.map(n=>`<button data-level="${n}" aria-pressed="${currentFloor()===n}">${floorName(n)}</button>`).join("");
    const idx=order.indexOf(currentFloor());
    $("higher").disabled=idx===0;
    $("lower").disabled=idx===order.length-1;
    const rail=$("levels"),selected=rail.children[idx];
    rail.scrollTop=selected.offsetTop-rail.offsetTop-(rail.clientHeight-selected.offsetHeight)/2;
    renderRows(true);
    if(isHome) paintPlan();
    requestDraw();
  }
  function renderRows(reveal=false){
    const rows=getRows().filter(isVisible);
    const item=active();
    const records=$("records");
    $("filter").value=view.filter;
    const previousScroll=records.scrollTop;
    if(!housing()) $("range").textContent=`${view.filter} · ${rows.length} 位`;
    if(item){
      const links= item.house ? references.get(item.key)||[] : item.link?[unitsById.get(item.link)]:[];
      let buttons=links.map(link=>`<button class="jump" data-related="${link.key}" title="查看 ${formatLabel(link)}">${formatLabel(link)} <i class="ico" aria-hidden="true">›</i></button>`).join("");
      $("selection").innerHTML=`<div><h3>${formatLabel(item)}</h3><small>${detail(item)}</small></div>`+
        statusTag(item)+`<div class="links">${buttons}</div>`;
    }else{
      $("selection").innerHTML="<div>本層沒有符合的車位</div>";
    }
    records.innerHTML=rows.map(r=>`<button class="item" data-key="${r.key}" aria-pressed="${r===item}" aria-label="${formatLabel(r)} ${html(r.state)}">`+
      `<b>${r.house || r.label}</b><span>${r.house?formatArea(r):html(r.kind)}</span><span class="amount">${(r.house?"":"B")+r.floor+"F"}</span>${statusTag(r)}</button>`).join("");
    if(!rows.length) records.innerHTML='<div class="blank">請切換樓層，或將篩選改為「全部狀態」。</div>';
    records.scrollTop=previousScroll;
    const current=records.querySelector('[aria-pressed="true"]');
    if(current && reveal) {
      const rowStart = current.offsetTop - records.offsetTop;
      if(rowStart<records.scrollTop || rowStart+current.offsetHeight>records.scrollTop+records.clientHeight)
        records.scrollTop=rowStart-(records.clientHeight-current.offsetHeight)/2;
    }
  }
  function bindEvents(){
    all("[data-mode]").forEach(btn=>btn.onclick=()=>setMode(btn.dataset.mode));
    all("[data-wing]").forEach(btn=>btn.onclick=()=>{
      const wing=btn.dataset.wing;
      if(wing!==view.wing) changeFloor(view.floor,wing==="A"?-1:1,wing);
    });
    for (const [id,offset] of [["next",1],["nearLayer",1],["prev",-1],["farLayer",-1]]) {
      $(id).onclick=()=>changeFloor(pages(offset),offset);
    }
    all("[data-move]").forEach(b=>b.onclick=()=>{
      const delta=Number(b.dataset.move)*(housing()?1:-1);
      changeFloor(currentFloor()+delta,delta);
    });
    $("levels").onclick=e=>{
      const btn=e.target.closest("[data-level]");
      if(!btn) return;
      const n=Number(btn.dataset.level);
      if(n!==currentFloor()) changeFloor(n,n-currentFloor());
    };
    $("records").onclick=e=>{
      const row=e.target.closest("[data-key]");
      if(row) {
        const keyboard=e.detail===0;
        pick(row.dataset.key);
        if(keyboard) $("records").querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
      }
    };
    $("selection").onclick=e=>{
      const jump=e.target.closest("[data-related]");
      if(jump) choose(jump.dataset.related,true);
    };
    const labels=[...new Set(data.spaces.map(s=>s.state))];
    $("filter").innerHTML=["全部狀態",...labels].map(k=>`<option>${html(k)}</option>`).join("");
    $("filter").onchange=e=>{
      view.filter=e.target.value;
      if(!active() || !isVisible(active())) view.space=parkingAt(view.garage).find(isVisible)?.key || "";
      if(camera.zoom>1.1) resetCamera();
      renderRows(true);
      requestDraw();
    };
    let touch=null, suppress=false;
    sheet.addEventListener("pointerdown",e=>{
      if(e.button!==0 || !e.isPrimary || e.target.closest("select,.flip,.links")) return;
      touch={x:e.clientX,y:e.clientY,id:e.pointerId,drag:false,tower:!!e.target.closest("#wing")};
    });
    window.addEventListener("pointermove",e=>{
      if(!touch || touch.id!==e.pointerId) return;
      const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
      if(!touch.drag && Math.abs(dy)>10 && Math.abs(dy)>Math.abs(dx)) {touch=null;return;}
      if(!touch.drag && Math.abs(dx)>8 && Math.abs(dx)>Math.abs(dy)*1.25){
        touch.drag=true;
        sheet.setPointerCapture(e.pointerId);
      }
      if(touch.drag && !reduce.matches) sheet.style.transform=`translateX(${clamp(dx*.46,-120,120)}px) rotateY(${clamp(dx*.075,-14,14)}deg)`;
    },{signal:lifetime.signal});
    function endSlide(e){
      if(!touch || touch.id!==e.pointerId) return;
      const delta=e.clientX-touch.x, tower=touch.tower;
      const drag=touch.drag || (Math.abs(delta)>40 && Math.abs(delta)>1.25*Math.abs(e.clientY-touch.y));
      touch=null;
      sheet.style.transform="";
      if(!drag) return;
      suppress=true;
      setTimeout(()=>suppress=false,0);
      if(e.type==="pointerup" && Math.abs(delta)>=(tower?24:41)){
        const next=delta<0?1:-1;
        if(tower && housing()) changeFloor(view.floor,next,view.wing==="A"?"B":"A");
        else changeFloor(pages(next),next);
      }
    }
    sheet.addEventListener("click",e=>{if(suppress){e.preventDefault();e.stopPropagation();}},true);
    window.addEventListener("pointerup",endSlide,{signal:lifetime.signal});
    window.addEventListener("pointercancel",endSlide,{signal:lifetime.signal});
    const input=$("query"), results=$("results");
    function search(){
      const term=input.value.normalize("NFKC").trim().toUpperCase().replace(/[\s棟樓]+/g,"").replace(/[－/、]/g,"-");
      if(!term){results.hidden=true;results.innerHTML="";return;}
      const compact=term.replaceAll("-","");
      const matches=[...data.units,...data.spaces].filter(r=>{
        if(/^\d+A?$/.test(term)) return r.label?.startsWith(term);
        if(term.endsWith("F") && !term.includes("-") && term.length<=3) return r.house && r.floor+"F"===term;
        return r.key.replace("-","").startsWith(compact);
      }).sort((a,b)=>{
        const score=r=>r.key===term?0:r.key.replace("-","")===compact?1:r.key.replace("-","").replace(/F$/,"")===compact?2:3;
        return score(a)-score(b);
      }).slice(0,9);
      results.innerHTML=matches.length?matches.map(r=>`<button type="button" data-found="${r.key}"><strong>${formatLabel(r)}</strong><small>${r.house?"房屋":"車位"} · ${html(r.state)}</small></button>`).join(""):"<p>找不到資料，試試 B7/12F 或 B2-171。</p>";
      results.hidden=false;
    }
    function goToResult(btn){
      results.hidden=true;input.value="";input.blur();
      pick(btn.dataset.found,true);
    }
    input.oninput=search;
    input.onfocus=search;
    $("find").onsubmit=e=>{
      e.preventDefault();search();
      if(results.firstElementChild?.dataset.found) goToResult(results.firstElementChild);
      else input.focus();
    };
    results.onclick=e=>{
      const btn=e.target.closest("[data-found]");
      if(btn) goToResult(btn);
    };
    root.addEventListener("pointerdown",e=>{if(!e.target.closest(".search")) results.hidden=true;});
    document.addEventListener("keydown",e=>{
      if (!dialog.open || e.isComposing) return;
      const element=e.composedPath()[0];
      if(e.key==="Escape"){
        if(!results.hidden){e.preventDefault();results.hidden=true;input.blur();}
        return;
      }
      if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="k"){
        e.preventDefault();e.stopPropagation();input.focus();input.select();return;
      }
      if(element.closest?.(".search,select") || e.altKey || e.metaKey || e.ctrlKey) return;
      if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
        e.preventDefault(); const d=e.key==="ArrowRight"?1:-1;
        changeFloor(pages(d),d);
      }else if(e.key==="ArrowUp" || e.key==="ArrowDown"){
        e.preventDefault(); $(e.key==="ArrowUp"?"higher":"lower").click();
      }
    },{capture:true,signal:lifetime.signal});
  }


  // The unit ordering always follows the plans, even when a unit is absent in the inventory.
  const planLayouts={
    "A-4~17": {cuts:[66,165,321,478,635,791,940], top:[168,322,322,322,322,272], base:437, ids:[1,2,3,5,6,7]},
    "B-4~23": {cuts:[68,218,374,531,688,844,938], top:[266,316,316,316,316,160], base:431, ids:[7,6,5,3,2,1]},
    "A-18~24":{cuts:[68,228,473,717,927], top:[176,328,328,274], base:442, ids:[1,2,3,5]},
    "B-24~29":{cuts:[76,285,529,773,932], top:[273,324,324,165], base:438, ids:[5,3,2,1]},
    "A-25~28":{cuts:[67,472,929],top:[319,319],base:432,ids:[1,2]}
  };
  const planRegions=[];
  function layoutKey(wing,floor){
    if(wing==="B") return floor>23?"B-24~29":"B-4~23";
    return floor>=25?"A-25~28":floor>17?"A-18~24":"A-4~17";
  }
  function paintPlan(){
    if(!housing()) return;
    const info=setupCanvas($("plan"),2.25);
    if(!info) return;
    const {width,height,c}=info;
    const {wing,floor}=view;
    const key=layoutKey(wing,floor);
    const layout=planLayouts[key];
    const picture=planImage(floor===3?"3F":key);
    const fallback=floor===2 || (wing==="A" && floor===29);
    planRegions.length=0;
    const scale=Math.min((width-14)/930,(height-12)/384);
    const origin=[width*.5-500*scale,height*.5-318*scale];
    const map=(x,y)=>[origin[0]+x*scale,origin[1]+y*scale];
    if(!fallback && picture.complete && picture.naturalWidth){
      c.save();
      c.translate(...origin);c.scale(scale,scale);
      c.globalCompositeOperation="multiply";c.globalAlpha=.71;
      if(floor===3){
        c.beginPath();c.rect(41,110,929,410);c.clip();
        if(wing==="A"){
          c.translate(62,445);c.scale(2.076,2.076);c.translate(-68,-335);
        } else {
          c.translate(70,442);c.scale(2.08,2.08);c.rotate(-29.4*rad);c.translate(-510,-346);
        }
      }
      c.drawImage(picture,0,0);c.restore();
    }
    const rows=unitsAt(wing,floor);
    for(const [i,row] of rows.entries()){
      const pos=layout.ids.indexOf(Number(row.house.slice(1)));
      let x=layout.cuts[pos], x2=layout.cuts[pos+1], top=layout.top[pos], base=layout.base;
      if(fallback){
        const col=(width-26)/rows.length;
        const poly=[[14+i*col,15],[10+(i+1)*col,15],[10+(i+1)*col,height-43],[14+i*col,height-43]];
        planRegions.push({row,poly});
        continue;
      }
      const poly=[map(x,top),map(x2,top),map(x2,base),map(x,base)];
      planRegions.push({row,poly});
    }
    for(const {row,poly} of planRegions){
      const current=view.unit===row.key;
      const fill=row.color ? rowColor(row) : current?"#5bd8ff70":"#f6fcff26";
      surface(c,poly,fill,current?"#0172ce":"#277fa35c",current?2:1);
      const center=(poly[0][0]+poly[1][0])/2;
      const lower=poly[2][1];
      c.fillStyle=current?"#044777":"#1c4160";
      c.textAlign="center";c.textBaseline="middle";
      if(fallback){
        c.font='600 17px "Segoe UI"';c.fillText(row.house,center,(15+lower)/2);
      }else if(current){
        c.save();
        c.shadowColor="#1170bf6c";c.shadowBlur=7;
        const tagHeight=20,tagY=clamp(lower+6,3,height-tagHeight-3);
        c.fillStyle="#0569ac";c.beginPath();c.roundRect(center-17,tagY,34,tagHeight,8);c.fill();
        c.shadowBlur=0;c.fillStyle="#fff";c.font='600 12px "Segoe UI"';
        c.fillText(row.house,center,tagY+9);
        c.restore();
      }
    }
    if(fallback){
      c.textAlign="center";c.font='12px "Microsoft JhengHei"';c.fillStyle="#3e6784";
      c.fillText("本層依控表列出戶別",width/2,height-22);
    }
    $("plan").setAttribute("aria-label",wing+" 棟 "+floor+"F 戶別，已選 "+active()?.house);
  }
  $("plan").addEventListener("click",e=>{
    const r=planRegions.find(p=>inPolygon(e.offsetX,e.offsetY,p.poly));
    if(r) pick(r.row.key);
  });


  const camera = {yaw:-19, pitch:15, zoom:1, targetX:0, targetY:0, targetZ:48, panX:0, panY:0};
  let renderId=0, flight=0, hover=null;
  const targets=[];
  function requestDraw(){
    if(disposed) return;
    if(!renderId) renderId=requestAnimationFrame(()=>{
      renderId=0;
      const info=setupCanvas(stage,1.85);
      if(!info) return;
      targets.length=0;
      const {c,width:w,height:h}=info;
      const small=w<510;
      const railWidth=$("rail").offsetWidth;
      const cx=(w+railWidth)/2, cy=(h-(small?65:87))/2;
      const yaw=camera.yaw*rad, pitch=camera.pitch*rad;
      const ca=Math.cos(yaw),sa=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
      const home=housing();
      const sceneWidth=w-railWidth-(small?9:28);
      const sceneHeight=h-(small?121:168);
      let scale=Math.min(sceneWidth/96,sceneHeight/103);
      let offsetX=0,offsetY=0;
      if(!home){
        // Fit the rotated footprint, including the two lower decks, clear of the floor selector.
        const vx=garageOutline.map(([x,y])=>ca*(x-827)-sa*(y-654));
        const vy=garageOutline.map(([x,y])=>(sa*(x-827)+ca*(y-654))*sp);
        const left=Math.min(...vx),right=Math.max(...vx);
        const top=Math.min(...vy)-34*cp,bottom=Math.max(...vy)+300*cp;
        scale=Math.min((sceneWidth-8)/Math.max(1540,right-left),sceneHeight/Math.max(885,bottom-top));
        offsetX=-scale*(left+right)/2;
        offsetY=-scale*(top+bottom)/2;
      }
      const factor=scale*camera.zoom;
      const anchor=home?48:0;
      const reach=(camera.zoom-1)/camera.zoom;
      const tx=camera.targetX*reach,ty=camera.targetY*reach,tz=anchor+(camera.targetZ-anchor)*reach;
      function project(x,y,z){
        const rx=x-tx,ry=y-ty;
        return [
          cx+offsetX+camera.panX+factor*(ca*rx-sa*ry),
          cy+offsetY+camera.panY+factor*((sa*rx+ca*ry)*sp-(z-tz)*cp)
        ];
      }
      const frame={c,w,h,cx,cy,project,scale,factor,ca,sa,sp,cp,small};
      drawProjector(frame);
      if(home) towers(frame);
      else garage(frame);
      const zoomOut=root.querySelector('[data-camera="out"]');
      const zoomIn=root.querySelector('[data-camera="in"]');
      zoomOut.disabled=camera.zoom<.73;
      zoomIn.disabled=camera.zoom>=(home?2.5:3.8)-.01;
    });
  }
  function resetCamera(){
    cancelAnimationFrame(flight);
    const home=housing();
    Object.assign(camera,{yaw:home?-19:-24,pitch:home?15:49,zoom:1,
      targetX:0,targetY:0,targetZ:home?48:0,panX:0,panY:0});
    requestDraw();
  }
  function moveCamera(options,duration=300){
    cancelAnimationFrame(flight);
    if(reduce.matches){Object.assign(camera,options);requestDraw();return;}
    const start=performance.now(), from={...camera};
    function step(t){
      const v=clamp((t-start)/duration,0,1),progress=1-Math.pow(1-v,3);
      for(const key in options) camera[key]=from[key]+(options[key]-from[key])*progress;
      requestDraw();
      if(v<1) flight=requestAnimationFrame(step);
    }
    flight=requestAnimationFrame(step);
  }
  function floorOffset(floor){
    return (floor-1)*2.92 + (floor<view.floor?0:floor===view.floor?2.45:5.15);
  }
  // Both wings meet at the terraces. The plan has a 29.4° change in direction.
  const wingC=Math.cos(14.7*rad),wingS=Math.sin(14.7*rad);
  function site(side,u,v,z){
    return [side*(.88+u*wingC-v*wingS), u*wingS+v*wingC-1.6,z];
  }
  function intervals(wing,floor){
    const a=planLayouts[layoutKey(wing,floor)];
    return a.ids.map((n,i)=>{
      const r=(a.cuts[i]-a.cuts[0])/(a.cuts.at(-1)-a.cuts[0]);
      const t=(a.cuts[i+1]-a.cuts[0])/(a.cuts.at(-1)-a.cuts[0]);
      return {u:42*(wing==="A"?1-t:r),end:42*(wing==="A"?1-r:t),
        key:wing+n+"-"+floor+"F"};
    });
  }
  function unitPoint(item){
    const segment=intervals(item.wing,item.floor).find(segment=>segment.key===item.key);
    return site(item.wing==="A"?-1:1, (segment.u+segment.end)/2,2.4,floorOffset(item.floor)+1.6);
  }
  function faceUnit(row){
    const [targetX,targetY,targetZ]=unitPoint(row);
    const angle=((camera.yaw%360)+540)%360-180;
    const reposition=Math.abs(angle)>66;
    moveCamera({targetX,targetY,targetZ,panX:0,panY:0,
      yaw:reposition?camera.yaw-angle+(row.wing==="B"?-19:19):camera.yaw},330);
  }
  function centerParking(item, entering=false){
    const [targetX,targetY]=spotCenter(item);
    const focus={targetX,targetY,targetZ:0,panX:0,panY:0};
    if(entering) Object.assign(camera,focus);
    else moveCamera(focus,235);
  }
  function zoomBy(step){
    cancelAnimationFrame(flight);
    const zoom=clamp(camera.zoom*step,.72,housing()?2.5:3.8);
    const focus=active();
    const [targetX,targetY,targetZ]=focus?
      (housing()?unitPoint(focus):[...spotCenter(focus),0]):[0,0,housing()?48:0];
    moveCamera({zoom,panX:0,panY:0,targetX,targetY,targetZ},210);
  }
  function drawProjector({c,w,h,cx,project,factor,scale,small}){
    const base=project(0,0,housing()?-1:-535);
    const x=base[0],y=base[1];
    const r=Math.min(w*.56,(housing()?63:855)*scale)*Math.min(1.5,camera.zoom);
    const ry=r*(housing() ? .236 : .212);
    if(!r) return;
    c.save();
    c.translate(x,y);
    c.scale(1,ry/r);
    const halo=c.createRadialGradient(0,0,0,0,0,r*1.68);
    halo.addColorStop(0,"#1586bf66");halo.addColorStop(.38,"#56cff95c");
    halo.addColorStop(.55,"#38bef940");halo.addColorStop(.69,"#efffff8a");halo.addColorStop(1,"#abdcfe00");
    c.fillStyle=halo;c.fillRect(-r*1.7,-r*1.7,r*3.4,r*3.4);
    c.save();
    c.rotate(camera.yaw*rad);
    const grid=r/14;
    for(let i=-21;i<=21;i++){
      const d=i*grid;
      const alpha=.36*(1-Math.abs(i)/22);
      const tint=`rgba(255,255,255,${alpha})`;
      stroke(c,[[d,-1.75*r],[d,1.75*r]],tint,1.1);
      stroke(c,[[-1.75*r,d],[1.75*r,d]],tint,1.1);
    }
    c.restore();
    function arc(radius,a,b,color,lw){
      c.beginPath();c.arc(0,0,r*radius,a,b);
      c.lineWidth=lw;c.strokeStyle=color;c.stroke();
    }
    for(const [f,line,wide] of [[1.08,"#3996c345",1.5],[1,"#feffff",2.5],[.93,"#0f83b34c",1.6],[.83,"#eaffffd9",2],[.74,"#f7ffffab",2]]){
      arc(f,0,TAU,line,wide);
    }
    c.save();
    c.rotate(camera.yaw*rad*.68);
    for(let i=0;i<144;i++){
      const t=i*TAU/144;
      const u=r*(i%12===0?1.071:1.028);
      stroke(c,[[r*.985*Math.cos(t),r*.985*Math.sin(t)],[u*Math.cos(t),u*Math.sin(t)]],
        i%12===0?"#268ab2a3":"#3279a650",i%12===0?2:1.15);
    }
    for(let i=0;i<5;i++){
      const a=i*TAU/5;
      arc(.935,a+.04,a+.54,i===1?"#058bc5c9":"#faffff",6);
      arc(.82,a+.52,a+.75,"#02a1d98c",5);
    }
    c.restore();
    c.restore();
    const aura=c.createLinearGradient(0,y-r*1.25,0,y);
    aura.addColorStop(0,"#d7fbff00");aura.addColorStop(.88,"#ccfaff6b");aura.addColorStop(1,"#ccfaff00");
    surface(c,[[x-.57*r,y],[x-.91*r,y-r*1.25],[x+.91*r,y-r*1.25],[x+.57*r,y]],aura);
    if(housing()){
      c.save();c.translate(x,y);c.scale(1,.19);
      const shade=c.createRadialGradient(0,0,0,0,0,r*.83);
      shade.addColorStop(0,"#17598099");shade.addColorStop(1,"#10577700");
      c.fillStyle=shade;c.fillRect(-r,-r,r*2,r*2);
      c.restore();
    }
  }
  function label(frame,where,text,options={}){
    const {c,w,h,small}=frame;
    const {key,solid=false,side=0,dy=0,accent=false}=options;
    if(where[0]<0 || where[0]>w || where[1]<0 || where[1]>h) return;
    c.save();
    const font=small?12:14;
    c.font=`600 ${font}px "Segoe UI","Microsoft JhengHei"`;
    const width=Math.ceil(c.measureText(text).width)+(small?18:26),height=small?25:31;
    const x=clamp(where[0]+(width*.5+(small?12:39))*side, $("rail").offsetWidth+width/2+4, w-width/2-3);
    const y=clamp(where[1]+dy, height/2+6, h-height/2-65);
    if(dy||side){
      stroke(c,[where,[where[0]+(x-where[0])*.34,y],[x,y]],"#f8ffffed",3);
      stroke(c,[where,[where[0]+(x-where[0])*.34,y],[x,y]],"#238cc8c7",1);
      c.fillStyle="#078bc8";c.strokeStyle="#fff";c.lineWidth=1.5;
      c.beginPath();c.arc(...where,3.5,0,TAU);c.fill();c.stroke();
    }
    const isDark=solid || accent;
    c.beginPath();c.roundRect(x-width/2,y-height/2,width,height,height/2);
    c.shadowColor="#18517d38";c.shadowBlur=12;c.shadowOffsetY=3;
    c.fillStyle=isDark?(accent?"#075580f5":"#096fb3f5"):"#f8fdfff5";c.fill();
    c.shadowColor="transparent";c.lineWidth=1;c.strokeStyle=isDark?"#ebffff":"#91c0dd";c.stroke();
    c.fillStyle=isDark?"#fff":"#1c4d72";c.textAlign="center";c.textBaseline="middle";c.fillText(text,x,y-.2);
    c.restore();
    if(key) targets.push({poly:[[x-width/2,y-height/2],[x+width/2,y-height/2],[x+width/2,y+height/2],[x-width/2,y+height/2]],
      label:text,key});
  }


  function towers(frame){
    const {c,project,factor:k,sa,ca,small}=frame;
    const sides=sa>=0?[-1,1]:[1,-1];
    const hoverKey=hover?.key;
    const roofs=[];
    for(const side of sides){
      const wing=side===1?"B":"A";
      const chosen=wing===view.wing;
      const point=(u,v,z)=>project(...site(side,u,v,z));
      const cuts=seq(43);
      function ripple(u,n){
        const a=Math.sin(u*Math.PI/14), b=Math.sin(u*Math.PI/7);
        const transition=n>24 && side<0 ? .45*Math.sin(u*Math.PI/10.5) : 0;
        return .88+1.56*a*a+.24*b*b + transition;
      }
      function path(outline,z){return outline.map(([u,v])=>point(u,v,z));}
      function rim(shape,base,top,roof,strokeColor,sideColors){
        const bottom=path(shape,base),upper=path(shape,top);
        for(let i=0;i<shape.length;i++){
          const j=(i+1)%shape.length;
          if(side*(bottom[j][0]-bottom[i][0])<0) continue;
          const shade=sideColors[i] || sideColors[0];
          surface(c,[bottom[i],bottom[j],upper[j],upper[i]],shade,strokeColor,.45);
        }
        surface(c,upper,roof,strokeColor,.78);
      }
      function block(u,v,a,b,base,top,colors){
        rim([[u,v],[a,v],[a,b],[u,b]],base,top,colors[0],"#e9fbffe8",colors.slice(1));
      }
      // Floors are drawn back to front. Every corner is projected from the same 3D coordinates.
      const podium=[[-.6,2],[1,3],[40.7,3],[43.2,1],[43.2,-16.8],[14,-16.8],[14,-11],[-.6,-11]];
      rim(podium,-.72,0,"#d4f1fb","#ffffff",["#5a9cbd","#4689ad","#5998b9","#5199be"]);
      const back=[[42,-15.2],[15,-15.2],[15,-9.6],[0,-9.6]];
      const blocks=[[0,0],[42,0],...back];
      const cameraFront = (point(42,0,0)[0]-point(0,0,0)[0])*side>0;
      for(let n=1;n<=29;n++){
        const selected=n===view.floor && chosen;
        const z=floorOffset(n),high=z+2.92;
        const homes=unitsAt(wing,n);
        const strips=intervals(wing,n);
        const owned=strips.find(f=>f.key===view.unit);
        const front=cuts.map(u=>[u,n<3 ? .72 : ripple(u,n)]);
        const contour=[...front,...back];
        const skylight=chosen?"#daeffb":"#d5ecf9";
        const windows=chosen?["#286d9b","#79bee0","#4084b0","#20547d","#63a3c7","#386a9b"]:
          ["#4e89aa","#8bc4df","#79adca","#447c9e","#89bbd0","#6399b6"];
        const faceFill=blend(c,point(0,0,z),point(42,0,z),windows);
        const ink=selected?"#0179ad":(chosen?"#164f79":"#376d91");
        const edgeColor=selected?"#a1f7ff":"#dff9ff";
        const plate=n<3?1.02:.27;
        const topEdge=path(contour,high);
        if(selected){
          c.save();c.shadowColor="#00baff";c.shadowBlur=18;
          const under=contour.map(([u,v])=>point(u*1.032-.6,v*1.09+.6,z-.18));
          surface(c,under,"#3de6ffbd","#40dcff",2.25);
          c.restore();
        }
        const nearOutline=path(blocks,z);
        for(let sideIndex=0;sideIndex<blocks.length;sideIndex++){
          const next=(sideIndex+1)%blocks.length;
          const [u1,v1]=blocks[sideIndex], [u2,v2]=blocks[next];
          const p=nearOutline[sideIndex],q=nearOutline[next];
          if((q[0]-p[0])*side<=0) continue;
          const wide=sideIndex===0;
          const a=point(u1,v1,high),b=point(u2,v2,high);
          const face=[p,q,b,a];
          const paint=wide?faceFill:blend(c,p,q,chosen?["#235376","#589abb","#306a97"]:["#3a799a","#84b1cc","#5991b0"]);
          surface(c,face,selected?"#19a9d5":n===1?"#265878":paint,ink,.42);
          if(homes.length && !wide){
            targets.push({poly:face,key:"level:"+wing+":"+n,label:wing+" 棟 · "+n+"F"});
          }
          const count=Math.max(1,Math.round(Math.hypot(u2-u1,v2-v1)/(n<3?2.4:1.65)));
          c.lineWidth=Math.max(.36,Math.min(k*.088,.92));
          c.strokeStyle=selected?"#e4ffffbf":"#e8f9ff9e";
          c.beginPath();
          for(let j=0;j<=count;j++){
            const t=j/count,u=u1+(u2-u1)*t, v=v1+(v2-v1)*t;
            c.moveTo(...point(u,v,z+.12));c.lineTo(...point(u,v,high-.13));
          }
          c.stroke();
          stroke(c,[point(u1,v1,high-.25),point(u2,v2,high-.25)],"#133c636b",Math.max(.5,k*.27));
          if(!wide){
            surface(c,[p,q,point(u2,v2,z+.24),point(u1,v1,z+.24)],"#a9d0e0",edgeColor,.5);
            if(sideIndex===1 || sideIndex===5){
              for(let j=0;j<=3;j++){
                const t=j/3;
                stroke(c,[point(u1,v1+(v2-v1)*t,z),point(u1,v1+(v2-v1)*t,high)],"#e3faffaa",.38*k);
              }
            }
          }
        }
        if(cameraFront){
          for(const band of strips){
            const unit=unitsById.get(band.key);
            const l=band.u, r=band.end;
            const pl=point(l,.18,z+.13),pr=point(r,.18,z+.13);
            const poly=[pl,pr,point(r,.18,high-.08),point(l,.18,high-.08)];
            if(!unit) continue;
            if(selected || band.key===hoverKey){
              const fill=band.key===view.unit?"#4cdcff":band.key===hoverKey?"#a2f4ffaf":"#4fd6f572";
              surface(c,poly,fill,"#e8ffff",.9);
              if(unit.color) surface(c,poly,rowColor(unit));
            }
            targets.push({key:band.key,label:unitTitle(unit)+" · "+unit.state,poly});
          }
          const railHeight=n<3?.26:1.12;
          const thinFront=path(front,z+plate),upperRail=path(front,z+railHeight),bottom=path(front,z);
          if(n>=3){
            const sheen=blend(c,bottom[0],bottom.at(-1),
              ["#edffff66","#6bb4d048","#cef1ff77","#bbdaed30","#a6e2ff8a","#78accc44","#eefaff76"]);
            surface(c,[...thinFront,...[...upperRail].reverse()],selected?"#24deff8c":sheen);
            stroke(c,upperRail,selected?"#c9ffff":"#ffffffa8",.7);
            stroke(c,path(front,z+.65),"#1557874a",.38);
          }
          const bandColor=blend(c,bottom[0],bottom.at(-1),["#dceef5","#f5fcff","#aad4eb","#f8fdff","#add6ed","#faffff","#b4def5"]);
          surface(c,[...bottom,...[...thinFront].reverse()],selected?"#c6ffff":bandColor);
          stroke(c,bottom,selected?"#00b8fa":"#326f9278",selected?1.8:.59);
          stroke(c,thinFront,"#f2fdffed",Math.max(.6,k*.105));
          if(n>=3){
            for(let j=0;j<=6;j++){
              const pos=j*7;
              stroke(c,[point(pos,.09,z+.19),point(pos,.09,high-.12)],"#153e604a",k*.18);
            }
          }
          if(owned && selected){
            const mark=[point(owned.u,.1,high),point(owned.end,.1,high),
              point(owned.end,ripple(owned.end,n),z+.12),point(owned.u,ripple(owned.u,n),z+.12)];
            c.save();c.shadowBlur=13;c.shadowColor="#2dbdff";
            surface(c,mark,"#f8feff28","#fff",1.8);
            c.restore();
          }
        }
        if(n===2 || n===29 || n===view.floor || n===view.floor-1) {
          surface(c,topEdge,selected?"#75efff":skylight,selected?"#fff":"#e6f9ff",.8);
          if(selected){
            stroke(c,topEdge,"#16bfff",1.6);
            stroke(c,path(front,high+.06),"#f4ffff",1.4);
          }
        }
      }
      const roof=floorOffset(29)+2.92;
      const roofShape=[[.5,.52],[41.8,.52],[41.8,-15.25],[15,-15.25],[15,-9.6],[.5,-9.6]];
      rim(roofShape,roof+.03,roof+.42,"#c7e6f5","#fff",["#c8dff0","#8cbcd9","#659db6","#ecf6ff"]);
      block(16,-4.5,35,-12.8,roof+.4,roof+2.8,["#ecf8fb","#699bb5","#4884a5","#91bbd2","#548da8"]);
      const dome=seq(43).map(i=>[25+11.5*Math.cos(i/42*TAU),-5.2+3.8*Math.sin(i/42*TAU)]);
      rim(dome,roof+.44,roof+2.17,"#d1e9f5","#e6fbff",["#316f91"]);
      const top=roof+5.5;
      const canopy=(u,v)=>point(u,v,top+.02*u);
      for(const u of [.9,9.9,17.9,25.9,33.9,41.9]){
        const v=u<15?-9.4:-14.6;
        stroke(c,[point(u,v,roof+.22),canopy(u,v),canopy(u,.45)],"#70a0bc",Math.max(1.1,k*.44));
        stroke(c,[canopy(u,v),canopy(u,.45)],"#faffff",Math.max(1,k*.36));
      }
      for(const u of [.9,41.9]){
        stroke(c,[point(u,.46,roof+.22),canopy(u,.46)],"#f1fdff",Math.max(1,k*.68));
      }
      const beam=[[.9,.45],[41.9,.45],[41.9,-14.6],[15,-14.6],[15,-9.4],[.9,-9.4],[.9,.45]];
      stroke(c,beam.map(([x,v])=>point(x,v,top+.02*x-.29)),"#6dabc9",k*.6);
      stroke(c,beam.map(([x,v])=>canopy(x,v)),"#faffff",k*.56);
      const pin=point(23,-6,top+.5);
      roofs.push({pin,wing,chosen});
      if(hoverKey==="wing:"+wing) stroke(c,[point(.15,0,.1),canopy(.15,.1)],"#38d5ff",3);
    }
    if(Math.abs(sa)<.8 && ca>0){
      stroke(c,[project(0,0,0),project(0,0,95)],"#3e7c9f",k*.92);
      stroke(c,[project(-.26,.46,0),project(-.26,.46,95)],"#ecfbff",k*.63);
      stroke(c,[project(.44,.5,0),project(.44,.5,95)],"#c5e6f5",k*.53);
    }
    for(const roof of roofs) {
      const nearEachOther = Math.abs(roofs[0].pin[0]-roofs[1].pin[0])<77;
      const shift = roof.wing==="A"?-1:1;
      label(frame,roof.pin,roof.wing+" 棟",{solid:roof.chosen,dy:small?-22:-28,
        side:nearEachOther?shift:0,key:"wing:"+roof.wing});
    }
    const row=active();
    if(!row) return;
    const xyz=unitPoint(row);
    const anchor=ca>.2?project(...xyz):project(...site(view.wing==="A"?-1:1,26,-15.3,xyz[2]));
    label(frame,anchor,`${row.house} · ${row.floor}F`,{side:anchor[0]>frame.cx?1:-1,dy:small?-20:-33,accent:true,key:row.key});
  }


  const garageOutline=[[80,216],[410,216],[410,186],[910,186],[990,210],[1163,307],[1126,374],
    [1570,622],[1192,1294],[282,783],[366,634],[295,541],[295,474],[80,474]];
  const slabShift={1:[.52,-3.4],2:[0,0],3:[-12.2,-5.5]};
  function paperPoint(floor,x,y){
    const [dx,dy]=slabShift[floor];
    return [x-dx-827,y-dy-654];
  }
  function spotCenter(item){
    return paperPoint(item.floor,...item.rect);
  }
  function garage(frame){
    const {c,project,factor:k,small,w,h,sa,ca,sp}=frame;
    const floor=view.garage;
    const selected=active();
    const cornerPoints=(s,z=0)=>garageOutline.map(([x,y])=>project(x-827,y-654,z+s));
    const ground=cornerPoints(-311);
    c.save();
    c.shadowBlur=34;c.shadowOffsetY=26;c.shadowColor="#225e8d55";
    surface(c,ground,"#5ebfe850","#edfaff",1);
    c.restore();
    function deck(level,z,isMain){
      const [dx,dy]=slabShift[level];
      const screen=(x,y,height=0)=>project(x-827-dx,y-654-dy,z+height);
      const corners=cornerPoints(z),points=cornerPoints(z-(isMain?24:13));
      const roof=isMain?["#fafeff","#d6f2ff","#c2e6fb"]:["#dff8ffab","#81cce893","#abddfccc"];
      for(let i=0;i<points.length;i++){
        const j=(i+1)%points.length;
        if(corners[j][0]>=corners[i][0]) continue;
        const tint=(Math.abs(corners[j][1]-corners[i][1])>Math.abs(corners[j][0]-corners[i][0])*.44);
        surface(c,[corners[i],corners[j],points[j],points[i]],tint?"#4f9abdcb":"#75c2e9d9","#e5fbff",.97);
      }
      const floorFill=blend(c,corners[1],corners[8],roof);
      surface(c,corners,floorFill,"#f7ffff",1.8);
      const im=planImage("B"+level);
      if(im.complete && im.naturalWidth){
        c.save();trace(c,corners);c.clip();
        const [x,y]=screen(0,0);
        c.transform(ca*k,sa*sp*k,-sa*k,ca*sp*k,x,y);
        c.globalCompositeOperation="multiply";c.globalAlpha=isMain ? .56 : .18;
        c.drawImage(im,0,0,1850,im.naturalHeight);
        c.restore();
      }
      if(!isMain) {
        targets.push({poly:corners,key:"garage:"+level,label:"B"+level+" 車位表"});
        return;
      }
      const spots=parkingAt(level);
      const focus=spots.find(s=>s.key===hover?.key);
      for(const item of spots){
        const [x,y,width,length,rotation]=item.rect;
        const angle=rotation*rad,cos=Math.cos(angle),sin=Math.sin(angle);
        const isActive=selected===item, pointed=focus===item;
        const lengthHalf=length/2-1.4, widthHalf=width/2-1.1;
        const corner=(i,j,height=0)=>screen(x+cos*lengthHalf*i-sin*widthHalf*j, y+sin*lengthHalf*i+cos*widthHalf*j,height);
        const top=isActive?17:pointed?9:2;
        const cornersAt=height=>[corner(-1,-1,height),corner(1,-1,height),corner(1,1,height),corner(-1,1,height)];
        const footprint=cornersAt(0),face=cornersAt(top);
        const valid=isVisible(item);
        const color=valid?(item.color?rowColor(item):item.state==="待核對"?"#f5c36d80":"#fafefed9"):"#aac8da5c";
        if(pointed || isActive){
          c.save();
          c.shadowBlur=15;c.shadowColor="#0494fb";
          surface(c,footprint,"#008fdeaf","#0098ef",1.9);
          c.restore();
          for(let j=0;j<4;j++){
            const n=(j+1)%4;
            surface(c,[footprint[j],footprint[n],face[n],face[j]],"#418ebf8c");
          }
        }
        surface(c,face,isActive?"#0c75b9":color,(isActive||pointed)?"#0379b0":"#447f9c8c",isActive?1.6:.55);
        if(valid){
          const detailScale=Math.min(k*25*sp, k*(item.label.length>3?21:24));
          if(detailScale>=7.7 || isActive || pointed) {
            const [tx,ty]=screen(x,y,top);
            const direction=Math.atan2((sa*cos+ca*sin)*sp,ca*cos-sa*sin);
            c.save();c.translate(tx,ty);c.rotate(direction+(Math.abs(direction)>Math.PI*.5?Math.PI:0));
            c.fillStyle=isActive?"white":"#123c59";
            c.font=`${isActive?700:600} ${clamp(detailScale,8,15)}px "Segoe UI"`;
            c.textBaseline="middle";c.textAlign="center";c.fillText(item.label,0,-.25);
            c.restore();
          }
          targets.push({poly:footprint,key:item.key,label:item.key+" · "+item.state});
          if(isActive || pointed) targets.push({poly:face,key:item.key,label:item.key+" · "+item.state});
        }
      }
      // Lift the perimeter and service core above the plan, leaving the car bays fully legible.
      for(const [u,v] of [[304,468],[414,199],[910,197],[1153,311],[1558,624],[1187,1280],
        [295,779],[372,633],[863,351],[963,405],[770,391],[656,515],[1108,632],[1303,748],
        [1322,562],[1003,578],[640,451],[887,640],[1097,758],[471,561]]){
        const xx=u+dx,yy=v+dy;
        const pillar=[[xx-6,yy-6],[xx+6,yy-6],[xx+6,yy+6],[xx-6,yy+6]];
        const high=pillar.map(([a,b])=>screen(a,b,33));
        const low=pillar.map(([a,b])=>screen(a,b,0));
        for(let i=0;i<4;i++){
          const j=(i+1)%4;
          if(high[j][0]<high[i][0]) surface(c,[high[i],high[j],low[j],low[i]],i%2?"#579cbb":"#88c4dd","#ffffffaf",.6);
        }
        surface(c,high,"#e7fbff","#428ab0",.6);
      }
      stroke(c,[...corners,corners[0]],"#239cd5aa",1);
      if(selected){
        const [x,y]=selected.rect;
        const pos=screen(x,y,19);
        const ys=corners.map(p=>p[1]);
        const top=Math.min(...ys),bottom=Math.max(...ys);
        const above=pos[1]<(top+bottom)/2;
        const line=Math.min(22*k,9)*(above?-1:1);
        pos[1]+=line;
        let dy=above ? top-pos[1]-(small?21:31) : bottom-pos[1]+(small?21:30);
        if(camera.zoom>1.15) dy=pos[1]>h*.44?52:-52;
        label(frame,pos,selected.key,{key:selected.key,accent:true,dy});
      }
    }
    const under=[1,2,3].filter(n=>n!==floor);
    deck(under[1],-286,false);
    deck(under[0],-145,false);
    deck(floor,0,true);
  }
  function findTarget(x,y){
    for(let i=targets.length-1;i>=0;i--){
      if(inPolygon(x,y,targets[i].poly)) return targets[i];
    }
    return null;
  }
  function selectTarget(key){
    if(key.startsWith("wing:")){
      const wing=key.split(":")[1];
      if(wing!==view.wing) changeFloor(view.floor,wing==="A"?-1:1,wing);
    }else if(key.startsWith("garage:")){
      const level=Number(key.split(":")[1]);
      changeFloor(level,level-view.garage);
    }else if(key.startsWith("level:")){
      const [,wing,n]=key.split(":");
      changeFloor(Number(n),Number(n)-view.floor,wing);
    }else pick(key);
  }
  function bindOrbit(){
    let grip=null;
    const hint=$("pointHint");
    function hide(){
      hint.hidden=true;stage.classList.remove("hit");
      if(hover){hover=null;requestDraw();}
    }
    function updateHit(e){
      const hit=findTarget(e.offsetX,e.offsetY);
      if(hover?.key!==hit?.key){hover=hit;requestDraw();}
      stage.classList.toggle("hit",!!hit);
      if(!hit){hint.hidden=true;return;}
      hint.textContent=hit.label;
      hint.hidden=false;
      hint.style.top=clamp(e.offsetY-45,7,stage.clientHeight-41)+"px";
      hint.style.left=clamp(e.offsetX+15,8,stage.clientWidth-hint.offsetWidth-8)+"px";
    }
    stage.addEventListener("pointerdown",e=>{
      if(!e.isPrimary || (e.button!==0 && e.button!==2)) return;
      cancelAnimationFrame(flight);
      grip={x:e.clientX,y:e.clientY,id:e.pointerId,key:findTarget(e.offsetX,e.offsetY)?.key,drag:false,
        yaw:camera.yaw,pitch:camera.pitch,panX:camera.panX,panY:camera.panY,shift:e.shiftKey || e.button===2};
      stage.setPointerCapture(e.pointerId);
      hide();
    });
    stage.addEventListener("pointermove",e=>{
      if(!grip){if(e.pointerType!=="touch") updateHit(e);return;}
      if(e.pointerId!==grip.id) return;
      const dx=e.clientX-grip.x,dy=e.clientY-grip.y;
      if(!grip.drag && Math.hypot(dx,dy)<4) return;
      stage.classList.add("drag");
      grip.drag=true;
      if(grip.shift){
        camera.panX=clamp(grip.panX+dx,-stage.clientWidth*.8,stage.clientWidth*.8);
        camera.panY=clamp(grip.panY+dy,-stage.clientHeight*.82,stage.clientHeight*.82);
      }else{
        camera.yaw=grip.yaw-dx*285/stage.clientWidth;
        camera.pitch=clamp(grip.pitch+dy*90/stage.clientHeight,housing()?3:17,housing()?68:89);
      }
      requestDraw();
    });
    function end(e){
      if(!grip || grip.id!==e.pointerId) return;
      if(e.type==="pointerup" && !grip.drag && Math.hypot(e.clientX-grip.x,e.clientY-grip.y)>5) {
        grip.drag=true;
        if(!grip.shift){
          camera.yaw=grip.yaw-(e.clientX-grip.x)*285/stage.clientWidth;
          camera.pitch=clamp(grip.pitch+(e.clientY-grip.y)*90/stage.clientHeight,housing()?3:17,housing()?68:89);
        }
        requestDraw();
      }
      const g=grip;
      grip=null;stage.classList.remove("drag");
      if(e.type==="pointerup" && !g.drag && g.key) selectTarget(g.key);
    }
    stage.addEventListener("pointerup",end);
    stage.addEventListener("pointercancel",end);
    stage.addEventListener("lostpointercapture",end);
    stage.addEventListener("pointerleave",hide);
    stage.addEventListener("contextmenu",e=>e.preventDefault());
    stage.addEventListener("wheel",e=>{
      if(e.ctrlKey || e.deltaY===0 || handheld.matches) return;
      e.preventDefault(); zoomBy(e.deltaY<0?1.18:1/1.18);
    },{passive:false});
    all("[data-camera]").forEach(b=>b.onclick=()=>{
      const cmd=b.dataset.camera;
      if(cmd==="home"){resetCamera();return;}
      if(cmd==="out"||cmd==="in"){zoomBy(cmd==="in"?1.32:1/1.32);return;}
      moveCamera({yaw:camera.yaw+(cmd==="left"?35:-35)},370);
    });
  }
  let resizeObserver;
  function dispose(){
    if(disposed) return;
    disposed=true;
    lifetime.abort();
    resizeObserver?.disconnect();
    cancelAnimationFrame(flight);
    cancelAnimationFrame(renderId);
    for (const image of images.values()) image.onload=null;
    images.clear();
    targets.length=0;
    root.replaceChildren();
  }
  dialog.addEventListener("close",dispose,{once:true});
  try {
    bindEvents();
    bindOrbit();
    resetCamera();
    renderPage();
    revealModel();
    shakeIn(1,true);
    resizeObserver=new ResizeObserver(()=>{
      requestDraw();paintPlan();
      const rail=$("levels"),row=rail.querySelector('[aria-pressed="true"]');
      if(row) rail.scrollTop=row.offsetTop-rail.offsetTop-(rail.clientHeight-row.offsetHeight)/2;
    });
    resizeObserver.observe(stage);
    resizeObserver.observe($("plan"));
  } catch(error) {
    dispose();
    throw error;
  }
}