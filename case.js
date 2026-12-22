'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const project=document.body.dataset.project;
let scene=0,playing=false,timer,data;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function showStep(index){
 scene=index;const item=data.flow[index];
 $$('.flow-node').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===index));b.classList.toggle('passed',i<index);});
 $('#flow-count').textContent=`0${index+1} / 06`;
 $('#step-title').textContent=item.title;$('#step-text').textContent=item.text;
 $('#flow-progress').style.width=((index+1)/data.flow.length*100)+'%';
}
function stop(){clearTimeout(timer);playing=false;$('#play-flow').textContent='Запустить схему';$('#play-flow').setAttribute('aria-pressed','false');}
function tick(){clearTimeout(timer);if(!playing||document.hidden)return;timer=setTimeout(()=>{if(scene===data.flow.length-1){stop();return;}showStep(scene+1);tick();},2200);}
function screenshotCaption(s,index){
 return `<figcaption><div class="shot-heading"><p class="eyebrow">${esc(s.label||`0${index+1} / ИНТЕРФЕЙС`)}</p><h3>${esc(s.title)}</h3></div><div class="shot-description">${s.outcome?`<p class="shot-outcome">${esc(s.outcome)}</p>`:''}<p>${esc(s.text)}</p>${s.capabilities?`<ul class="shot-capabilities">${s.capabilities.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div></figcaption>`;
}
function render(d){
 data=d;document.title=d.name+' — Матвей Шитвов';
 $('#case-number').textContent=d.number+' / '+d.kind;$('#case-name').textContent=d.name;
 $('#case-headline').textContent=d.headline;$('#case-summary').textContent=d.summary;$('#case-role').textContent=d.role;
 $('#case-stack').innerHTML=d.stack.map(s=>'<span>'+esc(s)+'</span>').join('');
 $('#challenge-text').textContent=d.challenge;
 $('#contribution').innerHTML=d.contribution.map((s,i)=>`<li><span>0${i+1}</span><p>${esc(s)}</p></li>`).join('');
 $('#feature-list').innerHTML=d.features.map((s,i)=>`<article><span class="eyebrow">0${i+1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('');
 $('#flow-nodes').innerHTML=d.flow.map((s,i)=>`<button class="flow-node" data-step="${i}" aria-pressed="${i===0}"><span class="node-number">0${i+1}</span><strong>${esc(s.name)}</strong><small>${esc(s.tag)}</small><span class="node-arrow" aria-hidden="true">↗</span></button>`).join('');
 $('#demo-title').textContent=d.demoTitle;$('#demo-description').textContent=d.demoDescription;
 $('#gallery-note').textContent=d.galleryNote;
 $('#gallery').innerHTML=d.gallery.map((s,i)=>`<figure class="gallery-item ${project==='velvi'?'phone-shot':''}"><button class="zoom-shot" data-image="${i}" aria-label="Увеличить: ${esc(s.title)}"><img src="../assets/cases/${esc(s.src)}" alt="${esc(s.title)}" width="${Number(s.width)}" height="${Number(s.height)}" loading="lazy" decoding="async"><span>Открыть оригинал ↗</span></button>${screenshotCaption(s,i)}</figure>`).join('');
 if(d.featured){
  const section=document.createElement('section');section.className='case-featured';
  section.innerHTML=`<figure class="gallery-item featured-shot"><button class="zoom-shot" id="featured-shot" aria-label="Увеличить: ${esc(d.featured.title)}"><img src="../assets/cases/${esc(d.featured.src)}" alt="${esc(d.featured.title)}" width="${Number(d.featured.width)}" height="${Number(d.featured.height)}" decoding="async"><span>Открыть оригинал ↗</span></button>${screenshotCaption(d.featured,0)}</figure><p class="notice">${esc(d.galleryNote)}</p>`;
  $('.case-intro').after(section);
 }
 $('#case-links').innerHTML=d.links.map(s=>`<a class="button outline" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');
 $('#case-scope').textContent=d.scope;
 $$('.flow-node').forEach(b=>b.addEventListener('click',()=>{stop();showStep(Number(b.dataset.step));}));
 $('#play-flow').addEventListener('click',()=>{if(playing){stop();return;}showStep(0);if(reduced.matches){showStep(5);return;}playing=true;$('#play-flow').textContent='Пауза';$('#play-flow').setAttribute('aria-pressed','true');tick();});
 $('#next-step').addEventListener('click',()=>{stop();showStep((scene+1)%d.flow.length);});
 $$('.zoom-shot').forEach(b=>b.addEventListener('click',()=>{const img=b.id==='featured-shot'?d.featured:d.gallery[Number(b.dataset.image)];$('#lightbox-image').src='../assets/cases/'+img.src;$('#lightbox-original').href='../assets/cases/'+img.src;$('#lightbox-image').alt=img.title;$('#lightbox-caption').textContent=img.text+' '+d.galleryNote;$('#lightbox').showModal();}));
 $('#close-lightbox').addEventListener('click',()=>$('#lightbox').close());
 $('#lightbox').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close();});
 if(project==='postlane')renderPostDemo();if(project==='clinic')renderQualityDemo();if(project==='velvi')renderVelviDemo();
 showStep(0);document.body.classList.add('loaded');
}
function renderPostDemo(){
 $('#case-experiment').innerHTML='<div class="experiment-controls" role="group" aria-label="Тип медиа"><button class="button blue" data-media="video" aria-pressed="true">Видео</button><button class="button outline" data-media="image" aria-pressed="false">Изображение</button></div><div class="target-results" id="target-results" aria-live="polite"></div>';
 const update=kind=>{
  $('#target-results').innerHTML=['TikTok','Instagram','YouTube','Reddit','X'].map(p=>{const skip=kind==='image'&&['TikTok','YouTube'].includes(p);return `<div class="target-result"><strong>${p}</strong><span class="${skip?'skip':'ready'}">${skip?'Пропуск: нужен видеоформат':'Формат подходит'}</span></div>`;}).join('');
  $$('[data-media]').forEach(b=>{const selected=b.dataset.media===kind;b.setAttribute('aria-pressed',String(selected));b.classList.toggle('blue',selected);b.classList.toggle('outline',!selected);});
 };$$('[data-media]').forEach(b=>b.addEventListener('click',()=>update(b.dataset.media)));update('video');
}
function renderQualityDemo(){
 let repaired=false;
 $('#case-experiment').innerHTML='<div class="quality-readout" aria-live="polite" id="quality-readout"></div><button class="button blue" id="reconcile-demo">Выполнить сверку</button>';
 const update=()=>{
  $('#quality-readout').innerHTML=[['В источнике',120],['После загрузки',repaired?120:119],['В витрине',repaired?120:119],['В отчёте',repaired?120:119]].map(([s,n])=>`<div><span>${s}</span><strong>${n}</strong></div>`).join('')+`<p class="${repaired?'ready':'skip'}">${repaired?'В тестовом сценарии недостающая запись восстановлена, количества совпадают. В реальной системе дополнительно проверяются суммы, связи и смысл данных.':'Расхождение: 1 запись. Проверка начинается с загрузки, а не с внешнего вида отчёта.'}</p>`;
  $('#reconcile-demo').textContent=repaired?'Повторить пример':'Выполнить сверку';
 };$('#reconcile-demo').addEventListener('click',()=>{repaired=!repaired;update();});update();
}
function renderVelviDemo(){
 let count=0,state='Не создан';
 $('#case-experiment').innerHTML='<div class="job-receipt"><p class="eyebrow">ЛОКАЛЬНЫЙ ПРИМЕР / DEMO-REQUEST-01</p><dl><div><dt>Записей задачи</dt><dd id="job-count">0</dd></div><div><dt>Статус</dt><dd id="job-state">Не создан</dd></div></dl><p id="job-message">Один ключ запроса связывает действие и его подтверждение.</p></div><div class="job-actions"><button class="button blue" id="accept-job">Принять тестовый запрос</button><button class="button outline" id="complete-job">Завершить демо</button><button class="button outline" id="replay-job">Повторить тот же запрос</button></div><p class="notice">Симуляция. Провайдеры, реальные очереди, генерация и списания не вызываются.</p>';
 const update=()=>{$('#job-count').textContent=count;$('#job-state').textContent=state;};
 $('#accept-job').addEventListener('click',()=>{if(!count){count=1;state='В очереди';}$('#job-message').textContent='Сохранён один демонстрационный запрос.';update();showStep(3);});
 $('#complete-job').addEventListener('click',()=>{if(!count){$('#job-message').textContent='Сначала примите тестовый запрос.';return;}state='Завершён';$('#job-message').textContent='Результат связан с тем же демонстрационным запросом.';update();showStep(5);});
 $('#replay-job').addEventListener('click',()=>{if(!count){count=1;state='В очереди';}$('#job-message').textContent='Повтор использует прежнее подтверждение. В этом примере по-прежнему одна запись задачи.';update();});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else tick();});
reduced.addEventListener('change',e=>{if(e.matches)stop();});
fetch('../cases.json').then(r=>{if(!r.ok)throw Error('Кейс не загрузился');return r.json();}).then(all=>{if(!all[project])throw Error('Кейс не найден');render(all[project]);}).catch(e=>{$('#case-summary').textContent=e.message;});
