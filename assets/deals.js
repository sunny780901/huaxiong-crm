// 完整來客登記、成交編輯、房車圖面與 API 共用。每種資產仍只用原本的一欄。
function hxDealParts_(value, car) {
  let level = '';
  const text = String(value == null ? '' : value).normalize('NFKC').trim().toUpperCase()
    .replace(/[–—]/g,'-').replace(/\s*([-/#])\s*/g,'$1').replace(/(\d)\s+(樓|F)\b/g,'$1$2')
    .replace(/(B[123]F?)\s+(?=\d)/g, car ? '$1-' : '$1 ')
    .replace(/(\d(?:F|樓|[A-Z])?)\s+(?=[AB]\d)/g,'$1+');
  const chunks = text.split(car ? /[+,、;|\s]+/ : /[+,、;|\r\n]+/).map(s=>s.trim()).filter(Boolean);
  return chunks.map(function(raw) {
    if (!car) {
      const m = raw.match(/^([A-Z])\s*(\d{1,2})[/-](\d{1,2})\s*(?:F|樓)?$/);
      const key = m ? m[1] + Number(m[2]) + '-' + Number(m[3]) + 'F' : '';
      return {raw:raw, key:key, valid:/^[AB][123567]-(?:[2-9]|[12]\d)F$/.test(key)};
    }
    const m = raw.match(/^(?:(B[123])F?[-/]?)?#?(\d{1,4})([A-Z]?)$/);
    if (!m) return {raw:raw,key:'',valid:false};
    if (m[1]) level = m[1];
    const code = String(Number(m[2])) + m[3];
    return {raw:raw,key:(level ? level + '-' : '') + code,valid:Number(m[2]) > 0};
  });
}
function hxDealKeys_(value, car) {
  return Array.from(new Set(hxDealParts_(value,car).map(p=>p.key).filter(Boolean)));
}
function hxDealSame_(a,b,car) {
  return a===b || (!!car && (!a.includes('-') || !b.includes('-')) && a.split('-').pop()===b.split('-').pop());
}
function hxDealProblem_(parts, car) {
  const name = car ? '車位' : '戶別', max = car ? 4 : 3;
  if (parts.length > max) return car ? '每筆最多登記 4 個車位。' : '每筆最多登記 3 戶。';
  if (parts.some(p=>!p.valid)) return car ? '請填車位編號，例如 B2-171 或 B2F#171。' : '請填戶別及樓層，例如 B6/12 或 B6-12F。';
  for (let i=1;i<parts.length;i++) {
    if (parts.slice(0,i).some(p=>hxDealSame_(p.key,parts[i].key,car))) return name+' '+parts[i].key+' 重複，請只填一次。';
  }
  return '';
}
function hxDealCount_(value) {
  return hxDealKeys_(value,false).length;
}

(function(){
  const groups = [
    {field:'成交戶別', title:'成交戶別', short:'第', max:3, car:false, example:['B6/12','B7/12','A1/10']},
    {field:'車位編號', title:'車位編號', short:'車位 ', max:4, car:true, example:['B2-171','B2-172','B2-173','B1-275']}
  ];
  const state = new WeakMap();
  function elem(tag, cls, text) {
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text) el.textContent=text;
    return el;
  }
  function readGroup(g) {
    const values=g.inputs.map(x=>x.value.trim());
    const parts=hxDealParts_(values.filter(Boolean).join('+'),g.car);
    const unchanged=values.every((v,i)=>v===g.before[i]);
    const error=unchanged ? '' : (values.some(s=>s && !hxDealParts_(s,g.car).length) ? '請填寫有效的'+g.title+'。' : hxDealProblem_(parts,g.car));
    const saved=unchanged ? g.raw : parts.map(p=>p.key).join(g.car?',':'+');
    return {parts,error,saved,unchanged};
  }
  function update(g) {
    const result=readGroup(g), n=result.parts.length;
    g.badge.textContent=n+' / '+g.max+(g.car?' 位':' 戶');
    g.hint.textContent=result.unchanged&&g.legacy ? '已保留舊寫法。修改時請按格填寫。' : result.error;
    g.hint.hidden=!g.hint.textContent;
    g.root.classList.toggle('hx-invalid',!!result.error);
    return result;
  }
  function mount(form, row) {
    if (!form || !form.elements['成交戶別']) return;
    if(!state.has(form)){
      const list=groups.map(spec=>{
        const first=form.elements[spec.field], root=first.parentElement;
        const g={...spec,root,inputs:[],badge:elem('span','hx-asset-count'),hint:elem('p','hx-asset-error')};
        g.mustFill=first.required;
        first.required=false;
        root.classList.add('hx-assets');
        const top=elem('div','hx-asset-title'), boxes=elem('div','hx-asset-grid '+(g.car?'hx-cars':'hx-homes'));
        top.append(elem('b','',g.title),g.badge);
        g.hint.setAttribute('role','status');
        for(let i=0;i<g.max;i++){
          const cell=elem('label','hx-asset-cell'),input=i ? first.cloneNode(false) : first;
          const label=g.car ? '車位 '+(i+1) : '第 '+(i+1)+' 戶';
          if(i) {input.removeAttribute('name');input.removeAttribute('id')}
          input.removeAttribute('value');
          input.placeholder=g.example[i];
          input.setAttribute('aria-label',g.car?label:'成交戶別 '+(i+1));
          input.autocomplete='off'; input.spellcheck=false; input.autocapitalize='characters';
          input.addEventListener('input',()=>{g.hint.hidden=true;g.root.classList.remove('hx-invalid');g.badge.textContent=readGroup(g).parts.length+' / '+g.max+(g.car?' 位':' 戶')});
          input.addEventListener('change',()=>update(g));
          cell.append(elem('span','',label),input);
          g.inputs.push(input); boxes.append(cell);
        }
        root.replaceChildren(top,boxes,g.hint);
        if(g.car)root.append(elem('p','hx-asset-note','其餘可留空。整筆共用一個總價、簽約日與拆款進度。'));
        return g;
      });
      state.set(form,list);
    }
    for(const g of state.get(form)){
      g.status=row?.成交狀態;
      g.raw=String(row?.[g.field]??'').trim();
      const parts=hxDealParts_(g.raw,g.car);
      g.legacy=!!g.raw&&(!parts.length||!!hxDealProblem_(parts,g.car));
      const values=g.legacy ? [g.raw] : parts.map(p=>p.key);
      g.before=g.inputs.map((input,i)=>input.value=values[i]||'');
      update(g);
    }
  }
  function collect(form,data) {
    if(!state.has(form)){alert('成交欄位尚未載入，請重新開啟後再儲存。');return false}
    for(const g of state.get(form)){
      const r=update(g);
      const error=r.error || ((g.mustFill||(!g.car && data.成交狀態==='正式成交' && (!form.elements.id?.value||g.raw||g.status!=='正式成交')))&&!r.saved ? '正式成交至少需填 1 戶。' : '');
      if(error) {
        g.hint.hidden=false; g.hint.textContent=error;g.root.classList.add('hx-invalid');
        const input=g.inputs.find(x=>x.value&&hxDealParts_(x.value,g.car).some(p=>!p.valid))||g.inputs[0];
        input.focus();g.root.scrollIntoView({block:'center'});return false;
      }
      data[g.field]=r.saved;
    }
    return true;
  }
  function search(row) {
    const houses=hxDealKeys_(row.成交戶別,false), lots=hxDealKeys_(row.車位編號,true);
    return [row.成交戶別,row.車位編號,...houses,...lots,...houses.map(s=>s.replace('-','/').replace(/F$/,'')),...lots.map(s=>s.replace('-','F#'))].join(' ');
  }
  function overlap(a,b,car) {
    const keys=hxDealKeys_(b,car);
    return hxDealKeys_(a,car).find(k=>keys.some(v=>hxDealSame_(k,v,car)))||'';
  }
  window.HXDeals={mount,collect,search,overlap,count:hxDealCount_,keys:hxDealKeys_};
  document.addEventListener('DOMContentLoaded',()=>mount(document.getElementById('customer-form-element'),{}),{once:true});
})();
