// Adapted from the portfolio film, origin/careerfilm.js.
(()=>{
const host=document.querySelector('.story');
if(!host)return;
const path=new URL('assets/',document.currentScript.src).href;
const canvas=host.querySelector('canvas'),g=canvas.getContext('2d');
const pi=Math.PI,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,t)=>a+(b-a)*t;
const stars=Array.from({length:380},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
const emblem=new Image();emblem.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+CiAgPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9IiMxNTVlNzUiLz4KICA8cGF0aCBkPSJNMTkgMTdoMTdjOC4zIDAgMTQgNS4yIDE0IDEyLjUgMCA1LTIuOCA4LjktNy4yIDEwLjhMNTEgNTFIMzkuNmwtNy05LjZoLTMuNFY1MUgxOVYxN1ptMTAuMiA4LjR2OC4yaDYuMmMyLjkgMCA0LjYtMS41IDQuNi00LjFzLTEuNy00LjEtNC42LTQuMWgtNi4yWiIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4K';
const visuals={};
for(const [id,file] of Object.entries({dark:'cases/clinic-platform-home-hq',kc:'kc',search:'search'})){
 const im=visuals[id]=new Image(); im.src=path+file+'.png';im.onload=()=>paint();
}
const chapters=[["Источники", 12.5, "Google Ads, Meta Ads, сайт клиники, Bitrix24, CDS и 1С передают данные в общее хранилище.", 38], ["Слои", 15.25, "RAW хранит историю. ODS показывает текущее состояние. DDS связывает записи. MART готовит витрины для отчётов.", 50.5], ["Airflow", 6, "Airflow запускает загрузки по расписанию и управляет зависимостями между задачами.", 65.75], ["Путь записи", 11, "Пример на тестовых данных. Проследите путь одного обращения из Битрикс24 через PostgreSQL и ClickHouse в Power BI.", 71.75], ["Сверка", 14, "В отчёте не хватает обращения. Возвращаемся к истории в CRM и видим, что статус изменился на «Только дубли».", 82.75], ["Сервер", 7.75, "На физическом сервере Hetzner я разделил платформу данных, шлюз Power BI и зарплатное приложение между виртуальными машинами.", 96.75], ["Технологии", 6.5, "Airflow управляет загрузкой, PostgreSQL хранит версии записей, ClickHouse формирует витрины.", 104.5], ["Витрины", 16.75, "Из ClickHouse данные поступают в Power BI, портал, приложения менеджеров и ИИ-помощники.", 111], ["Вопросы", 7, "Руководитель хочет узнать, сколько обращений поступило и хватает ли сотрудников в смене.", 17.5], ["Портал", 13.5, "На портале можно найти отчёт контакт-центра и посмотреть нагрузку за день. Цифры в демонстрации заменены.", 24.5], ["CDS", 10, "План процедур в CDS и визуализация клиники.", 127.75], ["Финал", 9, "Матвей Шитвов · BI Engineer", 137.75], ["География", 10.5, "Аналитическая платформа для международной сети клиник.", 0], ["Кабинет", 7, "Рабочее место руководителя и портал отчётов.", 10.5]];
function type(txt,x,y,sz,weight,col='#f4f9ff',space=-1){
 g.fillStyle=col;g.font=weight+' '+sz+'px Manrope';g.letterSpacing=space+'px';g.fillText(txt,x,y)
}
function fade(x){g.fillStyle='rgba(2,7,15,'+cl(x)+')';g.fillRect(0,0,1920,1080)}
function dot(x,y,r,col){
 g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=col;g.fill()
}
function glow(x,y,r,col){
 let f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col);f.addColorStop(1,'#0eb6ff00');dot(x,y,r,f)
}
const colors=['#77f9ed','#79bfff','#b3acff','#ffc594']
function team(a,u,t){
 
 glow(1300,539,495,'#165472aa')
 let ready=ease((a-.65)/1.8)
 g.save();g.globalAlpha=ease(a/.6)*(1-ease((a-3.85)/.42))
 type('6 источников данных',122,129,58,650,'#fff',-1.6)
 g.restore()
 g.save();g.translate(1300,540);let mag=1+u*.09+.8*ease((a-4.02)/.64);g.scale(mag,mag);g.translate(-1300,-540)
 for(let j=0;j<6;j++){
 let y=248+j*126,appear=ease((a-j*.19)/.63),col=colors[j%4]
 g.globalAlpha=appear;type(['Google Ads','Meta Ads','Сайт клиники','Bitrix24','CDS','1С'][j],153,y+17,51,600,'#f4fcff',-1.6)
 for(let h=0;h<15;h++){
 function pos(z){
 const envelope=Math.sin(z*pi)
 let phi=z*6+t*.9+h*.33+j
 return [677+z*625,y+(540-y)*ease(z)+envelope*(Math.sin(phi)*54+Math.cos(phi*1.6)*26+(h-7)*4.5)]
 }
 g.beginPath();let max=ease((a-.05-j*.17-h*.009)/1.6)
 for(let z=0;z<=60;z++){let [x,v]=pos(max*z/60);g.lineTo(x,v)}
 g.lineWidth=h===7?2.3:1.04;g.strokeStyle=col;g.globalAlpha=appear*(h===7?.74:.18);g.stroke()
 for(let p=0;p<3;p++){
 let q=(t*.36+h*.177+p*.333)%1
 if(q>max)continue
 let [x,y]=pos(q);g.globalAlpha=appear*(.5+.45*Math.sin(h*21+p));dot(x,y,h%4===0?3.7:2,col)
 if(!(h%4))glow(x,y,21,col+'77')
 }
 }
 g.globalAlpha=appear;dot(677,y,7,col);glow(677,y,28,col+'66')
 }
 g.globalAlpha=ready
 glow(1300,540,217,'#59f9ff77')
 for(let j=0;j<9;j++){
 g.strokeStyle='rgba(142,243,255,'+(.34-.03*j)+')';g.lineWidth=1.5
 g.beginPath();g.ellipse(1300,540,135+j*9,88+j*8,t*.43+j*.7,0,pi*2);g.stroke()
 }
 if(emblem.naturalWidth)g.drawImage(emblem,1224,464,152,152)
 type('Единое',1495,528,45,670);type('хранилище',1495,587,45,670)
 g.restore()
}
function haze(t,bx=1290){
 const bg=g.createRadialGradient(bx,491,0,bx,502,1090)
 bg.addColorStop(0,'#0b354b');bg.addColorStop(.55,'#062033');bg.addColorStop(1,'#020a16')
 g.fillStyle=bg;g.fillRect(0,0,1920,1080)
 for(let [x,y,z,f] of stars){g.fillStyle='rgba(156,204,245,'+(.03+.19*z)+')';g.fillRect((1920*x+9*f*t)%1920,y*1080,1.9,1.9)}
}
function lineD(x,y,X,Y,c,n=1){
 g.strokeStyle=c;g.lineWidth=n;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
}
function housing(t){
 haze(t)
 let k=Math.min(3,Math.floor(t/3)),z=t%3
 const codes=['RAW','ODS','DDS','MART'],names=['Исходные записи','Актуальное состояние','Связанные данные','Готовые витрины']
 const facts=[['Сохраняем исходные записи','и историю их изменений.'],['Берём текущую версию записи,','приводим поля к единому виду.'],['Связываем факты, события','и справочники по ключам.'],['Считаем показатели по дням,','клиникам и направлениям.']]
 const hints=['PostgreSQL   /   Зеркало Битрикса','PostgreSQL   /   current и подготовка в stg','PostgreSQL   /   Факты и справочники dds','ClickHouse   /   Витрины для аналитики']
 type('КОРПОРАТИВНОЕ ХРАНИЛИЩЕ ДАННЫХ',113,119,29,640,'#96ede9',2.4)
 type('Как устроено хранилище',108,223,63,680,'#fff',-1.6)
 const angle=.49+(t<.004?t*1000-4:t)*.037
 function projectD(x,y,z){
  const u=x*Math.cos(angle)-z*Math.sin(angle),v=x*Math.sin(angle)+z*Math.cos(angle)
  const scale=2450/(2450-v*.65+y*.18)
  return [1350+u*scale,535+(y*.94+v*.324)*scale]
 }
 for(let n=3;n>=0;n--){
 let h=(n-1.5)*175,lit=t<.004?.78:Math.max(0,1-Math.abs(n-(k+ease((z-2.37)/.63)*(k===3?0:1))))
 let p=(x,z)=>projectD(x,h,z)
 let color=n===3?'#ffc18a':'#82f8fa'
 let poly=[p(-280,-210),p(280,-210),p(280,210),p(-280,210)]
 g.beginPath();poly.forEach(q=>g.lineTo(...q));g.closePath();g.fillStyle='rgba(19,80,109,'+(.18+.30*lit)+')';g.fill()
 g.strokeStyle=lit>.4?color:'#32708b';g.lineWidth=1.6+lit;g.stroke()
 for(let j=1;j<14;j++){
 lineD(...p(-280,-210+j*30),...p(280,-210+j*30),'#99e7ff28')
 if(j<10)lineD(...p(j*56-280,-210),...p(j*56-280,210),'#99e7ff28')
 }
 for(let m=0;m<122;m++){
 let a=Math.sin(m*34.74)*245,b=Math.cos(m*80.1)*178,[x,y]=p(a,b)
 g.globalAlpha=.16+lit*.48;dot(x,y,1.5+lit*1.35,color);g.globalAlpha=1
 if(n>0&&m%3===0){
 let q=(m*.191+(t<.004?t*1000-4:t)*.5)%1
 let [X,Y]=projectD(a,h-q*175,b)
 lineD(X,Y,...projectD(a,h-q*175-34,b),color+'25')
 dot(X,Y,1.65,color);if(m%4===0)glow(X,Y,14,color+'51')
 }
 }
 const [xx,yy]=p(280,-210)
 lineD(xx,yy,1732,yy,color+'75',1.25)
 dot(xx,yy,4,color)
 type(codes[n],1750,yy+11,31,680,lit>.4?color:'#90b0c2')
 }
 if(t<.004){
 g.save();g.globalAlpha=ease(t*1800)*ease((.004-t)*1700)
 type('4 слоя данных',108,476,87,680,'#87f3f5',-2)
 type('От исходной записи',114,610,53,600)
 type('до показателя в отчёте',114,680,53,600)
 g.restore()
 }g.save();g.globalAlpha=t<.004?0:ease(z/.24)*ease((3.02-z)/.25)
 type(codes[k],108,476,126,680,k===3?'#ffc18a':'#87f3f5',-3)
 type(names[k],115,560,52,640)
 facts[k].forEach((txt,i)=>type(txt,118,670+53*i,38,500,'#c9e2ec',-.3))
 type(hints[k],118,852,29,600,'#94dae7',0)
 g.restore()
 
}
function overnight(t){
 haze(t)
 g.fillStyle='#010d1cca';g.fillRect(0,0,1920,1080)
 glow(500,530,880,'#00486f65')
 type('РАСПИСАНИЕ DAG    /    МОСКОВСКОЕ ВРЕМЯ',120,141,31,640,'#97ede8',2)
 type('Ночные задачи Airflow',112,268,78,670,'#fff',-1.9)
 const rows=[['00:35','Сверка счетов','Обновляем записи и сверяем данные с источником.'],['01:20','Контакт-центр','Проверяем свежесть данных и пересчитываем витрины.']]
 for(let i=0;i<2;i++){
 let prog=ease((t-i*2.7-.18)/.78),y=468+219*i
 g.save();g.globalAlpha=.25+.75*prog
 type(rows[i][0],117,y,87,580,i?'#ffd4a2':'#9cefee',-1)
 type(rows[i][1],502,y-30,47,670)
 type(rows[i][2],503,y+35,35,500,'#d0e7f2',-.42)
 lineD(124,y+92,1793,y+92,'#96eaff35',1.3)
 let a=ease((t-i*2.7-.25)/2.74)
 lineD(124,y+92,124+1669*a,y+92,i?'#ffc487':'#72f1ed',2)
 glow(124+1669*a,y+92,47,'#59f9ff88');dot(124+1669*a,y+92,5,'#fff')
 g.restore()
 }
 type('Изменения лидов из Битрикса загружаются дважды в час.',120,910,35,540,'#b4d7e6',-.4)
 fade(Math.max(1-ease(t/.48),ease((t-6.57)/.43)))
}
function clients(t){
 haze(t,765)
 type('CLICKHOUSE    /    ВИТРИНЫ ДАННЫХ',115,125,29,600,'#97ede8',2.5)
 type('Кто использует данные',112,231,69,680)
 let names=['Power BI','Внутренний портал','Приложения менеджеров','ИИ-агенты']
 let desc=['Визуализация показателей','Единый доступ к отчётам','Сборка приложений с помощью ИИ','Анализ подготовленных данных']
 type('Очищенные',117,561,56,660);type('данные',117,630,56,660,'#9beff4')
 for(let j=0;j<4;j++){
 const y=347+j*163, col=colors[j]
 for(let h=0;h<19;h++){
 function pos(q){return[488+472*q,569+(y-569)*ease(q)+Math.sin(q*pi)*(Math.sin(q*7+t*.96+h*.43)*32+Math.cos(q*8+h*.45-t)*27+(h-9)*5)]}
 g.beginPath();let m=ease((t-[0,1.8,5.15,11.45][j]-h*.01)/1.6)
 for(let k=0;k<=54;k++)g.lineTo(...pos(m*k/54))
 g.strokeStyle=col+'39';g.lineWidth=1.4;g.stroke()
 for(let k=0;k<2;k++){let q=(t*.46+h*.279+k*.5)%1;if(q>m)continue;let [X,Y]=pos(q);dot(X,Y,2.1,col);if(h%3===0)glow(X,Y,20,col+'77')}
 }
 g.save();g.globalAlpha=.1+.9*ease((t-[0,1.8,5.15,11.45][j]-.65)/.85)
 dot(965,y,7,col);glow(965,y,54,col+'77')
 type(names[j],1021,y+1,47,660,col,-.8)
 type(desc[j],1023,y+52,32,490,'#d2e6ef',0)
 g.restore()
 }
 fade(Math.max(1-ease(t/.48),ease((t-16.27)/.48)))
}

function questions(t){
 g.save();full(visuals.dark,1.04+t*.006);g.fillStyle='rgba(1,11,23,.84)';g.fillRect(0,0,1920,1080)
 glow(410,548,1040,'#00668c51')
 type('КОНТАКТ-ЦЕНТР    /    ЗАДАЧА РУКОВОДИТЕЛЯ',124,178,32,650,'#9bedea',2)
 let words=['Сколько обращений поступило?','Как меняется нагрузка?','Хватает ли сотрудников в смене?']
 for(let j=0;j<3;j++){
  let a=ease((t-[.65,2.77,4.27][j])/.46),y=383+188*j
  g.save();g.globalAlpha=a;type('0'+(j+1),127,y,40,630,'#95e8e7')
  type(words[j],288,y+22*(1-a),76,630,'#ffffff',-2)
  lineD(128,y+62,130+1588*a,y+62,'#9bccd64f',2);g.restore()
 }
 g.restore();fade(Math.max(1-ease(t/.45),ease((t-6.57)/.43)))
}
function stack2(t){
 haze(t,1470)
 type('HETZNER    /    PROXMOX',122,148,34,620,'#96ede9',3)
 type('Открытый стек платформы',115,278,81,680,'#fff',-2)
 const items=[['Apache Airflow','Управление загрузкой'],['PostgreSQL','Хранение записей и их версий'],['ClickHouse','Расчёт показателей и витрины']]
 for(let j=0;j<3;j++){
 let a=ease((t-.35-j*.43)/.75),y=458+150*j
 g.save();g.globalAlpha=a
 lineD(128,y+51,128+1645*a,y+51,'#97e6ff55',2)
 type(items[j][0],121,y,60,650,colors[j],-1)
 type(items[j][1],873,y,45,510,'#e1eff8',-.6)
 glow(129+1645*a,y+51,32,'#95effc88');g.restore()
 }
 g.save();g.globalAlpha=ease((t-2.85)/.62)
 type('Хранилище и обработку данных можно перенести к другому провайдеру.',126,941,38,580,'#b9e8ef',-.4)
 g.restore();fade(Math.max(1-ease(t/.4),ease((t-6.12)/.38)))
}
function full(img,scale=1,x=.5,y=.5){
 const W=1920*scale,H=W*img.height/img.width
 g.drawImage(img,960-x*W,540-y*H,W,H)
}
function cursor(x,y,z=1){
 g.save();g.translate(x,y);g.scale(z,z);g.fillStyle='#051527';g.strokeStyle='white';g.lineJoin='round';g.lineWidth=2.2;g.shadowColor='#0309148c';g.shadowBlur=6
 g.beginPath();g.moveTo(0,0);for(let [x,y] of [[1,38],[10,29],[20,44],[26,41],[18,26],[33,25]])g.lineTo(x,y)
 g.closePath();g.stroke();g.fill();g.restore()
}
function badge(t,label,x=68){
 g.save();g.globalAlpha=ease(t/.45)
 g.fillStyle='#051321ee';g.fillRect(x,915,Math.max(470,label.length*20+68),93)
 type(label,x+30,975,34,610,'#ecffff',-.5);g.restore()
}
function usePortal(t){
 g.fillStyle='#081526';g.fillRect(0,0,1920,1080)
 if(t<2.1){
 full(visuals.dark)
 const q=ease(t/1.76)
 cursor(979+833*q,570-450*q-79*Math.sin(q*pi),1-.26*Math.exp(-350*(t-1.88)**2))
 }else if(t<5.55){
 g.save();g.filter='blur(8px) brightness(50%)';full(visuals.dark,1.04);g.restore()
 const q=ease((t-2.1)/.4),z=1.95+.15*q
 g.save();g.translate(960,478);g.scale(z,z);g.translate(-358,-86)
 g.drawImage(visuals.search,21,19,672,137,21,19,672,137)
 const k=cl((t-2.51)/1.23)
 if(k<1){
 g.fillStyle='#e7f7ff';g.fillRect(65+58*k,38,64*(1-k),21)
 g.fillStyle='#f0faff';g.fillRect(24,79,665,73)
 g.fillStyle='#016484';g.fillRect(66+58*k,41,1,16)}
 const m=ease((t-3.85)/1.22)
 cursor(202-103*m,55+m*56,.68-.15*Math.exp(-260*(t-5.22)**2))
 g.restore()
 }else{
 let a=t-5.55,move=ease((a-1.4)/3.06)
 g.fillStyle='#edf9fe';g.fillRect(0,0,1920,1080)
 full(visuals.kc,1+1.06*move,.5-.149*move,.5+.23*move)
 let y=369+146*move
 if(a>3.9){let reach=ease((a-3.9)/1.4);cursor(1200-211*reach,824-123*reach)}
 badge(a,'284 обращения за день    /    Синтетические данные (NDA)')
 }
 fade(Math.max(1-ease(t/.3),ease((t-13.52)/.48)))
}
function trace(t){
 const back=t>=15,j=back?t-15:t,ink=back?'#ffc18a':'#84eff4'
 const bg=g.createRadialGradient(950,490,40,950,485,1040)
 bg.addColorStop(0,back?'#092639':'#0a3147');bg.addColorStop(1,'#020917')
 g.fillStyle=bg;g.fillRect(0,0,1920,1080)
 for(let [x,y,z,f] of stars){
 const px=(1920*x+9*f*t)%1920
 g.fillStyle='rgba(156,204,245,'+(.03+.16*z)+')';g.fillRect(px,y*1080,1.9,1.9)
 }
 const pts=[218,700,1190,1695],labels=['Битрикс24','PostgreSQL','ClickHouse','Power BI']
 const checks=['Карточка лида','Сырой слой  /  RAW','Факты и витрины','Отчёт КЦ']
 const timing=back?[0,3.2,5.75,9.37,15]:[0,2.5,7.3,11.4,15]
 let k=timing.findLastIndex(x=>x<=j),idx=back?3-k:k
 let phase=k+ease((j-timing[k+1]+.9)/.9)
 const pos=back?3-phase:phase
 const Y=477
 type(back?'02    /    ОБРАТНАЯ ПРОВЕРКА':'01    /    ПУТЬ ДАННЫХ',118,130,30,670,ink,2.5)
 g.textAlign='right';type('ЛИД  № 1042     /     ДЕМО',1803,130,29,640,'#afcddc',1);g.textAlign='left'
 type(back?'Почему обращение не попало в итог?':'Путь обращения от CRM до отчёта',114,248,74,650,'#fff',-2)
 for(let p=0;p<3;p++){
 const start=pts[p],width=pts[p+1]-start
 for(let h=0;h<23;h++){
 function point(q){
 let phi=6*q+t*.65+h*.33+p
 return [start+q*width,Y+Math.sin(q*pi)*(Math.sin(phi)*35+Math.cos(phi*1.6)*23+(h-11)*4)]
 }
 g.beginPath()
 for(let n=0;n<=64;n++)g.lineTo(...point(n/64))
 g.lineWidth=h==11?2:1.15;g.globalAlpha=h===11?.36:.083;g.strokeStyle=ink;g.stroke()
 let q=(j*.23+h*.393)%1
 if(back)q=1-q
 const [x,y]=point(q)
 g.globalAlpha=.6;dot(x,y,h%4===0?2.7:1.6,ink);g.globalAlpha=1
 }
 }
 for(let n=0;n<4;n++){
 let x=pts[n],v=1-cl(Math.abs(pos-n))
 glow(x,Y,57+v*88,ink+(v>.2?'72':'30'))
 dot(x,Y,7+v*10,ink)
 g.strokeStyle=ink;g.globalAlpha=.32+.68*v;g.lineWidth=1.6;g.beginPath();g.arc(x,Y,23+v*14,0,2*pi);g.stroke();g.globalAlpha=1
 g.textAlign='center';type(labels[n],x,390,44,660,v>.5?ink:'#e9f4f9',-.75);type(checks[n],x,596,31,520,'#c7dfeb',-.2);g.textAlign='left'
 }
 const cur=Math.min(3,Math.max(0,pos)),f=Math.min(2,Math.floor(cur)),X=mix(pts[f],pts[f+1],cur-f)
 for(let m=0;m<8;m++)glow(X+(back?1:-1)*m*7,Y,24-m*2,ink+'5a')
 dot(X,Y,10,'#fff')
 const ff=[
 ['Почему цифры расходятся?','Условный пример    /    Один лид не вошёл в итог.'],
 ['Проверяем загрузку','В зеркале есть запись № 1042 и история её изменений.'],
 ['Проверяем витрину','По ID лида находим запись и проверяем правило расчёта.'],
 ['В отчёте 284 обращения','Проверим, почему одно обращение не попало в итог.']]
 const rr=[
 ['Сверяем состав показателя','Начинаем с даты и подразделения, затем открываем детализацию.'],
 ['В ClickHouse есть запись № 1042','Сверяем статус лида с правилом подсчёта обращений.'],
 ['Сравниваем версии записи','09:12   Новый лид                  09:37   Только дубли'],
 ['В CRM изменился статус','Статус «ТОЛЬКО ДУБЛИ» исключает лид из числа обращений.']]
 const [title,desc]=back?rr[k]:ff[k]
 g.save();g.globalAlpha=ease((j-timing[k])/.28)*ease((timing[k+1]-j)/.32)
 type(title,116,785,57,665,'#f8fcff',-1)
 type(desc,120,866,38,525,ink,-.22)
 g.restore()
 g.fillStyle='#7798a754';g.fillRect(120,954,1680,1)
 type(back?'Синтетические данные     /     ID и время вымышлены':'История записей в PostgreSQL     /     Код расчётов и миграции схем в Git',120,1013,27,520,'#b3cbd8',0)
 fade(Math.max(1-ease(t/.48),ease((t-29.54)/.46)))
}
function transfer(t){
 let a=t-4.5,u=a/6.5
 
 glow(500,520,882,'#10587599')
 type('Инфраструктура на выделенном сервере',100,138,63,650,'#fff',-2)
 const cx=325,cy=580
 if(emblem.naturalWidth)g.drawImage(emblem,cx-77,cy-77,154,154)
 g.textAlign='center';type('Proxmox',cx,719,45,650);g.textAlign='left'
 for(let i=0;i<3;i++){
 let y=315+258*i,p=ease((a-.08)/1.41),arrive=ease((a-1.42)/.51),ink=['#89ecef','#a1b5ff','#ffc599'][i]
 g.beginPath()
 for(let n=0;n<104;n++){
 let q=n/103;g.lineTo(403+q*512,cy+(y-cy)*ease(q))
 }
 g.strokeStyle=ink+'7c';g.lineWidth=2;g.stroke()
 for(let k=0;k<12;k++){
 let q=k===0?p:((a*.49+k*.082)%1)
 if(q>p)continue
 let x=403+q*512,z=cy+(y-cy)*ease(q)
 glow(x,z,k?24:67,ink+'75');dot(x,z,k?3.6:9,ink)
 }
 g.fillStyle='#102639';g.beginPath();g.roundRect(916,y-100,893,200,30);g.fill()
 g.fillStyle=ink;g.fillRect(954,y-49,4,98)
 type(['Платформа данных','Шлюз Power BI','Зарплатное приложение'][i],996,y-13,44,670)
 type(['Хранилище и витрины','Подключение к данным','Отдельная среда'][i],996,y+45,31,520,'#b8cfdf',-.25)
 g.save();g.globalAlpha=arrive
 g.textAlign='right';type(['01','02','03'][i],1749,y+19,50,690,ink,-1)
 g.restore()
 }
 type('Hetzner    /    Три виртуальные машины на одном физическом сервере',103,1014,30,530,'#c9e6f4',0)
 fade(Math.max(1-ease(a/.5),ease((a-6.02)/.48)))
}

const order=[12,13,8,9,0,1,2,3,4,5,6,7,10,11];
const tabs=host.querySelector('.chapters'),toggle=host.querySelector('.run'),slider=host.querySelector('input'),summary=host.querySelector('.summary');
let i=0,time=4,last=0,frame,visible=false,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const clips=document.createElement('video');
clips.muted=true;clips.playsInline=true;clips.preload='none';
const drawClip=()=>{if(i>=10&&clips.readyState>=2)g.drawImage(clips,0,0,canvas.width,canvas.height)};
clips.onseeked=drawClip;
function paint(){
 if(i>=10){
   g.resetTransform();
   slider.value=time/chapters[i][1]*1000;
   if(!playing&&clips.src)clips.currentTime=chapters[i][3]+time;
   drawClip();return;
 }
 const t=time,dur=chapters[i][1],u=t/dur;
 g.setTransform(canvas.width/1920,0,0,canvas.height/1080,0,0);
 g.clearRect(0,0,1920,1080);g.save();
 const v=.65+u*(dur-1.3);
 switch(i){
 case 0:{let a=Math.min(3.76,.7+t*.57);team(a,a/4.5,t);break}
 case 1:housing(.34+11.33*u);break;
 case 2:overnight(v*7/6);break;
 case 3:trace(.65+13.8*u);break;
 case 4:trace(15.65+13.8*u);break;
 case 5:transfer(4.5+v*6.5/7.75);break;
 case 6:stack2(v);break;
 case 7:clients(v);break;
 case 8:if(visuals.dark.naturalWidth)questions(v);break;
 case 9:if(Object.values(visuals).every(im=>im.naturalWidth))usePortal(v*14/13.5);break;
 }
 g.restore();slider.value=u*1000;
}
function choose(n,t=0){
 i=n;time=t;
 clips.pause();
 if(i>=10){
  g.resetTransform();g.clearRect(0,0,canvas.width,canvas.height);
  if(!clips.src)clips.src=path+'film/platform.mp4';
  clips.currentTime=chapters[i][3]+time;
  if(playing&&visible)clips.play().catch(()=>{});
 }
 [...tabs.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(i===order[k])));
 summary.textContent=chapters[i][2];canvas.setAttribute('aria-label',summary.textContent);
 const link=host.querySelector('[data-seek]');if(link)link.dataset.seek=chapters[i][3];
 paint();
}
function tick(now){
 const dt=now-last;
 if(dt>=40){last=now;if(i>=10){time=Math.max(0,clips.currentTime-chapters[i][3]);if(clips.ended)time=chapters[i][1]}else time+=Math.min(.1,dt/1000);if(time>=chapters[i][1]-.02)choose(order[(order.indexOf(i)+1)%order.length]);else paint()}
 frame=requestAnimationFrame(tick);
}
function schedule(){
 cancelAnimationFrame(frame);toggle.textContent=playing?'Пауза':'Продолжить';
 if(visible&&playing&&!document.hidden&&!document.querySelector('dialog[open]')){
  if(i>=10)clips.play().catch(()=>{});
  frame=requestAnimationFrame(tick);
 }else clips.pause();
}
order.forEach(n=>{const [title,duration]=chapters[n];
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>choose(n,playing?.1:duration*.65);tabs.append(b);
});
toggle.onclick=()=>{playing=!playing;schedule()};
slider.oninput=()=>{playing=false;schedule();time=slider.value/1000*chapters[i][1];paint()};
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(host);
new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',schedule);
choose(0,playing?2.3:5);schedule();document.fonts.ready.then(paint);
})();
