'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const steps = [
 {scene:'01 Intro',outfit:'jacket',office:'black',caption:'Впишусь в ваш коллектив?'},
 {scene:'02 Shirt',outfit:'shirt',office:'black',caption:'А так?'},
 {scene:'03 Hoodie',outfit:'hoodie',office:'black',caption:'Может быть, так?'},
 {scene:'04 Pivozavr',outfit:'pivozavr',office:'black',caption:'Ну так-то точно впишусь!'},
 {scene:'05 Office',outfit:'pivozavr',office:'classic',caption:'А в рабочее пространство впишусь?'},
 {scene:'06 Open space',outfit:'pivozavr',office:'open',caption:'А в это?'},
 {scene:'07 Loft',outfit:'pivozavr',office:'loft',caption:'А может быть, в это?'},
 {scene:'08 Bali',outfit:'pivozavr',office:'bali',caption:'Ну так-то точно впишусь. Полный мэч.'}
];
const officeFiles={black:null,classic:'classic-office.png',open:'open-space.png',loft:'grunge-office.png',bali:'bali-remote.png'};
const outfitAlt={jacket:'Матвей в пиджаке',shirt:'Матвей в голубой рубашке',hoodie:'Матвей в сером худи',pivozavr:'Матвей в футболке Пивозавр'};
let sceneIndex=0,activePerson=0,currentOutfit='jacket',currentOffice='black',timer,playing=!reduceMotion.matches,controlsOpen=false;
function chooseOutfit(outfit){
 if(outfit!==currentOutfit){const imgs=[$('#person-a'),$('#person-b')],next=1-activePerson;imgs[next].src='assets/'+outfit+'.png';imgs[next].alt=outfitAlt[outfit];imgs[next].classList.add('active');imgs[activePerson].classList.remove('active');imgs[activePerson].alt='';activePerson=next;currentOutfit=outfit;}
 $$('#outfit-selector button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.outfit===outfit)));
}
function chooseOffice(office){currentOffice=office;$('#environment').style.backgroundImage=officeFiles[office]?`url("assets/${officeFiles[office]}")`:'none';$$('#environment-selector button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.office===office)));}
function displayStep(){const s=steps[sceneIndex];chooseOutfit(s.outfit);chooseOffice(s.office);$('.portrait-stage').dataset.scene=s.scene;$('#fitting-caption').textContent=controlsOpen?'Готово':s.caption;}
function schedule(){clearTimeout(timer);if(playing&&!document.hidden&&!controlsOpen&&$('#portrait-modal').open)timer=setTimeout(()=>{sceneIndex=(sceneIndex+1)%steps.length;displayStep();schedule();},3000);}
function updatePause(){const b=$('#pause-carousel');b.textContent=playing?'Пауза':'Продолжить';b.setAttribute('aria-pressed',String(!playing));}
$('#pause-carousel').addEventListener('click',()=>{playing=!playing;if(playing){controlsOpen=false;$('#fitting-controls').hidden=true;$('#fitting-caption').setAttribute('aria-expanded','false');displayStep();}updatePause();schedule();});
$('#fitting-caption').addEventListener('click',()=>{controlsOpen=!controlsOpen;playing=false;$('#fitting-controls').hidden=!controlsOpen;$('#fitting-caption').textContent=controlsOpen?'Готово':steps[sceneIndex].caption;$('#fitting-caption').setAttribute('aria-expanded',String(controlsOpen));updatePause();schedule();});
$$('[data-outfit]').forEach(b=>b.addEventListener('click',()=>{playing=false;chooseOutfit(b.dataset.outfit);updatePause();schedule();}));
$$('[data-office]').forEach(b=>b.addEventListener('click',()=>{playing=false;chooseOffice(b.dataset.office);updatePause();schedule();}));
document.addEventListener('visibilitychange',schedule);reduceMotion.addEventListener('change',e=>{if(e.matches){playing=false;updatePause();schedule();}});
const portraitModal=$('#portrait-modal');
$('#portrait-open').addEventListener('click',()=>{portraitModal.showModal();schedule();});
portraitModal.addEventListener('close',schedule);
updatePause();
const fixtures={A:{spend:3000,clicks:1000,conversions:50},B:{spend:4000,clicks:1400,conversions:70},C:{spend:5000,clicks:1600,conversions:80}};
const format=n=>n.toLocaleString('ru-RU');
$$('[data-campaign]').forEach(b=>b.addEventListener('click',()=>{
 const selected=b.dataset.campaign,keys=selected==='All'?Object.keys(fixtures):[selected];
 for(const field of ['spend','clicks','conversions'])$('#metric-'+field).textContent=format(keys.reduce((sum,k)=>sum+fixtures[k][field],0));
 $$('[data-campaign]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 $$('[data-bar]').forEach(x=>{const value=keys.includes(x.dataset.bar)?fixtures[x.dataset.bar].spend:0;x.querySelector('span').textContent=format(value);x.querySelector('i').style.height=(value/5000*100)+'%';x.querySelector('i').style.background=value?'var(--blue)':'#d9dad6';});
 $('.bars').setAttribute('aria-label',keys.map(k=>`Кампания ${k} — ${fixtures[k].spend} условных единиц`).join(', '));
}));
const resumeModal=$('#resume-modal');let resumeLoaded=false,lastFocus,previousHash='';
async function loadResume(){
 if(resumeLoaded)return;const r=await fetch('resume.json');if(!r.ok)throw Error('Не удалось открыть резюме.');const data=await r.json(),article=$('#resume-reader');
 const photo=document.createElement('img');photo.src='assets/cv-original.png';photo.className='cv-photo';photo.alt='Матвей Шитвов, исходное фото для резюме';article.append(photo);
 for(const block of data.blocks){
 const n=document.createElement(block.tag);if(block.className)n.className=block.className;
 const link=(text,url)=>{const a=document.createElement('a');a.textContent=text;a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener';}n.append(a);};
 if(block.text==='Telegram @br0Okie · GitHub'){link('Telegram @br0Okie','https://t.me/br0Okie');n.append(' · ');link('GitHub','https://github.com/rogancon');}
 else if(block.text==='Портфолио дашбордов · Примеры дашбордов клиники'){link('Портфолио дашбордов','https://drive.google.com/drive/folders/1nKeCLzATgaEtjfIMGfOCh2mwCGCC6PMb');n.append(' · ');link('Примеры дашбордов клиники','https://drive.google.com/drive/folders/1mb5GaHEyv7ruxbDMMmyTJXSdkhf9CJiM');}
 else {let cursor=0;for(const match of block.text.matchAll(/https:\/\/[^\s]+/g)){n.append(block.text.slice(cursor,match.index));link(match[0],match[0]);cursor=match.index+match[0].length;}n.append(block.text.slice(cursor));}
 article.append(n);
}
 resumeLoaded=true;
}
function openResume(){lastFocus=document.activeElement;previousHash=location.hash==='#resume'?'':location.hash;if(!resumeModal.open)resumeModal.showModal();history.replaceState(null,'','#resume');loadResume().catch(e=>{$('#resume-reader').textContent=e.message+' Файлы можно скачать кнопками выше.';});}
$$('[data-open-resume]').forEach(b=>b.addEventListener('click',openResume));
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.close).close()));
resumeModal.addEventListener('close',()=>{history.replaceState(null,'',location.pathname+location.search+previousHash);lastFocus?.focus();});
for(const dialog of $$('dialog'))dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
$$('[data-resume-view]').forEach(b=>b.addEventListener('click',()=>{const pdf=b.dataset.resumeView==='pdf';$('#resume-reader').hidden=pdf;$('#resume-pdf').hidden=!pdf;if(pdf&&!$('#resume-pdf iframe').getAttribute('src'))$('#resume-pdf iframe').src='files/Matvey-Shitvov-Data-Engineer.pdf#view=FitH';$$('[data-resume-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
$('#share-resume').addEventListener('click',async()=>{const url=new URL(location.href);url.hash='resume';try{await navigator.clipboard.writeText(url.href);$('#share-status').textContent='Ссылка на резюме скопирована';}catch(e){$('#share-status').textContent='Ссылка на резюме: '+url.href;}});
$('#open-ai-demo').addEventListener('click',()=>$('#ai-modal').showModal());
$('#export-demo').addEventListener('click',()=>{const csv='\ufeffКампания;Расход условных единиц;Клики;Конверсии\r\n'+Object.entries(fixtures).map(([k,v])=>`${k};${v.spend};${v.clicks};${v.conversions}`).join('\r\n')+'\r\n';const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='demo-campaigns.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#demo-export-status').textContent='Готово: CSV на синтетических данных. Сообщения в Bitrix24 не отправлялись.';});
if(location.hash==='#resume')openResume();
