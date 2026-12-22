(() => {
  const prefix=document.body.dataset.base||'';
  const filmModal = document.querySelector('#film-modal');
  const film = document.querySelector('#film');
  const captions = film.querySelector('track');
  document.querySelectorAll('[data-film]').forEach(button => button.addEventListener('click', () => {
    filmModal.showModal();
    if (!film.src) {
      captions.src = location.protocol === 'file:' ? 'data:text/vtt;base64,V0VCVlRUCgowMDowMC41MzAgLS0+IDAwOjAyLjUyMArQktGB0LXQvCDQv9GA0LjQstC10YIhINCc0LXQvdGPINC30L7QstGD0YIg0JzQsNGC0LLQtdC5LgoKMDA6MDIuNTgwIC0tPiAwMDowMy44ODAK0K8gQkkt0LjQvdC20LXQvdC10YAuCgowMDowMy45NDAgLS0+IDAwOjA2LjM5MArQodC10LPQvtC00L3RjyDRhdC+0YfRgyDQv9C+0LrQsNC30LDRgtGMINCy0LDQvArQsNC90LDQu9C40YLQuNGH0LXRgdC60YPRjiDQv9C70LDRgtGE0L7RgNC80YMsCgowMDowNi40NTAgLS0+IDAwOjEwLjY2MArQutC+0YLQvtGA0YPRjiDRjyDRgNCw0LfRgNCw0LHQvtGC0LDQuyDQtNC70Y8g0LzQtdC20LTRg9C90LDRgNC+0LTQvdC+0LkK0YHQtdGC0Lgg0LrQu9C40L3QuNC6INCyINGH0LXRgtGL0YDRkdGFINGB0YLRgNCw0L3QsNGFLgoKMDA6MTAuNzIwIC0tPiAwMDoxMi44MTAK0JTQsNCy0LDQudGC0LUg0L/RgNC10LTRgdGC0LDQstC40Lwg0YHQuNGC0YPQsNGG0LjRji4KCjAwOjEyLjg3MCAtLT4gMDA6MTUuNDkwCtCS0Ysg0YDRg9C60L7QstC+0LTQuNGC0LUg0YHQtdGC0YzRjiDQutC70LjQvdC40LoK0Lgg0YXQvtGC0LjRgtC1INC/0L7QvdGP0YLRjCwKCjAwOjE1LjU1MCAtLT4gMDA6MTguNzgwCtC90LDRgdC60L7Qu9GM0LrQviDRjdGE0YTQtdC60YLQuNCy0L3QviDRgNCw0LHQvtGC0LDQtdGCCtCy0LDRiCDQutC+0L3RgtCw0LrRgi3RhtC10L3RgtGALgoKMDA6MTguODQwIC0tPiAwMDoyMC43MzAK0KHQutC+0LvRjNC60L4g0L7QsdGA0LDRidC10L3QuNC5INC/0L7RgdGC0YPQv9C40LvQvj8KCjAwOjIwLjc5MCAtLT4gMDA6MjIuMjYwCtCa0LDQuiDQvNC10L3Rj9C10YLRgdGPINC90LDQs9GA0YPQt9C60LA/CgowMDoyMi4zMjAgLS0+IDAwOjI0LjY3MArQlNC+0YHRgtCw0YLQvtGH0L3QviDQu9C4INGB0L7RgtGA0YPQtNC90LjQutC+0LIg0LIg0YHQvNC10L3QtT8KCjAwOjI0LjczMCAtLT4gMDA6MjguNTQwCtCU0LvRjyDQvtGC0LLQtdGC0LAg0L3QsCDRjdGC0Lgg0LLQvtC/0YDQvtGB0Ysg0LLQsNC8INC00L7RgdGC0LDRgtC+0YfQvdC+CtC+0YLQutGA0YvRgtGMINC60L7RgNC/0L7RgNCw0YLQuNCy0L3Ri9C5INC/0L7RgNGC0LDQuwoKMDA6MjguNjAwIC0tPiAwMDozMC42MzAK0Lgg0LLRi9Cx0YDQsNGC0Ywg0L3QtdC+0LHRhdC+0LTQuNC80YvQuSDQvtGC0YfRkdGCLgoKMDA6MzAuNjkwIC0tPiAwMDozNC44MjAK0JjQvNC10L3QvdC+INGC0LDQutC+0Lkg0LjQvdGB0YLRgNGD0LzQtdC90YIg0LTQu9GPINC/0YDQuNC90Y/RgtC40Y8K0YPQv9GA0LDQstC70LXQvdGH0LXRgdC60LjRhSDRgNC10YjQtdC90LjQuSDRjyDQuCDRgdC+0LfQtNCw0LsuCgowMDozNC44ODAgLS0+IDAwOjM4LjA4MArQndC+INC00LDQstCw0LnRgtC1INC/0L7RgdC80L7RgtGA0LjQvCwK0YfRgtC+INGB0YLQvtC40YIg0LfQsCDRjdGC0LjQvNC4INGG0LjRhNGA0LDQvNC4LgoKMDA6MzguMTQwIC0tPiAwMDo0MS40NTAK0JIg0L7RgdC90L7QstC1INC/0LvQsNGC0YTQvtGA0LzRiyDQu9C10LbQuNGCCtC60L7RgNC/0L7RgNCw0YLQuNCy0L3QvtC1INGF0YDQsNC90LjQu9C40YnQtSDQtNCw0L3QvdGL0YUuCgowMDo0MS41MTAgLS0+IDAwOjQ1LjA1MArQodC10LPQvtC00L3RjyDQvtC90L4g0L7QsdGK0LXQtNC40L3Rj9C10YIg0LTQsNC90L3Ri9C1CtC40Lcg0YjQtdGB0YLQuCDRgNCw0LfQu9C40YfQvdGL0YUg0LjRgdGC0L7Rh9C90LjQutC+0LIuCgowMDo0NS4xMTAgLS0+IDAwOjQ4LjczMArQn9GA0Lgg0Y3RgtC+0Lwg0LDRgNGF0LjRgtC10LrRgtGD0YDQsCDQv9C+0LfQstC+0LvRj9C10YIK0L/QvtC00LrQu9GO0YfQsNGC0Ywg0L3QvtCy0YvQtSDRgdC40YHRgtC10LzRiwoKMDA6NDguNzkwIC0tPiAwMDo1MC44NDAK0L/QviDQvNC10YDQtSDRgNCw0LfQstC40YLQuNGPINCx0LjQt9C90LXRgdCwLgoKMDA6NTAuOTAwIC0tPiAwMDo1NC42MjAK0J/RgNC10LbQtNC1INGH0LXQvCDQv9C+0L/QsNGB0YLRjCDQsiDQvtGC0YfRkdGCLCDQtNCw0L3QvdGL0LUK0L/RgNC+0YXQvtC00Y/RgiDQvdC10YHQutC+0LvRjNC60L4g0Y3RgtCw0L/QvtCyINC+0LHRgNCw0LHQvtGC0LrQuC4KCjAwOjU0LjY4MCAtLT4gMDA6NTguMDQwCtCh0L3QsNGH0LDQu9CwINC80Ysg0YHQvtGF0YDQsNC90Y/QtdC8INC40YHRhdC+0LTQvdGL0LUg0LfQsNC/0LjRgdC4CtC4INC40YHRgtC+0YDQuNGOINC40LfQvNC10L3QtdC90LjQuS4KCjAwOjU4LjEwMCAtLT4gMDE6MDEuMDIwCtCX0LDRgtC10Lwg0L/RgNC40LLQvtC00LjQvCDQtNCw0L3QvdGL0LUK0Log0LXQtNC40L3QvtC80YMg0YTQvtGA0LzQsNGC0YMsCgowMTowMS4wODAgLS0+IDAxOjAyLjgyMArRgdCy0Y/Qt9GL0LLQsNC10Lwg0LjRhSDQvNC10LbQtNGDINGB0L7QsdC+0LkKCjAxOjAyLjg4MCAtLT4gMDE6MDYuMjIwCtC4INGE0L7RgNC80LjRgNGD0LXQvCDQsNC90LDQu9C40YLQuNGH0LXRgdC60LjQtSDQstC40YLRgNC40L3RiwrQsiBDbGlja0hvdXNlLgoKMDE6MDYuMjgwIC0tPiAwMTowOS42OTAK0JLRgdC10Lwg0Y3RgtC40Lwg0L/RgNC+0YbQtdGB0YHQvtC8INGD0L/RgNCw0LLQu9GP0LXRggpBcGFjaGUgQWlyZmxvdy4KCjAxOjA5Ljc1MCAtLT4gMDE6MTIuNTMwCtCd0L4g0L3QsNGB0LrQvtC70YzQutC+INC80Ysg0LzQvtC20LXQvArQtNC+0LLQtdGA0Y/RgtGMINGN0YLQuNC8INC00LDQvdC90YvQvD8KCjAxOjEyLjU5MCAtLT4gMDE6MTQuNDQwCtCS0LXRgNC90ZHQvNGB0Y8g0Log0L3QsNGI0LXQvNGDINC/0YDQuNC80LXRgNGDLgoKMDE6MTQuNTAwIC0tPiAwMToxOC4yNDAK0JTQvtC/0YPRgdGC0LjQvCwg0LzRiyDQvtCx0L3QsNGA0YPQttC40LvQuCDRgNCw0YHRhdC+0LbQtNC10L3QuNC1CtC80LXQttC00YMg0L7RgtGH0ZHRgtC+0Lwg0Lgg0JHQuNGC0YDQuNC60YHQvtC8LgoKMDE6MTguMzAwIC0tPiAwMToyMC41NzAK0JHQu9Cw0LPQvtC00LDRgNGPINGC0L7QvNGDLCDQutCw0Log0Y8g0YHQv9GA0L7QtdC60YLQuNGA0L7QstCw0LsK0YXRgNCw0L3QuNC70LjRidC1LAoKMDE6MjAuNjMwIC0tPiAwMToyNC4zMzAK0LzRiyDQvNC+0LbQtdC8INC/0YDQvtC50YLQuCDQstC10YHRjCDQv9GD0YLRjArQsiDQvtCx0YDQsNGC0L3QvtC8INC90LDQv9GA0LDQstC70LXQvdC40LguCgowMToyNC4zOTAgLS0+IDAxOjI3LjY3MArQntGCINC60L7QvdC60YDQtdGC0L3QvtCz0L4g0L/QvtC60LDQt9Cw0YLQtdC70Y8g0LIg0L7RgtGH0ZHRgtC1CtC00L4g0LjRgdGF0L7QtNC90L7QuSDQt9Cw0L/QuNGB0LgKCjAxOjI3LjczMCAtLT4gMDE6MzAuMDQwCtC4INC40YHRgtC+0YDQuNC4INC10ZEg0LjQt9C80LXQvdC10L3QuNC5LgoKMDE6MzAuMTAwIC0tPiAwMTozMS43MDAK0Jgg0LLQvtGCINC80Ysg0LLQuNC00LjQvCDQv9GA0LjRh9C40L3Rgy4KCjAxOjMxLjc2MCAtLT4gMDE6MzQuMDAwCtCe0LHRgNCw0YnQtdC90LjQtSDQsdGL0LvQviDQvtGC0LzQtdGH0LXQvdC+INC60LDQuiDQtNGD0LHQu9GMCgowMTozNC4wNjAgLS0+IDAxOjM3LjA4MArQuCDQv9C+0Y3RgtC+0LzRgyDQvdC1INC/0L7Qv9Cw0LvQvgrQsiDQuNGC0L7Qs9C+0LLRi9C5INGA0LDRgdGH0ZHRgi4KCjAxOjM3LjE0MCAtLT4gMDE6NDEuNDIwCtCS0YHRjiDQuNC90YTRgNCw0YHRgtGA0YPQutGC0YPRgNGDINGPINGA0LDQt9Cy0LXRgNC90YPQuwrQvdCwINCy0YvQtNC10LvQtdC90L3QvtC8INGE0LjQt9C40YfQtdGB0LrQvtC8INGB0LXRgNCy0LXRgNC1IEhldHpuZXIsCgowMTo0MS40ODAgLS0+IDAxOjQ0LjUyMArQuNGB0L/QvtC70YzQt9GD0Y8gUHJveG1veArQuCDQvtGC0LrRgNGL0YLRi9C5INGB0YLQtdC6INGC0LXRhdC90L7Qu9C+0LPQuNC5LgoKMDE6NDQuNTgwIC0tPiAwMTo0OC4wNDAK0K3RgtC+INC/0L7Qt9Cy0L7Qu9GP0LXRgiDQvdCw0Lwg0YHQvtGF0YDQsNC90Y/RgtGMINC60L7QvdGC0YDQvtC70YwK0L3QsNC0INC40L3RhNGA0LDRgdGC0YDRg9C60YLRg9GA0L7QuQoKMDE6NDguMTAwIC0tPiAwMTo1MS4yNTAK0Lgg0YHQvdC40LbQsNGC0Ywg0LfQsNCy0LjRgdC40LzQvtGB0YLRjArQvtGCINC60L7QvdC60YDQtdGC0L3QvtCz0L4g0L/QvtGB0YLQsNCy0YnQuNC60LAuCgowMTo1MS4zMTAgLS0+IDAxOjUyLjU1MArQmCDRgdCw0LzQvtC1INC40L3RgtC10YDQtdGB0L3QvtC1LgoKMDE6NTIuNjEwIC0tPiAwMTo1Ni42ODAK0JLQvtC30LzQvtC20L3QvtGB0YLQuCDQv9C70LDRgtGE0L7RgNC80Ysg0LTQsNC70LXQutC+INCy0YvRhdC+0LTRj9GCCtC30LAg0YDQsNC80LrQuCDQutC70LDRgdGB0LjRh9C10YHQutC+0LkgQkkt0LDQvdCw0LvQuNGC0LjQutC4LgoKMDE6NTYuNzQwIC0tPiAwMjowMC45NDAK0KHQtdCz0L7QtNC90Y8g0L3QsCDQvtGB0L3QvtCy0LUg0LzQvtC40YUg0LLQuNGC0YDQuNC9CtC80LXQvdC10LTQttC10YDRiyDRgdCw0LzQvtGB0YLQvtGP0YLQtdC70YzQvdC+INGB0L7Qt9C00LDRjtGCCgowMjowMS4wMDAgLS0+IDAyOjAzLjA4MArQv9GA0LjQu9C+0LbQtdC90LjRjyDRgSDQv9C+0LzQvtGJ0YzRjiDQmNCYLdCw0LPQtdC90YLQvtCyLgoKMDI6MDMuMTQwIC0tPiAwMjowNS4wNzAK0JAg0YHQsNC80Lgg0LDQs9C10L3RgtGLINC80L7Qs9GD0YIg0YDQsNCx0L7RgtCw0YLRjAoKMDI6MDUuMTMwIC0tPiAwMjowOC4xMjAK0YEg0YPQttC1INC+0YfQuNGJ0LXQvdC90YvQvNC4CtC4INC/0L7QtNCz0L7RgtC+0LLQu9C10L3QvdGL0LzQuCDQtNCw0L3QvdGL0LzQuC4KCjAyOjA4LjE4MCAtLT4gMDI6MTEuMjQwCtCf0LXRgNC10LQg0LLQsNC80Lgg0LXRidGRINC+0LTQvdCwINC90LDRiNCwINGA0LDQt9GA0LDQsdC+0YLQutCwIOKAlCBDRFMuCgowMjoxMS4zMDAgLS0+IDAyOjE0LjUwMArQodC10LnRh9Cw0YEg0LzRiyDRgtC10YHRgtC40YDRg9C10Lwg0LXRkQrQsiDQvtC00L3QvtC8INC40Lcg0LzQtdC00YbQtdC90YLRgNC+0LIKCjAyOjE0LjU2MCAtLT4gMDI6MTcuODIwCtC4INCyINC/0LXRgNGB0L/QtdC60YLQuNCy0LUg0L/Qu9Cw0L3QuNGA0YPQtdC8CtC30LDQvNC10L3QuNGC0Ywg0LXRjiDQkdC40YLRgNC40LrRgS4KCjAyOjE3Ljg4MCAtLT4gMDI6MjEuMzIwCtCc0L7RjyDQt9Cw0LTQsNGH0LAg0LrQsNC6IEJJLdC40L3QttC10L3QtdGA0LAg4oCUCtGB0LTQtdC70LDRgtGMINGC0LDQuiwg0YfRgtC+0LHRiyDQsdC40LfQvdC10YEKCjAyOjIxLjM4MCAtLT4gMDI6MjUuNzEwCtC80L7QsyDQv9GA0LjQvdC40LzQsNGC0Ywg0YDQtdGI0LXQvdC40Y8g0L3QsCDQvtGB0L3QvtCy0LUg0LTQsNC90L3Ri9GFLArQutC+0YLQvtGA0YvQvCDQvNC+0LbQvdC+INC00L7QstC10YDRj9GC0YwuCg==' : captions.dataset.src;
      film.src = prefix+'assets/film/platform.mp4';
    }
    film.currentTime=Number(button.dataset.seek||0);
    film.play().catch(() => { /* Keep native controls available if playback requires a second tap. */ });
  }));
  filmModal.addEventListener('close', () => film.pause());

  if(document.body.dataset.mode){
    filmModal.querySelector('.close-dialog').onclick=()=>filmModal.close();
    if(document.body.dataset.mode==='warehouse')return;
  }
  const node=document.querySelector('#model'),panel=node.closest(".showroom");
  const spin=document.querySelector('#spin'),note=document.querySelector('#model-note');
  const choices=document.querySelectorAll('[data-machine]');
  const names={warehouse:'Корпоративное хранилище данных',film:'Рабочее место',earth:'NASA Earth Observatory · Black Marble 2016',atlas:'Атлас тела'};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!reduced.matches,visible=true,ready=false,drag,frame,last=0;
  let zoom=1,scene='earth',angle=0,tilt=0,phase=-.68,revision=0;
  const engine=new Promise((ok,no)=>{
    const script=document.createElement('script');
    script.src=prefix+'assets/viewer.js';script.onerror=no;
    script.onload=()=>ok(window.createStudio(node));document.head.append(script);
  });
  let viewer;
  function toggle(value){
    playing=value;
    spin.innerHTML=playing?'<svg width="18" height="18" viewBox="0 0 18 18"><path stroke="currentColor" stroke-width="2.5" d="M6 3v12M12 3v12"/></svg>':'▶';spin.title=playing?'Остановить вращение':'Запустить вращение';
    spin.setAttribute('aria-label',playing?'Остановить вращение':'Запустить вращение');
    schedule();
  }
  function schedule(){
    cancelAnimationFrame(frame);
    if(ready&&visible&&!document.hidden&&!document.querySelector('dialog[open]'))frame=requestAnimationFrame(draw);
  }
  function draw(now){
    const dt=Math.min(.07,(now-last)/1000);
    if(playing&&!drag&&now-last<32){frame=requestAnimationFrame(draw);return;}
    last=now;
    if(playing&&!drag)phase+=dt*(scene==='film'?.28:scene==="earth"?.063:.19);
    const yaw=angle+(scene==='film'?.48*Math.sin(phase):scene==='warehouse'?.48*Math.sin(phase):phase);
    viewer.draw(yaw,tilt,zoom);
    if(playing&&!drag)schedule();
  }
  function reset(){
    angle=tilt=0;zoom=1;phase=scene==='film'?-.68:scene==='atlas'?-.36:.24;
    schedule();
  }
  async function select(name){
    const id=++revision;
    scene=panel.dataset.scene=name;
    if(desk)desk.firstChild.nodeValue=name==='film'?'Вернуться к глобусу ':'Рабочее место в 3D ';
    document.querySelectorAll('[data-detail]').forEach(x=>x.hidden=x.dataset.detail!==(name==='film'?'earth':name));
    node.setAttribute('aria-label',names[name]+'. Вращайте мышью или стрелками. Home возвращает исходный вид.');
    ready=false;cancelAnimationFrame(frame);
    reset();
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.machine===(name==='film'?'earth':name))));
    note.nextElementSibling.hidden=name!=='atlas';
    note.textContent='Загрузка…';
    node.style.backgroundImage='';
    node.style.backgroundSize='cover';
    if(node.querySelector('canvas'))node.querySelector('canvas').hidden=true;
    try{
      viewer=await engine;
      if(id!==revision)return;
      await viewer.select(name,id);
      if(id!==revision)return;
      node.querySelector('canvas').hidden=false;
      node.style.backgroundImage='';
      ready=true;spin.disabled=false;
      note.textContent=name==='atlas'?'Атлас тела · ':'Потяните, чтобы повернуть';
      schedule();
    }catch(error){
      if(id!==revision)return;
      console.warn(error);spin.disabled=true;
      node.style.backgroundImage='url('+prefix+'assets/'+name+'-preview.webp)';
      node.style.backgroundSize='contain';note.textContent=names[name];
    }
  }
  const desk=document.querySelector('#desk-view');
  if(desk)desk.onclick=()=>select(scene==='film'?'earth':'film');
  choices.forEach(b=>b.onclick=()=>select(b.dataset.machine));
  spin.onclick=()=>toggle(!playing);
  function turn(dx,dy){
    angle+=dx;tilt=Math.min(.55,Math.max(-.17,tilt+dy));schedule();
  }
  node.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    node.setPointerCapture(e.pointerId);drag=e;
  };
  node.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    turn((drag.clientX-e.clientX)*4/node.clientWidth,(e.clientY-drag.clientY)*1.5/node.clientHeight);drag=e;
  };
  node.onlostpointercapture=()=>{drag=null;schedule()};
  node.onkeydown=e=>{
    const d={ArrowLeft:[.2,0],ArrowRight:[-.2,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[e.key];
    if(d)turn(...d);else if(e.key==='Home')reset();else return;
    e.preventDefault();
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(node);
  new ResizeObserver(schedule).observe(node);
  new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',schedule);
  reduced.onchange=()=>toggle(!reduced.matches);
  const zoomBy=step=>{zoom=Math.min(1.75,Math.max(.7,zoom+step));schedule()};
  document.querySelector('#minus').onclick=()=>zoomBy(-.15);
  document.querySelector('#plus').onclick=()=>zoomBy(.15);
  document.querySelector('#reset').onclick=reset;
  document.querySelector('#backview').onclick=()=>{toggle(false);phase=Math.PI;angle=tilt=0;zoom=1.15;schedule()};
  toggle(playing);select(document.body.dataset.mode||(['atlas','warehouse','film'].includes(location.hash.slice(1))?location.hash.slice(1):'earth'));
})();
