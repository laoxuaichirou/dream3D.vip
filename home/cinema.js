/* The chips, codes, player, purchase information and the feed stay connected to the source site. */
(() => {
  const root=document.documentElement, page=root.dataset.cinema;
  const $=(sel,ctx=document)=>ctx.querySelector(sel);
  const many=(sel,ctx=document)=>[...ctx.querySelectorAll(sel)];
  const lang=()=>Math.max(0,['zh','en','ja','ko','ru'].indexOf(root.lang.split('-')[0]));
  if(page==='h3-price'){
    const cover=$('.video-facade');
    if(!cover)return;
    const name=()=>$('.video-cap')?.textContent.trim()||document.title;
    const parent=cover.parentElement;
    cover.setAttribute('role','button');cover.setAttribute('aria-label',name());cover.tabIndex=0;
    cover.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();cover.click();$('iframe',parent)?.focus()}
    });
    cover.addEventListener('click',()=>{$('iframe',parent)?.setAttribute('title',name())});
  }
  if(page!=='benefits')return;
  // Group destination and matching copy control without changing either listener or URL.
  for(const card of many('.section .featured-card:not(.echo-zz),.section .list-card:not(#ark-agent-plan)')){
    const links=many(':scope > .btn,:scope > button.btn-copy',card);
    if(!links.length)continue;
    const actions=document.createElement('div');actions.className='cinema-actions';
    links[0].before(actions);actions.append(...links);
  }
  const duo=$('.echo-duo');
  const extra=[];
  function translate(el,words){extra.push(()=>{el.textContent=words[lang()]})}
  if(duo){
    const rh=$('.echo-rh',duo),zz=$('.echo-zz',duo);
    if(rh){
      const labels=$('.highlights',rh),copy=$('.sub',rh);
      if(labels&&copy){
        const fold=document.createElement('details');
        fold.className='rh-intro';
        const summary=document.createElement('summary');
        translate(summary,['平台功能与模型','Features and models','機能とモデル','기능 및 모델','Возможности и модели']);
        labels.before(fold);fold.append(summary,labels);
      }
      const detail=document.createElement('a');
      detail.href='articles/runninghub-membership-2026.html';
      detail.className='offer-more';
      translate(detail,['会员改版解读 →','Membership guide →','会員プランを見る →','멤버십 안내 →','Обзор подписки →']);
      $('h3',rh).after(detail);
      // The original invitation button is retained. Only group the two pairs visually.
      const group=$('.actions',rh);
      for(const link of many('a.btn',group)){
        const copy=link.nextElementSibling;
        if(!copy?.classList.contains('btn-copy'))continue;
        const buttons=document.createElement('div');buttons.className='pair-offer';
        link.before(buttons);buttons.append(link,copy);
      }
    }
    if(zz){
      const detail=$('a[href="zhenzhen-promo.html"]',zz);
      if(detail){detail.classList.add('offer-more');$('h3',zz).after(detail)}
    }
  }
  // Show the benefits and their conditions in full. Do not hide the dated offer or privacy disclosures.
  const cleanup=()=>{
    for(const node of many('.info-row > span,.bonus,.echo-rh .actions a')){
      const n=node.firstChild;
      if(n?.nodeType!==3)continue;
      const text=n.data.replace(/^(\s*)(?:🎁|📌|❌|🇨🇳|🌍)\uFE0F?\s*/u,'$1');
      if(n.data!==text)n.data=text;
    }
    for(const run of extra)run();
  };
  cleanup();
  new MutationObserver(()=>requestAnimationFrame(cleanup)).observe(root,{attributes:true,attributeFilter:['lang']});
})();