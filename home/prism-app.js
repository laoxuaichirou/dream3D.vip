(() => {
'use strict';
const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const refs = window.HOME_LINKS;
const langs = ['zh','en','ja','ko','ru'];
let lang='zh', slide=0, filter='all', expanded=false, started=false;
const t = k => window.homeLabels[k]?.[langs.indexOf(lang)] || k;
const esc = v => String(v??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => String(s).normalize('NFKC').toLowerCase().replace(/[\s_+\-·.]/g,'');
const local = href => window.LOCAL_PREVIEW && !/^https:/.test(href) && href.endsWith('/') ? href+'index.html' : href;
const link = (url,body,cls='') => {
  if(url==='#compare')return '<button type="button" class="'+cls+'" data-film aria-haspopup="dialog">'+body+'</button>';
  const ext=url.startsWith('https://');
  return '<a class="'+cls+'" href="'+esc(local(url))+'"'+(ext?' target="_blank" rel="noopener" title="'+esc(t('newTab'))+'"':'')+'>'+body+'</a>';
};
const paths={
 right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',up:'M5.5 18.5l13-13M6.5 5.5h12v12',
 forward:'M3 12h17m-7-7 7 7-7 7',down:'M5 9l7 7 7-7',x:'M6 6l12 12M18 6 6 18',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16.2 16.2l5.1 5.1',
 copy:'M9 6.5h9.5q2.5 0 2.5 2.5v9.5q0 2.5-2.5 2.5H9q-2.5 0-2.5-2.5V9Q6.5 6.5 9 6.5M3 15V5q0-2 2-2h10',
 check:'M4 12l5.3 5.3L20 6.5',
 res:'M4.5 5h5l2.2 2.5H19q2.5 0 2.5 2.5v7q0 2.5-2.5 2.5H5q-2.5 0-2.5-2.5V7Q2.5 5 4.5 5M3 11h18',
 perks:'M3 9h18v4H3zM5 13v5q0 2 2 2h10q2 0 2-2v-5M12 9V20M12 9C11 1 5 2 5 5.5Q5 9 12 9C13 1 19 2 19 5.5Q19 9 12 9',
 tests:'M9 3h6M10 3v6l-6 9q-1.4 3 2 3h12q3.4 0 2-3l-6-9V3M8 14h8',
 learn:'M12 6q-4-2.5-9-1.5v14q5-1 9 1.5 4-2.5 9-1.5v-14Q16 3.5 12 6v14',
 clip:'M5 5h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M10 9l5 3-5 3z',
 kit:'M4.5 7h15q2 0 2 2v9q0 2-2 2h-15q-2 0-2-2V9q0-2 2-2M8 7V5q0-2 2-2h4q2 0 2 2v2M3 12h18M12 12v3',
 pack:'M12 2l9 5v10l-9 5-9-5V7zM3.5 7.5l8.5 5 8.5-5M12 12.5v9M8 5l8 4.7',
 models:'M12 2l10 5.5L12 13 2 7.5zM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5',
 prompts:'M6 3h8l5 5v11q0 2-2 2H6q-2 0-2-2V5q0-2 2-2M13 3v6h6M8 13h7M8 17h4',
 agent:'M6 7h12q3 0 3 3v7q0 3-3 3H6q-3 0-3-3v-7q0-3 3-3M12 7V3m-1 0h2M8 12v2m8-2v2M1 12v3m22-3v3',
 image:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M3 17l5-5 3 3 4-5 6 6M8 8h.1',
 frame:'M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4M7 9h10v6H7z',
 makeVideo:'M5 5h8q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M15 10l6-4v12l-6-4',
 skills:'M10 4q0 6 7 8-7 2-7 8-1-6-8-8 7-2 8-8M19 2v6m-3-3h6m-3 11v5m-2.5-2.5h5',
 hair:'M4 12Q2 3 12 3t8 9v3q0 6-8 6t-8-6zM4 13q7-1 9-7 1 5 7 6M9 14v1m6-1v1',
 prompt:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M15 4v16M7 9l3 3-3 3'
};
const icon=k=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[k]+'"/></svg>';
// One link per file. A dated addition may refresh an older or undated base record.
// At equal dates keep core-record precedence, matching the existing publishing flow.
const postsByFile=new Map();
for(const x of [...(typeof SITE_DOC_ADDITIONS!=='undefined'?SITE_DOC_ADDITIONS:[]),...(typeof DOC_DB!=='undefined'?DOC_DB:[])]){
  if(!x.file || !/^(?:articles\/[\w.-]+\.html|[\w.-]+\.html|[\w-]+\/)$/.test(x.file))continue;
  const old=postsByFile.get(x.file);
  if(!old || (x.date||'')>=(old.date||'')){
    postsByFile.set(x.file,{...x,kind:'articles',url:x.file});
  }
}
const articles=Array.from(postsByFile.values());
const byDate=(a,b)=>String(b.date||'').localeCompare(String(a.date||''));
const videos=Array.from(new Map((typeof VIDEO_DB!=='undefined'?VIDEO_DB:[]).filter(x=>/^BV\w+$/.test(x.bv))
  .map(x=>[x.bv,{...x,kind:'video',url:'https://www.bilibili.com/video/'+x.bv}])).values()).sort(byDate);
const title=x=>((lang!=='zh'&&x['t_'+lang])||x.t||'').replace(/信息简报$/,'');
const liveTitle=x=>'<span lang="'+((x['t_'+lang] && lang!=='zh')?lang:'zh-CN')+'">'+esc(title(x))+'</span>';
const driveKeys=['clip','kit','pack','models','prompts','agent'];
const info={pack:'lite',models:'modelTip',prompts:'promptsTip'};
const extra=[['aix','AIX'],['comp','CompShare'],['silicon','硅基流动','SiliconFlow'],['ren','任推邦','Rentuibang']];
const apps=[['image','Gary Image'],['frame','Gary Frame'],['makeVideo','Gary Video'],['skills','AIGC Skills'],['hair','GaryHair'],['prompt','Gary Prompt']];
const slides=[
  ['res',window.mobileEdition.originalCover,refs.clip.href,'#drives'],
  ['perks','art/cinema-scenes.webp','#benefits','benefits.html'],
  ['tests','zaipai/media/happy-hold.webp','#compare','#picks'],
  ['learn','art/prism-study.webp','articles/midjourney-tutorial.html','knowledge.html']
];
const copyButton=k=>'<button type="button" class="copy" data-copy="'+k+'" aria-label="'+t('copy')+' · '+t(k)+' · '+refs[k].code+'"><span>'+t('code')+' <b>'+refs[k].code+'</b></span>'+icon('copy')+'</button>';
function setSlide(i){
  slide=(i+slides.length)%slides.length;
  const [,img,primary,secondary]=slides[slide];
  $('.spotlight').dataset.slide=slide;
  $('#heroImage').src=window.mobileEdition.cover(slide,img);
  $('#slideTitle').textContent=t('hero'+slide);
  $('#slideDesc').textContent=window.mobileEdition.summary(slide,lang,t('intro'+slide));
  $('#heroActions').innerHTML=link(primary,esc(t('open'+slide))+icon(slide===0?'up':'forward'),'primary')
    +(slide===0?copyButton('clip'):'')+link(secondary,esc(t('more'+slide))+icon(secondary.startsWith('#')?'down':'right'),'secondary');
  all('#choices button').forEach((b,n)=>b.setAttribute('aria-pressed',String(slide===n)));
  $('#steps').innerHTML='<b>0'+(slide+1)+'</b> / 04';
}
function drive(k){
  return '<div class="drive '+k+'">'+link(refs[k].href,'<i aria-hidden="true">'+window.studioMark(k)+'</i><strong>'+esc(t(k))+'</strong>'+icon('up'),'openDrive')+
    (refs[k].code?copyButton(k):'<small>'+t(info[k])+'</small>')+
    (k==='pack'?'<small class="pw">'+t('pwd')+'</small>':'')+'</div>';
}
function promote(){
  const partners=[['RunningHub','rh',[[refs.cn,'dom'],[refs.globalRH,'global'],['articles/runninghub-membership-2026.html','detail']]],
    [t('zz'),'api',[[refs.zz,'go'],['zhenzhen-promo.html','zzShort']]]];
  $('.partnerGrid').innerHTML=partners.map(([name,k,links])=>'<article class="vendor '+k+'"><i aria-hidden="true">'+window.studioMark(k)+'</i><div><h3>'+esc(name)+'</h3><p>'+t(k)+'</p></div><div class="offers">'+
    links.map(([url,label])=>link(url,t(label)+icon(url.startsWith('https')?'up':'right'))).join('')+'</div>'+(k==='rh'?"<div class=\"rh-box rh-home\" translate=\"no\"><div class=\"rh-reward\"><span translate=\"no\" data-rh-t=\"benefit\">注册领取会员满减券，每日还可领取 30 创作积分。</span><span translate=\"no\" data-rh-t=\"terms\" class=\"rh-terms\">具体权益以平台福利中心为准。</span></div><div class=\"rh-row\"><span translate=\"no\" data-rh-t=\"copy\" class=\"rh-caption\">复制邀请码</span><div class=\"rh-pair\"><button type=\"button\" class=\"rh-key\" data-rh-code=\"cn-v1085\" data-rh-site=\"cn\" aria-label=\"复制国内站邀请码 cn-v1085\"><span translate=\"no\" data-rh-t=\"cn\">国内站</span><code dir=\"ltr\">cn-v1085</code><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g class=\"rh-paper\"><rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"3\"/><path d=\"M4 16a2 2 0 0 1-1-2V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 1\"/></g><path class=\"rh-check\" d=\"m4 12 5 5L20 6\"/></svg></button><button type=\"button\" data-rh-site=\"cn\" data-rh-url=\"https://www.runninghub.cn/?inviteCode=cn-v1085\" class=\"rh-share\"><span translate=\"no\" data-rh-t=\"copyLink\">复制链接</span></button></div><div class=\"rh-pair\"><button type=\"button\" class=\"rh-key\" data-rh-code=\"rh-v1394\" data-rh-site=\"ai\" aria-label=\"复制海外站邀请码 rh-v1394\"><span translate=\"no\" data-rh-t=\"ai\">海外站</span><code dir=\"ltr\">rh-v1394</code><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g class=\"rh-paper\"><rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"3\"/><path d=\"M4 16a2 2 0 0 1-1-2V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 1\"/></g><path class=\"rh-check\" d=\"m4 12 5 5L20 6\"/></svg></button><button type=\"button\" data-rh-site=\"ai\" data-rh-url=\"https://www.runninghub.ai/?inviteCode=rh-v1394\" class=\"rh-share\"><span translate=\"no\" data-rh-t=\"copyLink\">复制链接</span></button></div></div></div>":'')+'</article>').join('');
  $('#partners').innerHTML=extra.map(([key,name,en])=>link(refs[key],esc(lang==='zh'?name:en||name)+icon('up'))).join('');
}
// The same experiment has a prose article and a film gallery. Group the pair only in the feed.
const story='articles/one-more-shot.html';
function feed(){
  const rows=filter==='video'?videos:articles.filter(x=>x.date).concat(filter==='all'?videos.slice(0,3):[]).sort(byDate);
  const film=rows.find(x=>x.url==='zaipai/'), text=rows.find(x=>x.url===story);
  const pair=film && text && film.date===text.date;
  const items=rows.filter(x=>!pair||x!==film);
  $('#briefList').innerHTML=items.slice(0,expanded?items.length:7).map(x=>{
    const paired=pair && x===text;
    return '<div class="post">'+link(x.url,'<time datetime="'+esc(x.date)+'">'+esc(x.date)+'</time><strong>'+liveTitle(x)+'</strong>'+
      '<small>'+esc(t(paired?'screen':x.kind==='video'?'video':'guide'))+'</small>','postLink')+
      (paired?link(film.url,t('gallery')+icon('right'),'companion'):'')+'</div>';
  }).join('');
  $('#expand').hidden=items.length<=7;
  $('#expand').textContent=t(expanded?'less':'more');
  $('#expand').setAttribute('aria-expanded',String(expanded));
  all('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
}
const highlights=[
 ['#compare','zaipai/media/early-room.webp','AI VIDEO',['《再拍一张》三款视频模型的情绪戏对照','One More Shot · Comparing three video models','『もう一枚』3つの動画モデルを比較','〈한 장 더〉 세 영상 모델의 감정 연기','«Ещё один кадр» · Сравнение трёх моделей']],
 ['articles/midjourney-tutorial.html','assets/midjourney/bird-rhtv.png','MIDJOURNEY',['五个版本怎么选？从天宫巨鸟看画面差异','Choosing a version of Midjourney','Midjourney の5つのバージョンを選ぶ','Midjourney 다섯 버전 비교','Как выбрать версию Midjourney']],
 ['articles/qwen-image-2-1-report.html','assets/qwen-image-2-1-report/style-after.png','QWEN IMAGE',['Qwen Image 2.1 图像编辑实测','Testing Qwen Image 2.1 for image editing','Qwen Image 2.1 画像編集テスト','Qwen Image 2.1 편집 테스트','Редактирование в Qwen Image 2.1']]
];
function renderLibrary(){
  $('.features').innerHTML=highlights.map(([url,image,tag,head])=>link(url,
    '<div class="thumb"><img alt="" src="'+image+'" loading="lazy"></div><small>'+tag+'</small><h3>'+head[langs.indexOf(lang)]+icon('right')+'</h3>','feature')).join('');
  $('.filters').setAttribute('aria-label',t('filter'));
  $('.filters').innerHTML=['all','articles','video'].map(k=>'<button type="button" data-filter="'+k+'">'+t(k)+'</button>').join('');
  feed();
  $('#episodes').innerHTML=videos.slice(0,3).map(x=>link(x.url,'<div class="thumb"><img loading="lazy" alt="" src="'+esc(x.cover)+'"><small>'+esc(x.dur)+'</small></div><div><strong>'+liveTitle(x)+'</strong><time>'+esc(x.date)+'</time></div>','episode')).join('');
  $('#topics').innerHTML=[['runninghub','RunningHub'],['ai-video',t('makeVideo')],['comfyui','ComfyUI'],['agent','Agent']].map(([k,label])=>link('videos.html#'+k,label)).join('');
  $('#apps').innerHTML=apps.map(([k,name])=>link(refs[k]||'gary-prompt/','<i>'+icon(k)+'</i><div><strong>'+name+'</strong><small>'+t(k)+'</small></div>'+icon('up'),'app')).join('')+
    '<div class="app soon"><i>'+icon('res')+'</i><div><strong>Infinite Canvas</strong><small>'+t('building')+'</small></div></div>';
  $('#shortcuts').innerHTML=[
    ['knowledge.html#ai-image',t('image')],['knowledge.html#ai-video',t('makeVideo')],['knowledge.html#comfyui','ComfyUI'],
    ['knowledge.html#ai-coding','AI Coding'],['knowledge.html#storyboard',t('frame')],['knowledge.html#runninghub','RunningHub'],
    ['benefits.html#canvas','AIX'],['benefits.html#api','API'],['benefits.html#sidejob',t('side')],
    ['benefits.html',t('cloud')+' / '+t('music')+' / '+t('mirrors')],['community.html',t('community')]
  ].map(([u,n])=>link(u,esc(n))).join('');
}
const keywords={
  clip:'视频素材 视频资料 视频资源 视频网盘 视频配套 素材 配套文件 配套资源 教程素材 分享 B站老许分享 文件 网盘 下载 video assets footage archive',
  kit:'工具包 工具网盘 教程工具 安装包 插件 教程 软件 安装 B站老许工具包 下载 工具分享 tools software installer',
  pack:'ComfyUI 整合包 整合版 安装包 轻量版 安装 插件 comfyui setup installation',
  models:'模型 H3 MiniMax H3 模型下载 模型库 ComfyUI 文件模型 老许模型自取 model checkpoint lora',
  prompts:'提示词 咒语 关键词 模板 老许搜集提示词 prompts',
  agent:'Agent 智能体 安装包 Skill Hermes T8 硅基流动 DeepSeek'
};
function find(){
  const words=$('#query').value.toLowerCase().trim().split(/\s+/).map(slug).filter(Boolean);
  const match=str=>{const hay=slug(str);return words.every(x=>hay.includes(x))};
  const drives=driveKeys.filter(k=>match('网盘下载 夸克分享 云盘 资源库 quark cloud drive '+keywords[k]+t(k)+(refs[k].code||'')));
  const other=[
    ['#benefits','RunningHub · '+t('zz')+' · '+t('perks')+' API'],
    ...extra.map(([k,n,en])=>[refs[k],n+(en?' '+en:'')]),
    ...apps.map(([k,n])=>[refs[k]||'gary-prompt/',n+' · '+t(k)])].filter(([,s])=>match(s));
  const found=words.length?[...articles,...videos].filter(x=>match([x.t,x.t_en,x.cat,x.d,x.bv].join(' '))).sort(byDate):[];
  const quick=words.length?other:[];
  $('#count').textContent=words.length?t('match')+' · '+(found.length+drives.length+quick.length):t('directory');
  const items=quick.map(([url,n])=>link(url,esc(n)+icon('right'),'hit')).join('')+found.map(x=>
    link(x.url,'<small>'+t(x.kind==='video'?'video':'guide')+'</small>'+liveTitle(x)+icon('right'),'hit')).join('');
  const guide=!drives.length&&found.some(x=>x.kind==='video')?'<p class="quickDrives">'+link('#drives',t('directory')+icon('right'),'more')+link(refs.clip.href,t('clip')+icon('up'),'more')+copyButton('clip')+'</p>':'';
  $('#results').innerHTML=('<div class="driveGrid">'+drives.map(drive).join('')+'</div>')+guide+items;
  if(!drives.length && !items)$('#results').innerHTML='<p>'+t('nohits')+'</p>'+link('#drives',t('directory')+icon('right'),'more');
  $('#results').scrollTop=0;
}
function translate(code){
  if(!started)return;
  lang=langs.includes(code)?code:'zh';
  document.title='Gary Studio · '+t('res')+' / '+t('perks')+' / '+t('learn');
  all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  $('#choices').setAttribute('aria-label',t('jump'));
  $('#choices').innerHTML=slides.map(([k],i)=>'<button type="button" data-slide="'+i+'">'+icon(k)+'<span>'+t(k)+'</span></button>').join('');
  for(const k of ['next','prev'])$('#'+k).setAttribute('aria-label',t(k));
  all('.dismiss').forEach(b=>b.setAttribute('aria-label',t('close')));
  all('.ds-control:not(#lookup)').forEach(b=>b.setAttribute('aria-label',b.textContent.trim()));
  $('#navTools').textContent=t('tools');
  $('#lookup').setAttribute('aria-label',t('source'));
  $('#lookup').title=t('source')+' ( / )';
  $('#query').placeholder=t('find');
  $('#query').setAttribute('aria-label',t('find'));
  $('.films').setAttribute('aria-label',t('model'));
  all('[data-sec]').forEach(b=>b.setAttribute('aria-label',t('jumpTo')+' '+b.textContent));
  setSlide(slide);
  $('#drives .driveGrid').innerHTML=driveKeys.map(drive).join('');
  window.arrangeDriveIcons();
  promote();renderLibrary();
  window.mobileEdition.decorate(t,icon);
  if($('#searchDialog').open)find();
}
window.setLang=translate;
window.mobileEdition.bind(()=>translate(lang));
let toastTimer;
async function copy(b){
  const value=refs[b.dataset.copy].code;
  try{
    await navigator.clipboard.writeText(value);
    b.querySelector('svg').outerHTML=icon('check');
    $('#toast').textContent=t('copied')+' · '+value;
    setTimeout(()=>{if(b.isConnected)b.querySelector('svg').outerHTML=icon('copy')},1900);
  }catch(_){
    const sel=window.getSelection(),r=document.createRange();
    r.selectNodeContents(b.querySelector('b'));sel.removeAllRanges();sel.addRange(r);
    $('#toast').textContent=t('manual')+' · '+value;
  }
  const notice=$('#toast');
  (document.querySelector('dialog[open]')||document.body).append(notice);
  notice.classList.add('visible');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>notice.classList.remove('visible'),2300);
}
// Register before site-shell to provide focus navigation and respect reduced motion.
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const hash=a.getAttribute('href');
  const box=document.getElementById(hash.slice(1));if(!box)return;
  e.preventDefault();e.stopImmediatePropagation();
  document.querySelector('dialog[open]')?.close();
  $('.ds-nav').classList.remove('is-open');$('.ds-menu-toggle').setAttribute('aria-expanded','false');
  if(location.hash!==hash){try{history.pushState(null,'',location.href.split('#')[0]+hash)}catch(_){}}
  box.focus({preventScroll:true});box.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
},true);
// Reuse the three files on the experiment page. No media is requested until a visitor opens it.
function comparison(){
  const box=$('#compare'),player=box.querySelector('video');
  const models={kling:'Kling 4.5 Preview',seed:'Seedance 2.6',happy:'HappyWan Standard'};
  const mark=sec=>all('[data-sec]').forEach(b=>b.classList.toggle('at',Math.abs(+b.dataset.sec-sec)<.08));
  let position=0;
  function seek(sec){
    player.pause();position=sec;
    if(player.readyState>=1)player.currentTime=Math.min(position,player.duration);
    mark(position);
  }
  function load(k){
    player.pause();
    player.setAttribute('aria-label',models[k]);
    player.poster='zaipai/media/'+k+'.webp';
    player.src='zaipai/media/'+k+'.mp4';
    all('[data-model]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.model===k)));
  }
  player.addEventListener('loadedmetadata',()=>{if(position>0)seek(position)});
  player.addEventListener('timeupdate',()=>{if(player.readyState>=2){position=player.currentTime;mark(position)}});
  $('.films').innerHTML=Object.entries(models).map(([k,s])=>'<button type="button" data-model="'+k+'">'+s+'</button>').join('');
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-film]')){position=0;mark(0);load('kling');box.showModal();box.scrollTop=0}
    else if(e.target.dataset.model){if(player.readyState>=1)position=player.currentTime;load(e.target.dataset.model)}
    else if(e.target.dataset.sec)seek(+e.target.dataset.sec);
  });
  box.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
}
window.studioStart=()=>{
  comparison();
  started=true;
  const lookup=document.createElement('button');
  lookup.id='lookup';lookup.type='button';lookup.className='ds-control';lookup.innerHTML=icon('search');
  $('.ds-controls').prepend(lookup);
  const tool=document.createElement('a');tool.id='navTools';tool.href='#tools';
  $('.ds-links').insertBefore(tool,$('.ds-links a:last-child'));
  $('#findFiles').onclick=()=>{$('#query').value='';lookup.click()};
  all('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
  $('#bili').href=refs.bili;$('#yt').href=refs.yt;
  $('#choices').onclick=e=>{const b=e.target.closest('[data-slide]');if(b)setSlide(+b.dataset.slide)};
  $('#choices').onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    setSlide(e.key==='Home'?0:e.key==='End'?3:slide+(e.key==='ArrowLeft'?-1:1));
    $('#choices button[aria-pressed=true]').focus();
  };
  $('#next').onclick=()=>setSlide(slide+1);
  $('#prev').onclick=()=>setSlide(slide-1);
  $('.filters').onclick=e=>{if(e.target.dataset.filter){filter=e.target.dataset.filter;expanded=false;feed()}};
  $('#expand').onclick=()=>{expanded=!expanded;feed();if(!expanded)$('#latest').scrollIntoView()};
  document.addEventListener('click',e=>{
    const cp=e.target.closest('[data-copy]');if(cp)copy(cp);
    if(e.target.closest('.dismiss'))e.target.closest('dialog').close();
    const menu=$('.ds-nav');
    if(menu.classList.contains('is-open')&&!e.target.closest('.ds-menu-toggle,.ds-links')){
      menu.classList.remove('is-open');$('.ds-menu-toggle').setAttribute('aria-expanded','false');
    }
  });
  lookup.onclick=()=>{$('#searchDialog').showModal();find();$('#query').select()};
  $('#query').oninput=find;
  $('#query').onkeydown=e=>{
    if(e.key==='ArrowDown'){e.preventDefault();$('#results a')?.focus()}
  };
  $('#wechatBtn').onclick=()=>$('#wechatModal').showModal();
  all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  const modal=$('#donateModal'),support=$('#donateBtn');
  modal.querySelector('.modal-title').id='supportTitle';modal.setAttribute('aria-labelledby','supportTitle');
  const lock=()=>{const active=modal.classList.contains('show');all('main,footer,.ds-nav-shell,.ds-skip').forEach(el=>el.inert=active);
    (active?modal.querySelector('.modal-close'):support).focus()};
  new MutationObserver(lock).observe(modal,{attributes:true,attributeFilter:['class']});
  document.addEventListener('keydown',e=>{
    if(modal.classList.contains('show')){
      if(e.key==='Escape')modal.querySelector('.modal-close').click();
      if(e.key==='Tab')e.preventDefault();
      return;
    }
    if(document.querySelector('dialog[open]')||e.isComposing||e.target.closest('input,textarea,[contenteditable]'))return;
    if((e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey)||((e.ctrlKey||e.metaKey)&&e.key==='k')){
      e.preventDefault();lookup.click();
    }
  });
  if(window.LOCAL_PREVIEW)$('.ds-brand').href=$('.ds-links a').href=location.href.split('#')[0];
  const skip=$('.ds-skip');
  document.body.prepend(skip);
  translate(document.documentElement.lang.split('-')[0]);
};
})();
