/* B edition. Use real headings and links, never maintain a second inventory of offers or posts. */
(() => {
  const root=document.documentElement;
  const page=root.dataset.echo;
  const $=q=>document.querySelector(q);
  const lang=()=>Math.max(0,['zh','en','ja','ko','ru'].indexOf(root.lang.split('-')[0]));
  const labels={
    toc:['本页导航','On this page','ページ内目次','페이지 내 이동','На этой странице'],
    files:['网盘文件','Drive files','配布ファイル','공유 파일','Файлы'],
    agent:['Agent 资料','Agent resources','エージェント資料','에이전트 자료','Материалы по агентам'],
    briefing:['简报归档','Briefing archive','過去のニュース','브리핑 보관함','Архив сводок'],
    latest:['最新内容','Latest','最新情報','최신 콘텐츠','Новое'],
    offers:['主推平台','Featured','注目のサービス','추천 플랫폼','Рекомендуем'],

  };
  // Put the two homepage partners side by side in DOM and keyboard order.
  const rh=$('.featured-top .hero-card, .promo-hero');
  const zz=$('.featured-bottom .featured-card a[href*="api.seedance.nz"],.promo-grid .promo-card a[href*="api.seedance.nz"]')?.closest('.featured-card,.promo-card');
  if(rh && zz){
    const duo=rh.closest('.featured-top')||document.createElement('div');
    if(!duo.isConnected){rh.before(duo);duo.append(rh)}
    duo.classList.add('echo-duo');
    zz.parentElement.classList.add('echo-secondary');
    zz.classList.add('echo-zz');
    duo.append(zz);
    rh.classList.add('echo-rh');
  }
  if(page==='home')return;
  if(page==='library' && document.body.classList.contains('ds-gallery')){
    // A CDN failure should leave a functional prompt card. Never substitute a different preview.
    const unavailable=img=>{if(img.matches?.('img.p-img'))img.classList.add('echo-missing')};
    document.addEventListener('error',e=>unavailable(e.target),true);
    for(const img of document.querySelectorAll('img.p-img')) if(img.complete&&!img.naturalWidth) unavailable(img);
  }
  const toc=[];
  function add(el,key,label){
    if(!el)return;
    if(!el.id)el.id=key;
    toc.push({el,key:label,source:el.querySelector('.section-title h2')});
  }
  if(page==='resources'){
    add($('.res-grid'),'files','files');add($('#agent'),'agent','agent');add($('#briefing'),'briefing','briefing');
    if(location.hash.startsWith('#search=')) window.addEventListener('load',()=>$('#briefing').scrollIntoView({behavior:'instant'}));
  }
  if(page==='benefits'){
    const groups=document.querySelectorAll('.section');
    for(const [i,g] of groups.entries()){
      if(!g.querySelector('.section-title h2')||g.hidden||g.id==='scnet-1111')continue;
      add(g,i===0?'offers':'category-'+i,i===0?'offers':null);
    }
  }
  if(page==='knowledge'){
    add($('#latest'),'latest','latest');
    for(const g of document.querySelectorAll('#docSections .section[id]'))add(g,g.id);
  }
  let nav=null;
  if(toc.length){
    nav=document.createElement('nav');
    nav.className='echo-toc';
    nav.setAttribute('translate','no');
    for(const item of toc){
      const a=document.createElement('a');
      a.href='#'+item.el.id;
      nav.append(a);item.a=a;
    }
    $('.page-header').after(nav);
  }
  if(page==='videos'){
    nav=$('.chip-nav');
    if(nav){$('.page-header').after(nav);nav.classList.add('echo-toc');nav.setAttribute('role','navigation')}
  }
  const labelMenus=()=>{
    if(nav)nav.setAttribute('aria-label',labels.toc[lang()]);
    for(const item of toc){
      const title=item.key?labels[item.key][lang()]:item.source?.innerText.trim();
      item.a.textContent=title||item.el.id;
    }
  };
  labelMenus();
  new MutationObserver(labelMenus).observe(root,{attributes:true,attributeFilter:['lang']});
  const donate=$('#donateBtn');
  if(donate && donate.tagName==='DIV'){
    donate.tabIndex=0;
    donate.setAttribute('role','button');
    donate.setAttribute('aria-haspopup','dialog');
    donate.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();donate.click()}
    });
  }
  // Align incoming fragments after the localized headings and top bar have settled.
  if(nav && location.hash && !location.hash.startsWith('#search=')){
    const id=location.hash.slice(1);
    window.addEventListener('load',()=>requestAnimationFrame(()=>{
      if(location.hash.slice(1)===id)document.getElementById(id)?.scrollIntoView({behavior:'instant'});
    }),{once:true});
  }
})();