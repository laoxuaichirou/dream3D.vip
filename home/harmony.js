// Isolated phone edition. No persistence: use the site's own language, colour and feed.
(() => {
  const root = document.documentElement;
  const request = new URLSearchParams(location.search);
  const enabled = (request.get('design') || 'new') === 'new';
  const compact = matchMedia('(max-width:960px)');
  const phone = matchMedia('(max-width:560px)');
  const media = file => new URL(file,document.currentScript.src).href;
  const gold = media('amber.webp'), blue = media('creator.webp'), originalCover = media('creator.png');
  const active = () => enabled && phone.matches;
  const service = {
    rh:'M8 6.5h4.4q2.6 0 2.6 2.6v5.8q0 2.6 2.6 2.6H18M15 11.8h-3q-2.6 0-2.6 2.6v.5q0 2.6-2.6 2.6H6M2 5q0-1 1-1h4q1 0 1 1v3q0 1-1 1H3q-1 0-1-1ZM2 16q0-1 1-1h3q1 0 1 1v3q0 1-1 1H3q-1 0-1-1ZM17 16q0-1 1-1h3q1 0 1 1v3q0 1-1 1h-3q-1 0-1-1Z',
    api:'M7.6 6.5 2.4 12l5.2 5.5M16.4 6.5l5.2 5.5-5.2 5.5M14.1 3.5l-4.2 17'
  };
  function bind(refresh) {
    if(!enabled)return;
    let last='';
    function sync(){
      const state=(phone.matches?'mobile:':compact.matches?'tablet:':'wide:')+root.dataset.theme;
      root.dataset.design=active()?'new':'old';
      if(state!==last){last=state;refresh()}
    }
    sync();compact.addEventListener('change',sync);phone.addEventListener('change',sync);
    new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme']});
  }
  function cover(slide,src){
    if(slide!==0||!enabled)return src;
    return ['black-gold','light-warm'].includes(root.dataset.theme)?gold:blue;
  }
  function summary(index,lang,full){
    if(!compact.matches || !enabled || lang!=='zh')return full;
    return [
      '教程里的素材、工具包、模型与提示词。',
      '找云端工作流和多模型 API 入口。',
      '三款视频模型，怎样演出一秒的停顿？',
      '先看版本差异，再看天宫巨鸟实测。'
    ][index] || full;
  }
  function decorate(t,icon) {
    if(!active()){
      for(const vendor of document.querySelectorAll('#benefits .vendor')){
        const name=vendor.querySelector('h3').textContent;
        for(const a of vendor.querySelectorAll('.offers a'))a.setAttribute('aria-label',name+' · '+a.textContent.trim());
      }
      return;
    }
    // Preserve all destinations. The name now links to the corresponding guide.
    for(const vendor of document.querySelectorAll('#benefits .vendor')){
      const key=vendor.classList.contains('rh')?'rh':'api';
      const title=vendor.querySelector('h3'), name=title.textContent;
      const info=vendor.querySelector('.offers a:last-child');
      info.setAttribute('aria-label',name+' · '+t('detail'));
      info.title=t('detail');
      info.className='provider-link';
      info.textContent=name;
      info.insertAdjacentHTML('beforeend',icon('right'));
      title.replaceChildren(info);
      vendor.querySelector('i').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="'+service[key]+'"/></svg>';
      for(const a of vendor.querySelectorAll('.offers a'))a.setAttribute('aria-label',name+' · '+a.textContent);
    }
    const lead=document.querySelector('#picks .feature:first-child .thumb');
    lead.insertAdjacentHTML('beforeend','<span class="play-mark" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4q0-1.5 1.3-.8l10.2 6q1.3.8 0 1.6l-10.2 6Q5 17.5 5 16Z"/></svg></span>');
  }
  window.mobileEdition={active,bind,originalCover,summary,cover,decorate};
})();