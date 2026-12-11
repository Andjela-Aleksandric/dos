const storageKey = 'investicioni-praktikum-course-v2';
const format = brojevi({maximumFractionDigits:3});
const chartColors = ['#0967a0','#644b8a','#156b8c','#993c38'];
let observer;
let navigationInitialized = false;

const num = value => format.format(value);

function readProgress() {
  const empty = {answers:{},passed:{},notes:{},last:null};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.answers && saved.passed && saved.notes) { migrirajAdrese(saved.notes, 'tekst'); return saved; }
    const old = JSON.parse(localStorage.getItem('investicioni-praktikum-lekcija-1-v1') || '{}');
    const draft = [old.cfo,old.cash,old.analysis].filter(value => typeof value === 'string' && value.trim());
    if (draft.length) empty.notes['1-1/c4'] = draft.join('\n\n');
  } catch { /* The course remains usable without browser storage. */ }
  return empty;
}

const progress = readProgress();
function saveProgress() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
function sectionKey(lesson,i) {
  return lesson.id + '/' + (lesson.sections[i].slug || 'c' + (i+1));
}
function sectionCount(lesson) {
  return lesson.sections.filter(item=>progress.passed[item.sourceKey]===true).length;
}
function isComplete(lesson) {
  return sectionCount(lesson) === lesson.sections.length;
}
function route() {
  const hash=coursePath(location.hash.slice(1));
  const [lessonId,sectionId,anchor]=hash.split('/');
  const lesson=course.find(item=>item.id===lessonId);
  // stara adresa se zamenjuje stabilnom, bez novog zapisa u istoriji
  if (lesson && hash!==location.hash.slice(1) && staraAdresa[location.hash.slice(1).split('/').slice(0,2).join('/')]) history.replaceState(null,'','#'+hash);
  return {lesson,sectionId,anchor,hash};
}
function renderSidebar(activeTopic,hash) {
  const sidebar=byId('program');
  const expanded=new Set([...sidebar.querySelectorAll('details[open]')].map(item=>item.dataset.topic));
  const mobileOpen=sidebar.classList.contains('menu-open');
  const position=sidebar.scrollTop;
  const current=hash.split('/')[0];
  sidebar.innerHTML = `
    <div class="sidebar-heading">
      <h2>Sadržaj kursa</h2>
      <button type="button" class="sidebar-toggle" aria-controls="sidebar-contents" aria-expanded="${mobileOpen}">Moduli i lekcije</button>
    </div>
    <div id="sidebar-contents">
      <nav aria-label="Moduli i lekcije"><div class="sidebar-modules">${materialTopics.map(topic=>`
        <details data-topic="${topic.id}" ${topic===activeTopic||expanded.has(topic.id)?'open':''}>
          <summary>${modIkona(topic.id)}${esc(topic.title)}</summary>
          <ul class="module-side-links">
            ${topic.lessons.map((id,n)=>{
              const lesson=course.find(item=>item.id===id);
              const active=id===current;
              const part=hash.split('/')[1]||'c1';
              const parts=active&&lesson.sections.length>1?`<ul class="pg-side-parts">${lesson.sections.map((item,i)=>{
                const done=progress.passed[item.sourceKey]===true;
                return `<li><a href="#${sectionKey(lesson,i)}" ${part===sectionKey(lesson,i).split('/')[1]?'aria-current="step"':''}>${esc(item.title)}</a></li>`;
              }).join('')}</ul>`:'';
              return `<li class="${active?'is-active':''}"><a href="#${id}" ${active?'aria-current="page"':''}>${esc(lesson.title)}</a>${parts}</li>`;
            }).join('')}
          </ul>
        </details>
      `).join('')}</div></nav>
    </div>`;
  sidebar.scrollTop=position;
  sidebar.querySelector('.sidebar-toggle').addEventListener('click',event=>{
    event.currentTarget.setAttribute('aria-expanded',String(sidebar.classList.toggle('menu-open')));
  });
}

function renderHome() {
  byId('sadrzaj').innerHTML = renderMaterialHub();
}

function renderTable(data,caption) {
  const broj = v => /^[−+\-]?[\d  .,]+%?( [A-Z]{3})?$/.test(String(v).trim());
  const kl = i => i === 0 || data.rows.every(row => broj(row[i])) ? '' : ' class="tx"';
  return `<div class="table-wrap"><table aria-label="${esc(caption)}"><thead><tr>${data.headers.map((h,i)=>`<th scope="col"${kl(i)}>${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${data.rows.map(row=>`<tr>${row.map((item,i)=>{const h=stepen(esc(item)).replace(/^(\d+\.) /,'$1\u00a0').replace(/\n/g,'<br>');return i===0?`<th scope="row">${h}</th>`:`<td${kl(i)}>${h}</td>`;}).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function renderChart(chart,key) {
  if (!chart) return '';
  if (chart.items) {
    const min = Math.min(0,...chart.items.map(x=>x[1]));
    const max = Math.max(0,...chart.items.map(x=>x[1]));
    const span = max-min || 1;
    return `<figure class="visual"><figcaption>${esc(chart.label)} ${chart.unit?`<small> · ${esc(chart.unit)}</small>`:''}</figcaption>
      ${chart.items.map(([label,value])=>`<div class="bar-item"><span>${esc(label)}</span><span class="bar-bg" aria-hidden="true"><span class="bar-part ${value<0?'down':''}" style="left:${(Math.min(0,value)-min)/span*100}%;width:${Math.abs(value)/span*100}%"></span></span><span class="bar-value">${num(value)}</span></div>`).join('')}
    </figure>`;
  }
  const isLine = chart.type==='line';
  const data = isLine
    ? {headers:[chart.x,...chart.series.map(x=>x.name)],rows:chart.series[0].values.map((_,i)=>[i+1,...chart.series.map(x=>num(x.values[i]))])}
    : {headers:['Sveća','Otvaranje','Maksimum','Minimum','Zatvaranje'],rows:chart.rows.map((row,i)=>[i+1,...row.map(num)])};
  const legend = isLine
    ? chart.series.map((x,i)=>[x.name,chartColors[i]]).concat(chart.guides.map(x=>[x.name+' '+num(x.value),'#59666e']))
    : [['C ≥ O','#0967a0'],['C < O','#a83e2d']];
  return `<figure class="visual"><figcaption>${esc(chart.label)}</figcaption>
    <canvas id="chart-${key}" aria-hidden="true"></canvas>
    <ul class="legend">${legend.map(([name,color])=>`<li><span aria-hidden="true" style="background:${color}"></span>${esc(name)}</li>`).join('')}</ul>
    <details><summary>Prikažite podatke grafikona</summary>${renderTable(data,chart.label)}</details>
  </figure>`;
}

function renderLab(labData,key) {
  if (!labData) return '';
  return `<div class="lab" id="lab-${key}"><h3>${esc(labData.label)}</h3><div class="controls">
    ${labData.inputs.map((x,i)=>`<label for="range-${key}-${i}">${esc(x.label)} <output for="range-${key}-${i}">${num(x.start)}</output>
     <input type="range" id="range-${key}-${i}" min="${x.min}" max="${x.max}" step="${x.step}" value="${x.start}"></label>`).join('')}
    </div><div class="metrics" aria-live="polite" aria-atomic="true">
    ${labData.metrics.map(m=>`<div class="metric"><span>${esc(m)}</span><output></output></div>`).join('')}
    </div></div>`;
}

function renderNotes(key) {
  return `<div class="notes" id="notes-${key}">
   <label for="draft-${key}">Vaš zaključak analitičara</label>
   <textarea id="draft-${key}" placeholder="Tvrdnja, računica, alternativno objašnjenje i podatak koji bi ga proverio"></textarea>
   <button type="button" class="secondary">Kopirajte belešku</button>
   <p class="status" role="status">Kopiranu belešku možete nalepiti u razgovor za mentorsku proveru.</p>
  </div>`;
}

function renderLesson(lesson,topic) {
  const lessons=topic?.lessons || [];
  const index=lessons.indexOf(lesson.id);
  const previous=lessons[index-1];
  const next=lessons[index+1];
  const redni=materialTopics.indexOf(topic);
  const sledeciModul=!next&&topic?materialTopics[redni+1]:null;
  const prethodniModul=!previous&&topic?materialTopics[redni-1]:null;
  const naslovLekcije=id=>course.find(l=>l.id===id).title;
  const dalje=next?['#'+next,esc(naslovLekcije(next))+' →']:sledeciModul?['#'+sledeciModul.lessons[0],'Sledeći modul, '+esc(sledeciModul.title)+' →']:['#materijali','Svi moduli'];
  const nazad=previous?['#'+previous,'← '+esc(naslovLekcije(previous))]:prethodniModul?['#'+prethodniModul.lessons.at(-1),'← Prethodni modul, '+esc(prethodniModul.title)]:['#materijali','Svi moduli'];
  const total=lesson.sections.length;
  byId('sadrzaj').innerHTML = `
    <header class="panel lesson-header">
     ${topic?`<p class="lesson-module">${modIkona(topic.id)}${esc(topic.title)}</p>`:''}
     <h2>${esc(lesson.title)}</h2>
    </header>
    ${total>1?`<nav class="panel pg-route" aria-label="Tok lekcije">
      <p class="pg-route-title">Delovi lekcije</p>
      <ul class="pg-stepper">${lesson.sections.map((item,i)=>`<li><a href="#${sectionKey(lesson,i)}" data-part="${sectionKey(lesson,i)}"><span class="pg-route-name">${esc(item.title)}</span></a></li>`).join('')}</ul>
    </nav>`:''}
    <div class="panel lesson-content">
    ${lesson.sections.map((item,i)=>{
      const key = sectionKey(lesson,i);
      return `<section class="lesson-chapter jump-target" data-chapter="${key}" id="section-${key}" tabindex="-1" hidden>
        <h2>${esc(item.title)}</h2>
        ${item.lk ? item.lk.render(key) : item.steps ? renderSteps(item,key) : renderClassicSteps(item,key)}
        ${total>1?`<nav class="chapter-actions" aria-label="Delovi lekcije">
          ${i>0?`<a class="secondary" href="#${sectionKey(lesson,i-1)}" title="${esc(lesson.sections[i-1].title)}"><span aria-hidden="true">←</span><span class="ca-t">${esc(lesson.sections[i-1].title)}</span></a>`:'<span></span>'}
          ${i<total-1?`<a class="cta" href="#${sectionKey(lesson,i+1)}" title="${esc(lesson.sections[i+1].title)}"><span class="ca-t">${esc(lesson.sections[i+1].title)}</span><span aria-hidden="true">→</span></a>`:sledeciModul?`<a class="cta" href="${dalje[0]}"><span class="ca-t">Sledeći modul, ${esc(sledeciModul.title)}</span><span aria-hidden="true">→</span></a>`:''}
        </nav>`:''}
      </section>`;
    }).join('')}
    ${lesson.refs.length?`<details class="lesson-sources"><summary>Izvori i dalje čitanje</summary>
      <ul class="refs">${lesson.refs.map(([name,url])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a></li>`).join('')}</ul>
    </details>`:''}
    </div>
    <nav class="prevnext" aria-label="Prethodna i sledeća lekcija">
      <a class="secondary" href="${nazad[0]}">${nazad[1]}</a>
      <a class="cta" href="${dalje[0]}">${dalje[1]}</a>
    </nav>`;

  lesson.sections.forEach((item,i)=>slozi(byId('section-'+sectionKey(lesson,i)), item.sourceKey));
  if (CSS.supports('appearance: base-select') && CSS.supports('selector(::picker(select))')) {
    byId('sadrzaj').querySelectorAll('select').forEach(select => {
      const button = document.createElement('button');
      button.type = 'button';
      button.append(document.createElement('selectedcontent'));
      select.prepend(button);
    });
  }
  byId('lesson-chapter')?.addEventListener('change',event=>{location.hash=event.currentTarget.value;});
}

function bindChapter(item,key) {
  // formule se slažu u svim vrstama poglavlja, ne samo u onim sa koracima
  if (window.lk) lk.renderTex(byId('section-'+key));
  if (item.lk) {
    lessonCleanup.push(item.lk.bind(key));
    return;
  }
  if (item.steps) {
    lessonCleanup.push(...bindSteps(item,key));
    return;
  }
  if (item.pythonTerm) {
    lessonCleanup.push(bindPythonPractice(item.pythonTerm));
    return;
  }
  if (item.bookLab) bindBookLab(key);
  if (item.lab) bindLab(item.lab,key);
  if (item.marketLab) lessonCleanup.push(bindMarketLab());
  if (item.strategyLab) lessonCleanup.push(bindStrategyLab());
  if (item.chart?.type) bindChart(item.chart,key);
  if (item.sourceVisuals) lessonCleanup.push(lk.bindAll(byId('section-'+key)));
  crtajPrimere(byId('section-'+key));
}

function renderClassicSteps(item,key) {
  const text=[...item.text,...(item.addedTheory||[])].map(p=>`<p>${akcent(p)}</p>`).join('');
  const blocks=[];
  if (item.pythonTerm) {
    blocks.push(['Ideja', text+renderAcademicNotes(item.sourceKey)]);
    const extra=dopunaTeorija(item.sourceKey);
    if (extra) blocks.push(['Pojmovi i formule', extra]);
    blocks.push(['Radimo u Pythonu', renderPythonPractice(item.pythonTerm,key)]);
  } else {
    blocks.push(['Ideja', text]);
    const lessonFormula=renderLessonFormula(item.sourceKey,key);
    const duplicateLine=dopunaDeo(item.sourceKey).formule?.length&&lessonFormula.startsWith('<p class="paper-line">');
    const theory=dopunaTeorija(item.sourceKey)+renderAcademicNotes(item.sourceKey)+(duplicateLine?'':lessonFormula);
    if (theory.trim()) blocks.push(['Pojmovi i formule', theory]);
    const tabela=item.table?renderTable(item.table,item.title):'';
    if (primeri[item.sourceKey]) blocks.push(['Primer', renderPrimer(item.sourceKey,tabela)]);
    else if (item.example || item.table) blocks.push(['Primer', `${item.example?`<p class="practical">${fmt(item.example)}</p>`:''}${tabela}`]);
    const lab=[renderChart(item.chart,key),renderLab(item.lab,key),item.marketLab?renderMarketLab():'',item.bookLab?renderBookLab(key):'',
      item.strategyLab?renderStrategyLab():'',item.sourceVisuals?renderTechnicalVisuals(item.sourceVisuals):''].join('');
    if (lab.trim()) blocks.push(['Isprobajte', lab]);
  }
  return pgStepList(blocks,key);
}

function bindNotes(key,title) {
  const root = byId('notes-'+key);
  const textarea = root.querySelector('textarea');
  const status = root.querySelector('.status');
  textarea.value = progress.notes[key] || '';
  textarea.addEventListener('input',()=>{
    progress.notes[key] = textarea.value;
    status.textContent = saveProgress() ? 'Nacrt je sačuvan u ovom pregledaču.' : 'Kopirajte nacrt pre zatvaranja ove stranice.';
  });
  root.querySelector('button').addEventListener('click',async()=>{
    if (!textarea.value.trim()) {
      textarea.focus();
      status.textContent = 'Prvo napišite belešku.';
      return;
    }
    try {
      await navigator.clipboard.writeText(title+'\n\n'+textarea.value.trim());
      status.textContent = 'Beleška je kopirana. Nalepite je u razgovor.';
    } catch {
      textarea.focus();
      textarea.select();
      status.textContent = 'Tekst je označen. Kopirajte ga ručno.';
    }
  });
}

function bindLab(labData,key) {
  const root = byId('lab-'+key);
  const controls = [...root.querySelectorAll('input')];
  const results = [...root.querySelectorAll('.metric output')];
  function refresh() {
    const values = controls.map(control=>{
      const value = Number(control.value);
      control.parentElement.querySelector('output').value = num(value);
      return value;
    });
    labData.calculate(...values).forEach((value,i)=>{
      results[i].value = num(value);
      results[i].classList.toggle('neg',value<0);
    });
  }
  controls.forEach(control=>control.addEventListener('input',refresh));
  refresh();
}

function drawChart(canvas, chart) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio || 1,2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio,ratio);
  const isLine = chart.type==='line';
  const series = isLine ? chart.series : [];
  const guides = isLine ? chart.guides : [];
  const n = isLine ? series[0].values.length : chart.rows.length;
  const values = isLine ? [...series.flatMap(x=>x.values),...guides.map(x=>x.value)] : chart.rows.flat();
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = (max-min || 1)*0.09;
  const top = 9, bottom = height-45, left = 50, right = width-15;
  const xAt = i => left+(right-left)*(i+0.5)/n;
  const yAt = value => bottom - (value-min+pad)/(max-min+2*pad)*(bottom-top);
  ctx.font = '12px "Jost", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i=0;i<=4;i++) {
    const value = min-pad+i*(max-min+2*pad)/4;
    const y = yAt(value);
    ctx.beginPath();
    ctx.strokeStyle = '#d6e2d9';
    ctx.lineWidth = 1;
    ctx.moveTo(left,y);
    ctx.lineTo(right,y);
    ctx.stroke();
    ctx.fillStyle = '#395047';
    ctx.fillText(num(Math.round(value*100)/100),left-5,y);
  }
  ctx.textAlign = 'center';
  for (let i=0;i<n;i++) {
    ctx.fillText(i+1,xAt(i),bottom+14);
  }
  ctx.fillText(isLine?chart.x:'Sveća',(left+right)/2,bottom+31);
  for (const guide of guides) {
    const y = yAt(guide.value);
    ctx.setLineDash([4,4]);
    ctx.strokeStyle = '#59666e';
    ctx.beginPath();
    ctx.moveTo(left,y);
    ctx.lineTo(right,y);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (isLine) {
    series.forEach((lineData,i)=>{
      ctx.strokeStyle = chartColors[i];
      ctx.fillStyle = chartColors[i];
      ctx.lineWidth = 2.25;
      ctx.beginPath();
      lineData.values.forEach((v,j)=>j===0?ctx.moveTo(xAt(j),yAt(v)):ctx.lineTo(xAt(j),yAt(v)));
      ctx.stroke();
      for (const [j,v] of lineData.values.entries()) {
        ctx.beginPath();
        ctx.arc(xAt(j),yAt(v),3,0,2*Math.PI);
        ctx.fill();
      }
    });
  } else {
    chart.rows.forEach(([open,high,low,close],i)=>{
      const x = xAt(i);
      const bodyWidth = Math.min(25,(right-left)/n*0.4);
      ctx.fillStyle = ctx.strokeStyle = close>=open?'#0967a0':'#a83e2d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x,yAt(high));
      ctx.lineTo(x,yAt(low));
      ctx.stroke();
      ctx.fillRect(x-bodyWidth/2,yAt(Math.max(open,close)),bodyWidth,Math.max(2,Math.abs(yAt(open)-yAt(close))));
    });
  }
  if (window.chartHover) chartHover(canvas,{n,xAt,left,right,top,bottom,band:(right-left)/n,
    title:i=>(isLine?chart.x:'Sveća')+' '+(i+1),
    rows:i=>isLine?series.map((s,k)=>({label:s.name,value:s.values[i],color:chartColors[k]})).concat(guides.map(g=>({label:g.name,value:g.value,color:'#59666e'})))
      :(()=>{const [o,h,l,c]=chart.rows[i],col=c>=o?'#0967a0':'#a83e2d';return [['Otvaranje',o],['Maksimum',h],['Minimum',l],['Zatvaranje',c],['Telo |C - O|',Math.abs(c-o)]].map(([label,value])=>({label,value,color:col}));})(),
    points:i=>isLine?series.map((s,k)=>({x:xAt(i),y:yAt(s.values[i]),color:chartColors[k]})):[]});
}

function bindChart(chart,key) {
  const canvas = byId('chart-'+key);
  drawChart(canvas,chart);
  observer.observe(canvas.parentElement);
  canvas.parentElement.chartData = chart;
}

let renderedRoute;
let lessonCleanup = [];
const boundChapters = new Set();
function render() {
  const {lesson,sectionId,anchor,hash} = route();
  // lekcija koja ima sopstvene skripte crta se tek kada one stignu
  const ceka = lesson && window.ipGrupa && ipGrupa(lesson.id);
  if (ceka) { ceka.then(render); return; }
  if (hash==='sadrzaj' && navigationInitialized) {
    byId('sadrzaj').focus();
    return;
  }
  const nextRoute = lesson?.id || 'kurs';
  if (nextRoute!==renderedRoute) {
    observer?.disconnect();
    lessonCleanup.forEach(cleanup=>cleanup());
    lessonCleanup = [];
    boundChapters.clear();
    observer = new ResizeObserver(entries=>{
      entries.forEach(({target})=>drawChart(target.querySelector('canvas'),target.chartData));
    });
    byId('content-layout').classList.toggle('materials-home',!lesson);
    byId('program').hidden = !lesson;
    const activeTopic = topicForMaterial(hash);
    document.body.dataset.modul = lesson ? (activeTopic?.id || '') : '';
    byId('overview-hero').hidden = Boolean(lesson);
    if (lesson) {
      progress.last = lesson.id;
      saveProgress();
      renderLesson(lesson,activeTopic);
    } else {
      renderHome();
    }
    bindFormulaCalculators();
    renderedRoute = nextRoute;
  }
  if (lesson) renderSidebar(topicForMaterial(hash),hash);
  const key = lesson && sectionId ? lesson.id+'/'+sectionId : '';
  if (lesson) {
    const index=lesson.sections.findIndex((_,i)=>sectionKey(lesson,i)===key);
    const selectedIndex=Math.max(0,index);
    const selected=sectionKey(lesson,selectedIndex);
    byId('sadrzaj').querySelectorAll('[data-chapter]').forEach(chapter=>{chapter.hidden=chapter.dataset.chapter!==selected;});
    if (!boundChapters.has(selected)) {
      bindChapter(lesson.sections[selectedIndex],selected);
      boundChapters.add(selected);
    }
    document.querySelectorAll('.pg-stepper a').forEach(link=>{
      if (link.dataset.part===selected) link.setAttribute('aria-current','step'); else link.removeAttribute('aria-current');
    });
  }
  const target = (anchor==='formule' && byId('formula-'+hash))
    || (anchor?.startsWith('vezba-') && byId('dos-exercise-'+anchor.slice(6)))
    || (key && byId('section-'+key))
    || (hash==='materijali' && byId('materijali'));
  if (target) {
    const disclosure=target.closest('details');
    if (disclosure) disclosure.open=true;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:'instant'});
  } else if (navigationInitialized || lesson) {
    byId('sadrzaj').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }
  const courseTitle = 'Dinamika organizacionih sistema';
  const pageTitle = lesson?.title;
  document.title = pageTitle ? pageTitle+' · '+courseTitle : courseTitle;
  navigationInitialized = true;
}

// Početnu je već nacrtao ucitaj.js, pa je ovde ne crtamo ponovo.
if (window.ipPocetna && !route().lesson) renderedRoute = 'kurs';
else renderHeroCandles();
window.addEventListener('hashchange',render);
render();
document.dispatchEvent(new CustomEvent('ip-ucitano'));
