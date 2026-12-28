(() => {
  const root=document.documentElement, page=root.dataset.echo;
  const $=(s,ctx=document)=>ctx.querySelector(s);
  const lang=()=>Math.max(0,['zh','en','ja','ko','ru'].indexOf(root.lang.split('-')[0]));
  const node=(tag,cls,txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
  if(page==='home')return;
  if(page==='community'){
    const lead=node('div','page-header');$('.contact').before(lead);
    lead.append($('.contact-text h1'));
  }
  const header=$('.page-header');
  if(!header)return;
  const title=$('h1',header), parent=title.parentElement;
  const kicker=node('div','scene-kicker');
  const renderers=[];
  const display=(el,translations)=>renderers.push(()=>{el.textContent=translations[lang()]});
  const art=node('div','scene-frame');
  art.setAttribute('aria-hidden','true');
  art.append(node('div','scene-paint'));
  header.prepend(art);
  title.before(kicker);
  const jump=(selector,words)=>{
    const link=$(selector);
    if(!link)return;
    const a=node('a','scene-action'); 
    for(const k of ['href','target','rel'])if(link.hasAttribute(k))a.setAttribute(k,link.getAttribute(k));
    const label=node('span','');
    const arrow=node('span','go',a.target?'↗':'↓');arrow.setAttribute('aria-hidden','true');
    display(label,words);a.append(label,arrow);parent.append(a);
    return a;
  };
  if(page==='videos'&&typeof VIDEO_DB!=='undefined'){
    const n=VIDEO_DB.length, series=VIDEO_CATS.length;
    display(kicker,[n+' 期教程   /   '+series+' 个系列',n+' videos   /   '+series+' series',n+' 本の動画   /   '+series+' シリーズ',n+'편   /   '+series+'개 시리즈','Видео  '+n+'   /   Серии  '+series]);
    const v=VIDEO_DB.find(x=>x.bv==='BV1NtR7B8EvP');
    if(v){
      const play=node('button','scene-action'); play.type='button';play.setAttribute('aria-haspopup','dialog');
      const glyph=node('span','triangle');glyph.setAttribute('aria-hidden','true');
      const label=node('span','');
      display(label,['5 大视频模型横评','5 video models compared','動画モデル5種を比較','영상 모델 5종 비교','Сравнение 5 видеомоделей']);
      play.append(glyph,label,node('span','duration',v.dur)); parent.append(play);
      const modal=node('dialog','scene-player'),top=node('div','player-top'),close=node('button','close-film','×');
      close.type='button';const heading=node('h2','',v.t);heading.id='filmTitle';
      modal.setAttribute('aria-labelledby',heading.id); top.append(heading,close);
      const player=node('div','film'),outside=node('a','outside');
      outside.href='https://www.bilibili.com/video/'+v.bv; outside.rel='noopener';outside.target='_blank';
      display(outside,['在 B 站打开 ↗','Open on Bilibili ↗','Bilibili で開く ↗','Bilibili에서 열기 ↗','Открыть на Bilibili ↗']);
      modal.append(top,player,outside);document.body.append(modal);
      renderers.push(()=>close.setAttribute('aria-label',['关闭','Close','閉じる','닫기','Закрыть'][lang()]));
      play.onclick=()=>{
        const slot=node('div','');slot.dataset.id=v.bv;player.replaceChildren(slot);
        window.loadVideo(slot);$('iframe',player).title=v.t;
        modal.showModal();close.focus();
      };
      close.onclick=()=>modal.close();
      modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
      modal.addEventListener('close',()=>{player.replaceChildren();play.focus({preventScroll:true})});
    }
    const current=$('.chip.active')||$('.chip[data-spy="newest"]');
    if(current)current.classList.add('active');
  }else if(page==='resources'){
    display(kicker,['素材  /  模型  /  工作流','Assets  /  Models  /  Workflows','素材  /  モデル  /  ワークフロー','소재  /  모델  /  워크플로','Файлы  /  Модели  /  Процессы']);
    const open=jump('[data-file="clip"] .res-btn.primary',['视频素材网盘','Video files','動画素材','영상 자료','Видеоматериалы']);
    const code=$('[data-file="clip"] .res-code');
    if(open&&code){
      const copy=$('[data-file="clip"] .btn-copy,[data-file="clip"] button');
      if(copy){
        const proxy=node('button','scene-code');proxy.type='button';open.after(proxy);
        const sync=()=>{proxy.textContent=code.textContent;proxy.title=copy.textContent;proxy.setAttribute('aria-label',copy.textContent+' '+code.textContent)};
        renderers.push(sync);new MutationObserver(sync).observe(code,{childList:true,subtree:true,characterData:true});
        proxy.onclick=()=>copy.click();
        new MutationObserver(()=>{if(copy.classList.contains('copied'))proxy.textContent=copy.textContent;else sync()})
          .observe(copy,{attributes:true,attributeFilter:['class'],childList:true});
      }
    }
  }else if(page==='knowledge'){
    display(kicker,['创作笔记   /   实测与教程','Field notes   /   Tests & guides','制作ノート   /   検証と解説','창작 노트   /   테스트와 강좌','Заметки   /   Тесты и уроки']);
    jump('.echo-toc a[href="#latest"]',['阅读最新文章','Latest articles','新着記事を読む','최신 글 보기','Новые статьи']);
    const latest=$('#latest'),hubs=$('.hub-grid');
    if(latest&&hubs)latest.after(hubs);
    // Retain the live feed's sort, date, URL and headline. Never use unrelated visuals for future stories.
    const covers=new Map([
      ['articles/one-more-shot.html','zaipai/media/happy-hold.webp'],
      ['zaipai/','zaipai/media/early-room.webp'],
      ['articles/midjourney-tutorial.html','assets/midjourney/bird-rhtv.png'],
      ['articles/qwen-image-2-1-report.html','assets/qwen-image-2-1-report/style-after.png']
    ]);
    const top=[...document.querySelectorAll('#latestList a.latest-row')].slice(0,3);
    if(top.length===3){
      $('#latestList').classList.add('pictured');
      for(const row of top){
        const href=row.getAttribute('href');
        const local=covers.get(href) || (typeof VIDEO_DB!=='undefined' && VIDEO_DB.find(v=>href==='https://www.bilibili.com/video/'+v.bv)?.cover);
        if(!local)continue;
        const img=node('img','story-shot');img.alt='';img.decoding='async';
        img.onerror=()=>img.remove();img.src=local;
        row.prepend(img);
      }
    }
  }else if(page==='benefits'){
    display(kicker,['创作者权益','Creator offers','クリエイター特典','크리에이터 혜택','Предложения для авторов']);
  }else if(page==='community'){
    display(kicker,['GARY STUDIO','GARY STUDIO','GARY STUDIO','GARY STUDIO','GARY STUDIO']);
  }
  const nav=$('.echo-toc');
  if(nav){
    const tabs=[...nav.querySelectorAll('a[href^="#"]')];
    const items=tabs.map(t=>document.getElementById(t.hash.substring(1)));
    let scheduled=false;
    function paint(){
      scheduled=false;
      const offset=Math.min(220,innerHeight*.28);
      let active=0;
      items.forEach((item,i)=>{if(item && item.getBoundingClientRect().top<=offset)active=i});
      tabs.forEach((link,i)=>{if(i===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
    }
    paint(); addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(paint)}},{passive:true});
  }
  const sync=()=>renderers.forEach(run=>run());
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['lang']});sync();
  header.classList.add('scene');
})();