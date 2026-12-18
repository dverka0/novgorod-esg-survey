// ????????????? ????
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'auto';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const buttons = document.querySelectorAll('.theme-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    });
  });
}

// ????????? ???????????????? ?????? (??? ????????????? ? ????????)
let currentStep = 'startup';
let userData = { name: '', inn: '', agreed: false };

function esc(s){return String(s??'').replace(/[&<>"']/g,function(c){return c==='&'?'&amp;':c==='<'?'&lt;':c==='>'?'&gt;':c===""?'&quot;':'&#39;';});}

function v(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function startScreen() {
  const appContainer = document.getElementById('app');
  appContainer.innerHTML = `
    <div class="startup-form">
      <h1>???????? ??? ???????????????? ???????????? ???????</h1>
      <p class="mut">?? 3?5 ????? ?? ???????, ????? ???? ????????? ??? ????????, ? ??????? ??????? ESG-???????. ?????? ??????????? ?????? ? ????? ?????? ? ???.</p>
      <div class="field">
        <label for="fio">???? ???</label>
        <input type="text" id="fio" autocomplete="name" maxlength="150" value="${esc(userData.name)}">
      </div>
      <div class="field">
        <label for="inn">??? ??????????? (?? ? ??????????? ? ???? ???)</label>
        <input type="text" id="inn" inputmode="numeric" maxlength="12" placeholder="10 или 12 цифр" value="${esc(userData.inn)}">
      </div>
      <details>
        <summary>????? ???????? ?? ????????? ???????????? ??????</summary>
        <p class="mut">? ??? ???????? [???????????? ? ????? ?????????] ?? ????, ??????, ???????? ? ????????????? ????? ?????, ??? ? ??????? ????????? ? ????? [???? ????????????]. ???????? ????????? ?? [????] ? ????? ???? ???????? ?????????? ?? ?????? [???????].</p>
      </details>
      <div class="field">
        <label><input type="checkbox" id="agr" ${userData.agreed ? 'checked' : ''}> ??? ???????? ?? ????????? ???????????? ??????</label>
      </div>
      <div class="miss" id="err" role="alert" hidden></div>
      <div class="actions">
        <button type="button" id="btn-start" onclick="begin()">?????? ?????</button>
      </div>
    </div>`;
}

function begin() {
  const name = (v("fio") || document.getElementById("fio")?.value || "").trim();
  const inn = v('inn').trim();
  const agreed = !!document.getElementById('agr')?.checked;
  const errEl = document.getElementById('err');
  const msg = !name
    ? '??????? ???.'
    : !/^\d{10}|\d{12}$/.test(inn)
      ? '??? ?????? ???????? ?? 10 ??? 12 ????.'
      : !agreed
        ? '??? ???????? ?????? ????? ??????.'
        : '';
  if (msg) {
    if (errEl) {
      errEl.textContent = msg;
      errEl.hidden = false;
    }
    return;
  }
  if (errEl) errEl.hidden = true;
  userData = { name, inn, agreed };
  U = { name, inn, agreed };
  currentStep = 'questions';
  render();
  window.scrollTo(0, 0);
}

function filt(type, btn) {
  document.querySelectorAll('.chips .chip').forEach(c => c.classList.remove('on'));
  if (btn) btn.classList.add('on');
  const target = (type || '').trim();
  document.querySelectorAll('#hits .mc').forEach(cardEl => {
    const dt = (cardEl.getAttribute('data-t') || '').trim();
    if (!target || dt === target) {
      cardEl.style.removeProperty('display');
    } else {
      cardEl.style.setProperty('display', 'none', 'important');
    }
  });
}

function copy() {
  const ta = document.getElementById('pl');
  if (!ta) return;
  ta.select();
  navigator.clipboard?.writeText(ta.value).catch(() => {});
}

function restart() {
  if (typeof A === 'object' && A) {
    Object.keys(A).forEach(k => delete A[k]);
  }
  cur = 'status';
  currentStep = 'startup';
  render();
  window.scrollTo(0, 0);
}

function send(hit, s24, lvl, bl) {
  if (typeof SHEET_URL === 'undefined' || !SHEET_URL) return;
  const payload = {
    userData,
    summary: {
      matchedMeasuresCount: Array.isArray(hit) ? hit.length : 0,
      measures: Array.isArray(hit) ? hit.map(m => m.name) : [],
      esgScore24: s24,
      esgLevel: lvl,
      esgBlocks: bl
    }
  };
  fetch(SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  }).catch(err => console.error('?????? ????????:', err));
}

const L=(typeof D!=="undefined"&&D.labels)||[],M=(typeof D!=="undefined"&&D.m)||[];
function esc(s){return String(s??'').replace(/[&<>"']/g,function(c){return c==='&'?'&amp;':c==='<'?'&lt;':c==='>'?'&gt;':c===""?'&quot;':'&#39;';});}
const rel=(f,s)=>M.some(m=>m.f[s]&&m.f[f]);
const has=(a,k)=>(a.ind||[]).includes(k);

const st=a=>+a.status;
const yn=()=>[['y','Да'],['n','Нет']];
const sc=()=>[['2','Да'],['1','Частично'],['0','Нет']];
const catO=a=>[['14','Женщина, воспитывающая детей'],['16','Участник СВО'],['17','Доход семьи ниже прожиточного минимума'],['18','Студент'],['19','Получатель социального контракта или субсидии центра занятости'],['21','Безработный, состою на учёте в центре занятости']].filter(x=>rel(+x[0],st(a)));
const ageO=a=>[rel(13,st(a))&&['13','До 25 лет'],['mid','От 26 до 59 лет'],rel(15,st(a))&&['15','60 лет и старше']].filter(Boolean);
const emp=a=>a.emp==='y';
const E=(id,b,t,rec,show)=>({id,b,esg:1,t:typeof t==='function'?t:()=>t,type:'one',o:sc,rec,show:a=>a.status!=='3'&&(!show||show(a))});
const Q=[
{id:'status',b:'О бизнесе',t:()=>'В каком статусе вы ведёте или планируете вести деятельность?',type:'one',o:()=>[['0','Самозанятый (налог на профессиональный доход)'],['1','Индивидуальный предприниматель (ИП)'],['2','ООО или другое юридическое лицо'],['3','Пока без статуса, только планирую открыть дело']]},
{id:'stage',b:'О бизнесе',t:()=>'Когда вы начали деятельность?',type:'one',show:a=>a.status!=='3',o:()=>[['new','Менее 2 лет назад'],['old','2 года назад и раньше']]},
{id:'ind',b:'О бизнесе',t:a=>a.status==='3'?'Чем планируете заниматься? Можно выбрать несколько.':'Чем занимается ваш бизнес? Можно выбрать несколько.',type:'multi',o:a=>[['6','Обрабатывающее производство'],['7','Сельское хозяйство, АПК'],['8','Туризм'],['9','IT, наука, высокие технологии'],['11','Народные промыслы, ремёсла, креатив'],['trade','Торговля'],['other','Другое']].filter(x=>isNaN(x[0])||rel(+x[0],st(a)))},
{id:'trade',b:'О бизнесе',t:()=>'Ведёте ли вы выездную торговлю в отдалённых населённых пунктах?',type:'one',show:a=>has(a,'trade')&&rel(20,st(a)),o:yn},
{id:'export',b:'О бизнесе',t:a=>a.status==='3'?'Планируете ли вы экспортную деятельность?':'Ведёте ли вы экспортную деятельность?',type:'one',show:a=>rel(10,st(a)),o:yn},
{id:'social',b:'О бизнесе',t:()=>'Включены ли вы в реестр социальных предприятий?',type:'one',show:a=>a.status!=='3'&&rel(12,st(a)),o:yn},
{id:'age',b:'О владельце',t:a=>a.status==='2'?'Возраст руководителя или учредителя':'Ваш возраст',type:'one',show:a=>rel(13,st(a))||rel(15,st(a)),o:ageO},
{id:'cats',b:'О владельце',t:()=>'Относитесь ли вы к одной из категорий? Можно выбрать несколько.',type:'multi',show:a=>catO(a).length>0,o:a=>catO(a).concat([['none','Ничего из перечисленного']])},
{id:'emp',b:'Уточнение',t:()=>'Есть ли у вас наёмные сотрудники, кроме вас?',type:'one',show:a=>a.status==='1'||a.status==='2',o:yn},
{id:'haz',b:'Уточнение',t:()=>'Образуются ли у вас опасные отходы (ртутные лампы, батарейки, масла, медицинские или химические отходы)?',type:'one',show:a=>a.status!=='3',o:yn},
E('e1','Экология','Ведёте ли вы учёт потребления энергии и воды хотя бы примерно?','Раз в месяц фиксируйте показания счётчиков в простой таблице: без учёта непонятно, где можно экономить.'),
E('e2','Экология','Есть ли у вас простые меры экономии ресурсов (LED-лампы, отключение техники, датчики, режим экономии)?','Начните с недорогого: LED-освещение, отключение техники на ночь, датчики движения, экономичный режим оборудования.'),
E('e3','Экология','Разделяете ли вы или сдаёте ли на переработку хотя бы часть отходов (макулатура, пластик, батарейки)?','Организуйте раздельный сбор макулатуры и пластика и договоритесь с пунктом приёма или региональным оператором.'),
E('e4','Экология','Соблюдаете ли вы требования по обращению с опасными отходами?','Опасные отходы передавайте только организациям с лицензией по договору и ведите их учёт.',null,a=>a.haz==='y'),
E('e5','Кадры и социальная сфера','Оформлены ли трудовые отношения с сотрудниками официально?','Оформите трудовые договоры со всеми работниками: это защищает обе стороны и часто нужно для мер поддержки.',a=>emp(a)),
E('e6','Кадры и социальная сфера','Проводите ли вы обучение или инструктаж сотрудников хотя бы несколько раз в год?','Проводите инструктаж и обучение сотрудников минимум раз в квартал и фиксируйте это в журнале.',a=>emp(a)),
E('e7','Кадры и социальная сфера','Есть ли у вас базовые меры безопасности труда и профилактики травматизма?','Назначьте ответственного за охрану труда, проведите вводный инструктаж и заведите журнал инструктажей.',a=>emp(a)),
E('e8','Кадры и социальная сфера',a=>emp(a)?'Поддерживаете ли вы сотрудников или местное сообщество (гибкий график, помощь в сложных ситуациях, благотворительность, стажировки)?':'Поддерживаете ли вы местное сообщество (благотворительность, стажировки, местные акции и поставщики)?','Выберите одну посильную форму поддержки: гибкий график, помощь в сложной ситуации, стажировку студентов, участие в местных акциях.'),
E('e9','Управление','Есть ли у компании понятные цели на год и понимание, за счёт чего они будут достигнуты?','Сформулируйте 2–3 цели на год с цифрами (выручка, клиенты) и запишите шаги для каждой.'),
E('e10','Управление','Ведёте ли вы регулярный финансовый учёт и разделяете ли личные и бизнес-средства?','Откройте отдельный расчётный счёт для бизнеса и регулярно записывайте доходы и расходы.'),
E('e11','Управление','Работаете ли вы с поставщиками и клиентами по прозрачным договорам?','Работайте по письменным договорам с чёткими сроками и оплатой, в том числе с постоянными партнёрами.'),
E('e12','Управление','Понимаете ли вы ключевые риски бизнеса (налоги, кадры, поставки, спрос) и что с ними делать?','Составьте короткую карту рисков (налоги, кадры, поставки, спрос) и по каждому запишите, что будете делать.')
];
let A={},cur='status';
const vis=q=>!q.show||q.show(A);
function purge(){Q.forEach(q=>{if(!vis(q)){delete A[q.id];return}
 const ok=q.o(A).map(x=>x[0]);
 if(q.type==='multi'&&A[q.id]){A[q.id]=A[q.id].filter(v=>ok.includes(v));if(!A[q.id].length)delete A[q.id]}
 else if(q.type==='one'&&A[q.id]!==undefined&&!ok.includes(A[q.id]))delete A[q.id]})}
function flags(a){const f=Array(22).fill(0);if(a.status!==undefined)f[+a.status]=1;
 if(a.stage==='new')f[4]=1;if(a.stage==='old')f[5]=1;
 (a.ind||[]).forEach(v=>{if(!isNaN(v))f[+v]=1});
 if(a.export==='y')f[10]=1;if(a.social==='y')f[12]=1;if(a.trade==='y')f[20]=1;
 if(a.age&&a.age!=='mid')f[+a.age]=1;
 (a.cats||[]).forEach(v=>{if(!isNaN(v))f[+v]=1});return f}
const app=document.getElementById('app');
function go(d){const list=Q.filter(vis),i=list.findIndex(q=>q.id===cur),j=i+d;if(j<0)return;
 if(j>=list.length)return results();cur=list[j].id;render();window.scrollTo(0,0)}
function pick(id,v){const q=Q.find(x=>x.id===id);
 if(q.type==='one'){A[id]=v;purge();render();setTimeout(()=>go(1),170)}
 else{let s=A[id]||[];if(v==='none')s=s.includes('none')?[]:['none'];else{s=s.filter(x=>x!=='none');s=s.includes(v)?s.filter(x=>x!==v):s.concat(v)}
  if(s.length)A[id]=s;else delete A[id];purge();render()}}
let U={};
function startScreen(){app.innerHTML=`<h1>Опросник для предпринимателей Новгородской области</h1><p class="mut">За 3–5 минут вы узнаете, какие меры поддержки вам доступны, и оцените уровень ESG-практик. Ответы сохраняются вместе с вашим именем и ИНН.</p>
<div class="card"><div class="field-group"><label class="field-label" for="fio">Ваше имя</label><input class="o" id="fio" autocomplete="name" maxlength="150"></div>
<div class="field-group"><label class="field-label" for="inn">ИНН организации (ИП и самозанятые — свой ИНН)</label><input class="o" id="inn" inputmode="numeric" maxlength="12" placeholder="10 или 12 цифр"></div>
<details><summary>Текст согласия на обработку персональных данных</summary><p class="mut">Я даю согласие [наименование и адрес оператора] на сбор, запись, хранение и использование моего имени, ИНН и ответов опросника в целях [цель исследования]. Согласие действует до [срок] и может быть отозвано обращением по адресу [контакт].</p></details>
<p><label><input type="checkbox" id="agr"> Даю согласие на обработку персональных данных</label></p>
<div class="miss" id="err" role="alert" hidden></div>
<div class="nav"><span></span><button class="b p" onclick="begin()">Начать опрос</button></div></div>`}
function begin(){const v=i=>document.getElementById(i).value.trim(),name=v('fio'),inn=v('inn'),e=document.getElementById('err');
 const msg=!name?'Введите имя.':!/^(\d{10}|\d{12})$/.test(inn)?'ИНН должен состоять из 10 или 12 цифр.':!document.getElementById('agr').checked?'Без согласия пройти опрос нельзя.':'';
 if(msg){e.textContent=msg;e.hidden=false;return}
 U={name,inn};render();window.scrollTo(0,0)}
function render(){if(!U.inn)return startScreen();const list=Q.filter(vis),q=list.find(x=>x.id===cur)||list[0],i=list.indexOf(q);
 const done=list.filter(x=>A[x.id]!==undefined).length,sel=A[q.id];
 const isSel=v=>q.type==='multi'?(sel||[]).includes(v):sel===v;
 app.innerHTML=`<div class="bar"><i style="width:${Math.round(done/list.length*100)}%"></i></div><div class="mut">Вопрос ${i+1} из ${list.length} (число вопросов меняется по мере ответов)</div>
 <div class="card"><div class="k">${esc(q.b)}</div><div class="q">${esc(q.t(A))}</div>`+
 q.o(A).map(o=>`<button class="o ${isSel(o[0])?'on':''}" onclick="pick('${q.id}','${o[0]}')">${esc(o[1])}</button>`).join('')+
 `<div class="nav"><button class="b" onclick="go(-1)" ${i===0?'disabled':''}>Назад</button>${q.type==='multi'?`<button class="b p" onclick="go(1)" ${sel?'':'disabled'}>Далее</button>`:`<span></span>`}</div></div>`}
function card(m,miss){return `<article class="mc" data-t="${esc(m.type)}"><div class="tg">${esc(m.type)} · ${esc(m.level)}${m.rel!=='Официальный источник'?`<span class="badge">${esc(m.rel)}</span>`:''}</div><h4>${esc(m.name)}</h4><div class="sz">${esc(m.size)}</div>${miss!=null?`<div class="miss">Нужно дополнительно: ${esc(L[miss])}</div>`:''}
<details><summary>Условия и куда обращаться</summary><dl><dt>Условия</dt><dd>${esc(m.cond)}</dd><dt>Кто может получить</dt><dd>${esc(m.who)}</dd><dt>Обеспечение</dt><dd>${esc(m.sec)}</dd><dt>Срок</dt><dd>${esc(m.term)}</dd><dt>Оператор</dt><dd>${esc(m.op)}</dd>${m.note?`<dt>Что уточнить</dt><dd>${esc(m.note)}</dd>`:''}<dt>Источник</dt><dd>${/^https?:/.test(m.src)?`<a href="${esc(m.src)}" target="_blank" rel="noopener">${esc(m.src)}</a>`:esc(m.src)}</dd></dl></details></article>`}
function filt(t,btn){document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===btn));document.querySelectorAll('#hits .mc').forEach(c=>c.classList.toggle('h',t!==''&&c.dataset.t!==t))}
function copy(){const t=document.getElementById('pl');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){try{document.execCommand('copy')}catch(_){}}}
function restart(){A={};U={};cur='status';render();window.scrollTo(0,0)}
// Вставьте сюда ссылку веб-приложения Google Apps Script (заканчивается на /exec)
function send(hit,s24,lvl,bl){const st_=document.getElementById('snd');if(!SHEET_URL){st_.textContent='Сохранение не настроено: не указана ссылка на таблицу.';return}
 const text=q=>{if(A[q.id]===undefined)return '';const m=new Map(q.o(A));return [].concat(A[q.id]).map(v=>m.get(v)).join('; ')};
 const row=[['ID прохождения',Date.now().toString(36)+Math.random().toString(36).slice(2,6)],['Имя',U.name],['ИНН',"'"+U.inn],['Согласие на обработку ПДн','Да']]
  .concat(Q.map(q=>[q.id+'. '+q.t({status:'1',emp:'y'}),text(q)]))
  .concat([['Подходящих мер',hit.length],['Коды мер',hit.map(m=>m.id).join(', ')],['ESG, баллы из 24',lvl?s24:''],['ESG, уровень',lvl]])
  .concat(['Экология','Кадры и социальная сфера','Управление'].map(k=>[k+', %',bl[k]?Math.round(bl[k][0]/bl[k][1]*100):'']));
 const post=()=>{st_.textContent='Сохраняем ответы…';
  fetch(SHEET_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(row)})
  .then(r=>r.text()).then(t=>{if(t!=='ok')throw 0;st_.textContent='Ответы сохранены.'})
  .catch(()=>{st_.textContent='Не удалось подтвердить сохранение ответов. ';const b=document.createElement('button');b.className='b';b.textContent='Повторить';b.onclick=post;st_.appendChild(b)})};
 post()}
function results(){
 const f=flags(A),s=st(A),hit=[],near=[];
 M.forEach(m=>{if(!m.f[s])return;const ms=[];for(let i=4;i<22;i++)if(m.f[i]&&!f[i])ms.push(i);if(!ms.length)hit.push(m);else if(ms.length===1)near.push([m,ms[0]])});
 const es=Q.filter(q=>q.esg&&vis(q)),max=es.length*2,raw=es.reduce((n,q)=>n+(+A[q.id]||0),0),s24=max?Math.round(raw/max*24):0;
 const lvl=s24<=7?'Начальный':s24<=15?'Средний':'Продвинутый';
 const lt={'Начальный':'Устойчивые практики только начинают формироваться: это нормальная отправная точка.','Средний':'Базовые практики уже есть, остаётся закрыть отдельные пробелы.','Продвинутый':'Устойчивые практики выстроены системно.'}[lvl];
 const bl={};es.forEach(q=>{(bl[q.b]=bl[q.b]||[0,0]);bl[q.b][0]+=(+A[q.id]||0);bl[q.b][1]+=2});
 const weak=es.filter(q=>+A[q.id]<2).sort((a,b)=>+A[a.id]-+A[b.id]);const rc=[];
 weak.forEach(q=>{if(rc.length<3&&!rc.some(p=>p.b===q.b))rc.push(q)});weak.forEach(q=>{if(rc.length<3&&!rc.includes(q))rc.push(q)});
 const types=[...new Set(hit.map(m=>m.type))];
 const tot=Q.length-Q.filter(q=>q.esg).length+12,shown=Q.filter(vis).length;
 const sl=['Самозанятый','ИП','ООО / юрлицо','Физлицо, планирует открыть дело'][s];
 const pl={версия:1,статус:sl,стадия:A.stage==='new'?'до 2 лет':A.stage==='old'?'2 года и более':null,отрасли:(A.ind||[]).map(v=>isNaN(v)?v:L[+v]),экспорт:A.export||null,подходящих_мер:hit.length,
  ESG:es.length?{баллы_из_24:s24,уровень:lvl,учтено_вопросов:es.length,блоки:Object.fromEntries(Object.entries(bl).map(([k,v])=>[k,Math.round(v[0]/v[1]*100)])),ответы:Object.fromEntries(es.map(q=>[q.id,+A[q.id]]))}:null};
 app.innerHTML=`<h1>Ваши результаты</h1><div class="mut" id="snd" role="status"></div><div class="mut">Показано ${shown} вопросов из ${tot} возможных: остальные вам не подходили.</div>
 <div class="hero" style="margin-top:12px"><div class="st"><b>${hit.length}</b>мер поддержки подходят</div><div class="st"><b>${es.length?lvl:'—'}</b>уровень ESG-практик</div></div>
 <h2>Меры поддержки</h2>${hit.length?`<div class="chips"><button class="chip on" onclick="filt('',this)">Все (${hit.length})</button>${types.map(t=>`<button class="chip" onclick="filt('${esc(t)}',this)">${esc(t)}</button>`).join('')}</div><div id="hits">${hit.map(m=>card(m)).join('')}</div>`:'<p class="mut">По вашему профилю точных совпадений не нашлось.</p>'}
 ${near.length?`<details class="card"><summary>Подойдут при одном дополнительном условии (${near.length})</summary>${near.map(x=>card(x[0],x[1])).join('')}</details>`:''}
 <div class="warn">Это справочная сводка, а не юридическая консультация. Размеры, ставки и сроки меняются ежегодно: перед подачей заявки сверьтесь с сайтом mb53.ru или позвоните по телефону 8 800 550-11-88.</div>
 <h2>ESG-практики вашего бизнеса</h2>
 ${es.length?`<div class="card"><div class="lv">${lvl} уровень · ${s24} из 24</div><p class="mut">${lt}${es.length<12?` Учтены ${es.length} из 12 вопросов, итог пересчитан на шкалу из 24 баллов.`:''}</p>${Object.entries(bl).map(([k,v])=>`<div class="rb"><span>${esc(k)}</span><div><i style="width:${Math.round(v[0]/v[1]*100)}%"></i></div><b>${Math.round(v[0]/v[1]*100)}%</b></div>`).join('')}
 <h4 style="margin-top:16px">${rc.length?'Что улучшить в первую очередь':'Все практики на месте'}</h4>${rc.map(q=>`<div class="rec"><b>${esc(q.b)}.</b> ${esc(q.rec)}</div>`).join('')}</div>`:`<div class="card mut">Оценка ESG-практик относится к действующему бизнесу, поэтому для тех, кто только планирует открыть дело, этот блок пропущен.</div>`}
 <h2>Анонимная сводка для статистики</h2><p class="mut">Без имён и контактов. Её можно передать в орган, который собирает данные об ESG-практиках малого бизнеса.</p>
 <div class="card" style="margin:12px 0;padding:14px 16px"><div style="display:grid;gap:6px;font-size:.94rem"><div><b>Статус:</b> ${esc(pl["статус"]||"—")}</div>${pl["стадия"]?`<div><b>Стадия:</b> ${esc(pl["стадия"])}</div>`:""}${pl["отрасли"]&&pl["отрасли"].length?`<div><b>Отрасли:</b> ${esc(pl["отрасли"].join(", "))}</div>`:""}<div><b>Подходящих мер:</b> ${hit.length}</div>${pl.ESG?`<div><b>ESG-уровень:</b> ${esc(pl.ESG["уровень"])} (${pl.ESG["баллы_из_24"]} из 24 баллов)</div>`:""}</div></div><details style="margin:10px 0 14px"><summary>Показать технический JSON для выгрузки</summary><textarea id="pl" readonly>${esc(JSON.stringify(pl,null,1))}</textarea></details><div class="nav"><button class="b" onclick="copy()">Скопировать</button><button class="b p" onclick="restart()">Пройти заново</button></div>`;
 window.scrollTo(0,0);
 send(hit,s24,es.length?lvl:'',bl)}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  render();
});

/* === THEME_TOGGLE_JS === */
(function(){var n=document.getElementById("themeToggle");if(!n)return;var r=document.documentElement,s=localStorage.getItem("theme");r.setAttribute("data-theme",(s==="dark"||s==="light")?s:(matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));n.addEventListener("click",function(){var x=r.getAttribute("data-theme")==="dark"?"light":"dark";r.setAttribute("data-theme",x);localStorage.setItem("theme",x)})})();

/* === CHIP_DELEGATION_FIX === */
function filt(type, btn) {
  document.querySelectorAll(".chips .chip").forEach(function(c){ c.classList.remove("on"); });
  if (btn) btn.classList.add("on");
  var target = String(type || "").trim().toLowerCase();
  var cards = document.querySelectorAll("#hits .mc, .hits .mc, .mc");
  var shown = 0;
  cards.forEach(function(el){
    var dt = String(el.getAttribute("data-t") || "").trim().toLowerCase();
    var ok = !target || dt === target;
    if (ok) { el.style.removeProperty("display"); shown++; }
    else { el.style.setProperty("display", "none", "important"); }
  });
}
window.filt = filt;
document.addEventListener("click", function(e){
  var chip = e.target && e.target.closest ? e.target.closest(".chips .chip") : null;
  if (!chip) return;
  var txt = (chip.textContent || "").trim();
  var m = txt.match(/^(.+?)\s*\(\d+\)$/);
  var raw = m ? m[1].trim() : txt;
  var type = (raw === "Все") ? "" : raw;
  filt(type, chip);
});
