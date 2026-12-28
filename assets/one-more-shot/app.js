'use strict';
const id=s=>document.getElementById(s);
const all=s=>Array.from(document.querySelectorAll(s));
const nav=document.querySelector('.mast nav'), links=all('.mast nav a');
function menu(on){nav.classList.toggle('show',on);id('menu').setAttribute('aria-expanded',on)}
id('menu').onclick=()=>menu(!nav.classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let previous;
function track(){
 const a=links.filter(x=>document.querySelector(x.hash).getBoundingClientRect().top<145).pop();
 if(previous!==a){previous=a;links.forEach(x=>x.classList.toggle('here',x===a))}
}
window.addEventListener('scroll',track,{passive:true});track();
const photos=[['start','双人首帧','姐姐站在左边，弟弟倚在照相馆吧台右侧'],['wet','姐姐反打','从弟弟肩后看姐姐的表情'],['man','弟弟反打','从姐姐肩后看弟弟的表情']];
let frame=0;
function slide(n){
 frame=(frame+n+photos.length)%photos.length;
 const [src,name,alt]=photos[frame];
 id('mainPhoto').src='../assets/one-more-shot/media/'+src+'.webp';id('mainPhoto').alt=alt;
 id('photoName').textContent=name;id('photoCount').textContent='0'+(frame+1)+' / 03';
}
id('prev').onclick=()=>slide(-1);id('next').onclick=()=>slide(1);
let timer;
function notify(msg){clearTimeout(timer);id('toast').textContent=msg;timer=setTimeout(()=>id('toast').textContent='',2800)}
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 const block=id(b.dataset.copy);
 try{await navigator.clipboard.writeText(block.textContent)}
 catch(e){
  const sel=window.getSelection(),r=document.createRange();r.selectNodeContents(block);sel.removeAllRanges();sel.addRange(r);
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  if(!ok){notify('已选中文本，请用系统复制命令');return}
  sel.removeAllRanges();
 }
 notify('提示词已复制');
});
const names={kling:'可灵 4.5',seed:'Seedance 2.6',happy:'HappyWan',early:'HappyWan 首版',grid:'可灵拼图试拍'};
const films=all('.film'),videos=films.map(a=>a.querySelector('video')),sounds=all('.film .sound');
let active=0,group=false,rate=1;
function speak(i){
 active=i;
 videos.forEach((v,j)=>{
  v.muted=j!==i;sounds[j].setAttribute('aria-pressed',j===i);
  sounds[j].querySelector('span').textContent=j===i?'原声':'听这版';
 });
 id('speaker').textContent='原声 · '+names[films[i].dataset.key];
}
function stop(){group=false;videos.forEach(v=>v.pause())}
function play(v){v.play().catch(e=>{if(e.name!=='AbortError')notify('请点播放器内的播放键继续')})}
videos.forEach((v,i)=>{
 sounds[i].onclick=()=>{speak(i);if(!group&&v.paused){stop();play(v)}};
 v.addEventListener('play',()=>{if(!group){videos.forEach(w=>{if(w!==v)w.pause()});speak(i)}});
 v.addEventListener('volumechange',()=>{if(!v.muted&&i!==active)speak(i);else if(i===active)id('speaker').textContent=v.muted?'已静音':'原声 · '+names[films[i].dataset.key]});
 v.addEventListener('ended',()=>{if(videos.every(w=>w.paused))group=false});
 v.addEventListener('pause',()=>{if(videos.every(w=>w.paused))group=false});
});
const cues=[['双人开场',0,0,0],['弟弟反打',4,3.88,3.96],['姐姐笑问',7,7.30,6.88],['特别像妈',12.75,12.15,12.1],['听完的表情',15,14.96,14.59],['低头落泪',19.25,19.55,18.35],['最后一句',25,24.59,24.75]];
const trio=document.querySelector('.trio');
function focusView(on){
 trio.classList.toggle('focused',on);
 id('focusMode').setAttribute('aria-pressed',on);
 id('focusMode').textContent=on?'展开评价':'收起评价';
 trio.scrollIntoView({block:'start'});
}
id('focusMode').onclick=()=>focusView(!trio.classList.contains('focused'));
function together(times){
 focusView(true);
 group=true;speak(active);
 videos.forEach((v,i)=>{if(times)v.currentTime=times[i];v.playbackRate=rate;play(v)});
}
cues.forEach(([label,...times])=>{
 const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',false);
 b.onclick=()=>{all('#cueList button').forEach(x=>x.setAttribute('aria-pressed',x===b));together(times)};
 id('cueList').appendChild(b);
});
id('together').onclick=()=>together(videos.some(v=>v.ended)?[0,0,0]:null);
id('allStop').onclick=stop;
id('rewind').onclick=()=>together(videos.map(v=>Math.max(0,v.currentTime-2)));
id('speed').onclick=()=>{rate=rate===1 ? 0.5 : 1;videos.forEach(v=>{v.playbackRate=rate});id('speed').setAttribute('aria-pressed',rate===.5)};
const viewer=id('viewer'),slot=id('mediaSlot');
function show(el,title){
 stop();slot.replaceChildren(el);id('caption').textContent=title;
 viewer.showModal();document.body.style.overflow='hidden';
}
all('[data-play]').forEach(b=>b.onclick=()=>{
 const v=document.createElement('video'),key=b.dataset.play;
 v.controls=true;v.playsInline=true;v.src='../assets/one-more-shot/media/'+key+'.mp4';
 if(b.dataset.time)v.currentTime=Number(b.dataset.time);
 show(v,names[key]+' · '+({kling:'双人首帧 1080p',happy:'双卡 720p',seed:'三图 720p',grid:'5 秒',early:'480p'})[key]);play(v);
});
all('[data-zoom]').forEach(b=>b.onclick=()=>{
 const pic=b.querySelector('img'),el=new Image();el.src=pic.src;el.alt=pic.alt;show(el,pic.alt);
});
id('closeView').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>{
 slot.querySelector('video')?.pause();slot.replaceChildren();document.body.style.overflow='';
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();slot.querySelector('video')?.pause()}});


// Review the same instant in the three source clips.
const timeKeys=all('[data-still]');
timeKeys.forEach(btn=>btn.onclick=()=>{
 timeKeys.forEach(b=>{const chosen=btn===b;b.setAttribute('aria-pressed',chosen);id('still-'+b.dataset.still).hidden=!chosen});
});
all('[data-cue]').forEach(b=>b.onclick=()=>{all('#cueList button')[Number(b.dataset.cue)].click()});
all('[data-ref]').forEach(b=>b.onclick=()=>{
 const el=document.querySelector('#art [data-zoom="'+b.dataset.ref+'"] img');
 if(el){const big=new Image();big.src=el.src;big.alt=el.alt;show(big,el.alt)}
});
all('[data-invite],[data-copyurl]').forEach(btn=>{
 const label=btn.textContent;
 let restore;
 btn.onclick=async()=>{
  const node=btn.parentElement.querySelector('code'),isLink=btn.hasAttribute('data-copyurl');
  try{await navigator.clipboard.writeText(node.textContent)}
  catch{
   const r=document.createRange(),sel=window.getSelection();
   r.selectNodeContents(node);sel.removeAllRanges();sel.addRange(r);
   let ok=false;try{ok=document.execCommand('copy')}catch{}
   if(!ok){notify('已选中，请手动复制');return}
   sel.removeAllRanges();
  }
  clearTimeout(restore);btn.textContent='已复制';
  notify(isLink?'邀请链接已复制':'已复制邀请码 '+node.textContent);
  restore=setTimeout(()=>{btn.textContent=label},2000);
 };
});
