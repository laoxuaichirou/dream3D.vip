// Local UI supplement for the seven library and partner pages. Text labels only.
(() => {
  'use strict';
  const root = document.documentElement;
  const page = location.pathname.split('/').pop().replace('.html','');
  const board = ['151-grammar','25-compositions','60-shots'].includes(page);
  const gallery = page === 'gpt2-gallery';
  const native = ['zhenzhen-promo','runninghub-membership-2026'].includes(page);
  const original = new WeakMap();
  const lang = () => Math.max(0, ['zh','en','ja','ko','ru'].indexOf(root.lang.split('-')[0]));
  const pick = list => list.split('|')[lang()];
  const labels = new Map([
    'GPT Image 2 提示词库|GPT Image 2 prompt library|GPT Image 2 プロンプト集|GPT Image 2 프롬프트 모음|Промпты GPT Image 2',
    '1000 条精选提示词 · 效果图 + 完整提示词一键复制 · 按分类筛选|1000 curated prompts · Preview results, copy full prompts and filter by category|厳選 1000 件・作例表示・全文コピー・カテゴリー絞り込み|엄선한 프롬프트 1000개 · 결과 미리보기 · 전체 복사 · 분류별 필터|1000 промптов · Примеры, копирование текста и фильтр по категориям',
    '← 返回主页|← Home|← ホーム|← 홈|← Главная',
    '全部|All|すべて|전체|Все',
    '插画|Illustration|イラスト|일러스트|Иллюстрации',
    '角色|Characters|キャラクター|캐릭터|Персонажи',
    '海报 / 传单|Posters / flyers|ポスター・チラシ|포스터 / 전단지|Плакаты и листовки',
    '建筑 / 室内|Architecture / interiors|建築・内装|건축 / 인테리어|Архитектура и интерьеры',
    '社交媒体帖子|Social posts|SNS 投稿|SNS 게시물|Соцсети',
    '动漫 / 漫画|Anime / comics|アニメ・マンガ|애니메이션 / 만화|Аниме и комиксы',
    '摄影|Photography|写真|사진|Фото',
    '文字 / 排版|Typography|文字・組版|타이포그래피|Типографика',
    '加载更多|Load more|もっと見る|더 보기|Ещё',
    '没有匹配的提示词|No matching prompts|該当するプロンプトがありません|일치하는 프롬프트가 없습니다|Промпты не найдены',
    '复制提示词|Copy prompt|プロンプトをコピー|프롬프트 복사|Копировать промпт',
    '已复制 ✓|Copied ✓|コピーしました ✓|복사 완료 ✓|Скопировано ✓',
    '复制|Copy|コピー|복사|Копировать',
    '复制失败|Copy failed|コピー失敗|복사 실패|Ошибка копирования',
    '已复制|Copied|コピー済み|복사 완료|Скопировано',
    'AI影视创作超级工作台 · 151种进阶语法|AI filmmaking studio · 151 techniques|AI 映像制作・151 の応用技法|AI 영상 제작 · 심화 기법 151가지|ИИ-киностудия · 151 приём',
    '25种构图 · 无限画布分镜模板|25 compositions · Infinite canvas storyboards|構図 25 選・無限キャンバス絵コンテ|구도 25가지 · 무한 캔버스 스토리보드|25 композиций · Раскадровки для бесконечного холста',
    '60种镜头语言 · 无限画布分镜模板|60 camera techniques · Infinite canvas storyboards|撮影技法 60 選・無限キャンバス絵コンテ|촬영 기법 60가지 · 무한 캔버스 스토리보드|60 приёмов съёмки · Раскадровки для бесконечного холста',
    '151种进阶语法|151 advanced techniques|応用技法 151 選|심화 기법 151가지|151 приём',
    '25种构图法则|25 composition rules|構図の法則 25 選|구도 원칙 25가지|25 правил композиции',
    '60种镜头语言|60 camera techniques|撮影技法 60 選|촬영 기법 60가지|60 приёмов съёмки',
    '5大功能模块|5 modules|5 モジュール|5개 모듈|5 модулей',
    '5大核心模块|5 core modules|5 つの主要モジュール|5개 핵심 모듈|5 основных модулей',
    '中英双语提示词|Chinese and English prompts|中国語・英語のプロンプト|중국어와 영어 프롬프트|Промпты на китайском и английском',
    '适用 ComfyUI / 无限画布 / 分镜脚本|For ComfyUI, infinite canvas and storyboards|ComfyUI・無限キャンバス・絵コンテ用|ComfyUI, 무한 캔버스, 스토리보드용|Для ComfyUI, бесконечного холста и раскадровок',
    '30种光影布光|30 lighting setups|照明 30 選|조명 30가지|30 схем света',
    '40种转场衔接|40 transitions|場面転換 40 選|전환 40가지|40 переходов',
    '36种场景美术|36 set designs|美術 36 選|미술 36가지|36 декораций',
    '20种表演指导|20 acting cues|演技指導 20 選|연기 지도 20가지|20 приёмов игры',
    '25种剪辑节奏|25 editing rhythms|編集リズム 25 選|편집 리듬 25가지|25 ритмов монтажа',
    '名称|Name|名称|이름|Название',
    '镜头名称|Shot|カット名|숏 이름|План',
    '构图名称|Composition|構図名|구도 이름|Композиция',
    '分类|Category|分類|분류|Категория',
    '适用场景|Use cases|使用場面|활용 장면|Применение',
    '情绪标签|Mood tags|感情タグ|감정 태그|Настроение',
    '情绪关键词|Mood keywords|感情キーワード|감정 키워드|Ключевые эмоции',
    '变体|Variation|応用|변형|Вариант',
    '动态分镜|Motion storyboard|動画絵コンテ|동적 스토리보드|Раскадровка движения',
    '视频要点|Video tips|動画のコツ|영상 팁|Советы по видео',
    '组合建议|Pairings|組み合わせ|추천 조합|Сочетания',
    '🎲 随机灵感组合|🎲 Random inspiration|🎲 ランダム発想|🎲 무작위 아이디어|🎲 Случайная идея',
    '🎲 随机组合|🎲 Shuffle|🎲 シャッフル|🎲 무작위 조합|🎲 Перемешать',
    '导出 JSON 分镜模板|Export storyboard JSON|絵コンテ JSON を出力|스토리보드 JSON 내보내기|Экспорт раскадровки в JSON',
    '← 返回资源库|← Resources|← リソース|← 리소스|← Ресурсы',
    '首页|Home|ホーム|홈|Главная',
    'AI福利|AI offers|AI 特典|AI 혜택|Бонусы ИИ',
    '知识库文档|Knowledge base|ナレッジ|지식 베이스|База знаний',
    '视频教程|Videos|動画講座|영상 강좌|Видео',
    '社区|Community|コミュニティ|커뮤니티|Сообщество',
    '请作者喝杯咖啡|Buy Gary a coffee|作者にコーヒーを|커피 한 잔 후원|Угостить автора кофе',
    '如果你觉得本站对你有帮助，微信扫码支持一下，任意金额都是鼓励|Scan with WeChat to support the creator. Any amount is welcome.|WeChat で読み取って応援できます。金額は自由です。|WeChat으로 스캔해 자유롭게 후원하세요.|Отсканируйте код в WeChat. Спасибо за поддержку любой суммой.',
    '关闭|Close|閉じる|닫기|Закрыть',
    '国内站注册 →|Register in China →|中国版に登録 →|중국 사이트 가입 →|Регистрация в Китае →',
    'AI 站注册 →|Register on the AI site →|AI 版に登録 →|AI 사이트 가입 →|Регистрация на сайте AI →',
    '注册贞贞 API →|Join 贞贞 API →|贞贞 API に登録 →|贞贞 API 가입 →|Регистрация в 贞贞 API →',
    '下载全尺寸截图|Download full-size screenshot|原寸画像を保存|원본 스크린샷 다운로드|Скачать снимок в полном размере',
    '↔ 表格可左右滑动查看完整内容|↔ Swipe to see the full table|↔ 横にスワイプして表全体を表示|↔ 옆으로 밀어 표 전체 보기|↔ Прокрутите таблицу по горизонтали',
    '官方会员体系升级说明|Official membership update|会員制度変更の公式案内|공식 멤버십 변경 안내|Официальные изменения подписки',
    '注册开始做 →|Sign up →|登録して始める →|가입하고 시작 →|Регистрация →',
    '先看价格 ↓|See pricing ↓|料金を見る ↓|요금 보기 ↓|Цены ↓',
    '复制推广链接|Copy referral link|紹介リンクをコピー|추천 링크 복사|Копировать ссылку',
    '复制失败，请手动复制|Copy failed. Copy manually.|手動でコピーしてください|직접 복사해 주세요|Скопируйте вручную'
  ].map(row => [row.split('|')[0],row]));
  const groups = [
    '经典骨架|Classic layouts|基本構図|기본 구도|Классика','线条力量|Lines|線の力|선의 힘|Линии','几何秩序|Geometry|幾何学|기하학|Геометрия',
    '空间呼吸|Space|空間|공간|Пространство','视角与情绪|View and mood|視点と感情|시점과 감정|Ракурс и эмоции',
    '景别语言|Shot sizes|画角|숏 크기|Крупность','角度与视角|Angles and POV|角度と視点|각도와 시점|Углы и ракурсы',
    '运动镜头|Camera moves|カメラ移動|카메라 움직임|Движение камеры','变焦与特效|Zoom and effects|ズームと効果|줌 및 효과|Зум и эффекты','叙事与特殊|Story and special shots|物語と特殊撮影|서사와 특수 숏|Особые планы',
    '自然光效|Natural light|自然光|자연광|Естественный свет','人工光效|Artificial light|人工光|인공광|Искусственный свет','戏剧光效|Dramatic light|演出照明|극적 조명|Драматический свет','色彩氛围|Color and mood|色と雰囲気|색과 분위기|Цвет и атмосфера',
    '基础硬切|Hard cuts|カット|하드 컷|Склейки','运动转场|Motion transitions|動きの転換|동작 전환|Переходы в движении','特效转场|Effects|特殊効果|특수 효과|Эффекты','叙事转场|Narrative transitions|物語の転換|서사 전환|Сюжетные переходы',
    'AI专属|AI techniques|AI 技法|AI 기법|Приёмы ИИ','现实主义|Realism|写実|사실주의|Реализм','奇幻科幻|Fantasy and sci-fi|幻想と SF|판타지와 SF|Фантастика','历史文化|History and culture|歴史と文化|역사와 문화|История и культура','抽象概念|Abstract|抽象|추상|Абстракции',
    '基础情绪|Basic emotions|基本感情|기본 감정|Базовые эмоции','复杂情绪|Complex emotions|複雑な感情|복합 감정|Сложные эмоции','动作表演|Action|動作|동작 연기|Действие','节奏模板|Rhythms|リズム|리듬|Ритмы','叙事结构|Story structure|物語構成|서사 구조|Сюжет','AI生成策略|AI generation|AI 生成|AI 생성|Генерация ИИ'
  ];
  for(const row of groups) labels.set(row.split('|')[0],row);
  const subtitle = {
    '151-grammar':'|From a single frame to a finished film with lighting, transitions, production design, acting and editing.|照明、場面転換、美術、演技、編集で一枚の絵から作品へ。|조명, 전환, 미술, 연기, 편집으로 한 장면부터 완성작까지.|От кадра до фильма через свет, переходы, декорации, игру и монтаж.',
    '25-compositions':'|Turn classic composition and film language into prompts and storyboards.|基本構図と映像表現をプロンプトや絵コンテに活用。|기본 구도와 영화 언어를 프롬프트와 스토리보드로 옮겨 보세요.|Классическая композиция и язык кино в промптах и раскадровках.',
    '60-shots':'|Build prompts around shot size, movement, focus, lighting and narrative.|画角、動き、焦点、照明、物語をプロンプトに活用。|숏 크기, 움직임, 초점, 조명과 서사를 프롬프트로 만드세요.|Крупность, движение, фокус, свет и повествование в промптах.'
  };

  function translate(el, raw) {
    const key=raw.trim();
    if(!lang())return raw;
    if(labels.has(key)) return raw.replace(key,pick(labels.get(key)));
    if(!board)return raw;
    const count=key.match(/^(共|匹配)\s*(\d+)\s*项$/);
    if(count)return pick(count[1]==='共'?'|Total|合計|전체|Всего':'|Matches|一致|검색 결과|Найдено')+' '+count[2];
    const group=key.match(/^(.+) · (\d+)种$/);
    if(group && labels.has(group[1]))return pick(labels.get(group[1]))+' · '+group[2];
    if(el.matches('.table-header'))return pick('|📋 Storyboard reference · Copy to Infinite Canvas or ComfyUI|📋 絵コンテ早見表・無限キャンバスや ComfyUI にコピー|📋 스토리보드 표 · 무한 캔버스 또는 ComfyUI에 복사|📋 Раскадровки для копирования в бесконечный холст или ComfyUI');
    if(key.startsWith('核心提示词'))return pick('|Core prompt (English)|基本プロンプト（英語）|핵심 프롬프트(영어)|Промпт на английском');
    if(el.matches('.subtitle'))return pick(subtitle[page]);
    if(key.startsWith('点击骰子按钮'))return pick('|Roll the dice for a random storyboard…|サイコロで絵コンテ案を作成…|주사위로 무작위 스토리보드 만들기…|Нажмите на кубик для случайной раскадровки…');
    if(el.matches('.export-info'))return pick('|💡 Choose a list item to view details. Copy prompts from the table into ComfyUI or Infinite Canvas.|💡 一覧から詳細を開き、表のプロンプトを ComfyUI や無限キャンバスにコピーできます。|💡 목록에서 세부 정보를 열고 표에서 ComfyUI나 무한 캔버스로 프롬프트를 복사하세요.|💡 Откройте детали в списке. Копируйте промпты из таблицы в ComfyUI или бесконечный холст.');
    return raw;
  }
  const fixed = '.modal-title,.modal-desc,.modal-close,.footer-links a,.back-link';
  const selectors = fixed + (board ? ',h1,.subtitle,.meta-item,.tab-btn,.chapter-title,.search-stats,.info-label,.card-id,.card-type,.copy-btn,.table-header,thead th,.inspiration-title,.inspiration-result>span,.dice-btn,.export-info,.export-btn'
    : gallery ? ',h1 span,.page-header p,.chip,.p-copy,.load-btn,.empty-tip'
    : ',.proof-download,.swipe-hint,.zz-btn,.zz-copy,#partner-rh-cta-cn,#partner-rh-cta-ai,#partner-zz-cta,footer a');
  const configured=new WeakSet();
  function paint(el){
    // Keep original table and sidebar item text intact: search reads textContent.
    // The old inline handler removed the Chinese label from parent.textContent.
    // Copy just the literal prompt nodes in any language, including on repeat clicks.
    if(board && el.matches('.prompt-block > button.copy-btn') && !configured.has(el) && typeof window.copyPrompt==='function'){
      configured.add(el);
      el.removeAttribute('onclick');
      el.addEventListener('click',()=>{
        const prompt=Array.from(el.parentNode.childNodes).filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.data).join('').trim();
        if(prompt)window.copyPrompt(el,prompt);
      });
    }
    if(el.matches('.p-copy,.copy-btn,#zzCopy'))el.setAttribute('aria-live','polite');
    for(const node of el.childNodes){
      if(node.nodeType!==Node.TEXT_NODE || !node.data.trim())continue;
      const last=original.get(node);
      const raw=last?.output===node.data?last.raw:node.data;
      const output=translate(el,raw);
      if(output!==node.data)node.data=output;
      original.set(node,{raw,output});
    }
  }
  const input=document.querySelector(board?'#search-input':'#q');
  const placeholder=input?.placeholder;
  const aria=input?.getAttribute('aria-label');
  const title=document.title;
  function refresh(){
    document.querySelectorAll(selectors).forEach(paint);
    if(board || gallery){
      document.title=lang()?document.querySelector('h1').textContent.trim()+(board?' | 老许Gary':' · GaryAIGC'):title;
      if(input){
        input.placeholder=lang()?pick(gallery?'|Search titles or prompts…|タイトル・プロンプトを検索…|제목 또는 프롬프트 검색…|Поиск по названию или промпту…':'|Search names, prompts, scenes or moods…|名前・プロンプト・場面・感情を検索…|이름, 프롬프트, 장면, 감정 검색…|Поиск по названию, промпту, сцене или эмоции…'):placeholder;
        input.setAttribute('aria-label',!lang() && aria?aria:input.placeholder);
      }
      const menu=document.querySelector('.mobile-toggle');
      if(menu)menu.title=menu.ariaLabel=pick('打开导航|Toggle navigation|ナビを開閉|탐색 메뉴 열기/닫기|Меню разделов');
      if(gallery)document.querySelectorAll('.p-prompt').forEach(prompt=>prompt.title=pick('点击展开/收起|Expand or collapse|展開・折りたたみ|펼치기/접기|Развернуть или свернуть'));
    }
  }
  refresh();
  new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['lang']});
  // Text updates are characterData only. Watch structural changes from native
  // controls (rendering a new card, count, feedback or gallery page), never ours.
  const updates=new MutationObserver(records=>{
    for(const {target,addedNodes} of records){
      if(target.matches(selectors))paint(target);
      for(const node of addedNodes){
        if(node.nodeType!==Node.ELEMENT_NODE)continue;
        if(node.matches(selectors))paint(node);
        node.querySelectorAll(selectors).forEach(paint);
        if(gallery)node.querySelectorAll('.p-prompt').forEach(prompt=>prompt.title=pick('点击展开/收起|Expand or collapse|展開・折りたたみ|펼치기/접기|Развернуть или свернуть'));
      }
    }
  });
  if(board||gallery||native)document.querySelectorAll('#detail-view,#table-title,#sidebar,#search-stats,#grid,#zzCopy,.p-grid').forEach(el=>updates.observe(el,{childList:true,subtree:true}));
})();
