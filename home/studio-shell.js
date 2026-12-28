(function () {
  "use strict";

  var path = decodeURIComponent(location.pathname.replace(/\\/g, "/"));
  var file = path.split("/").pop() || "index.html";
  if (file.indexOf(".") < 0) file += ".html";
  var inArticles = /\/articles\//i.test(path);
  var inGaryPrompt = /\/gary-prompt\//i.test(path);
  var inGaryPromptPrivacy = /\/gary-prompt\/privacy\//i.test(path);
  var root = inGaryPromptPrivacy ? "../../" : (inArticles || inGaryPrompt ? "../" : "");
  var isSiteHome = !inArticles && !inGaryPrompt && (file === "index.html" || file === "");
  var corePages = ["benefits.html", "knowledge.html", "resources.html", "community.html", "videos.html", "h3-price.html"];
  var galleryPages = ["gpt2-gallery.html"];
  var themes = [
    { id: "black-gold", name: "流光金", colors: ["#c8a45c", "#e8c97a"] },
    { id: "dark-gold", name: "Signal Lime", colors: ["#e6ff55", "#68e8ef"] },
    { id: "dark-blue", name: "Electric Blue", colors: ["#62b7ff", "#54f0d1"] },
    { id: "dark-purple", name: "Ultraviolet", colors: ["#c98cff", "#ff79c9"] },
    { id: "kimi", name: "Kimi Iris", colors: ["#6157e8", "#a348d8"] },
    { id: "light-warm", name: "Warm Paper", colors: ["#c94f20", "#8054c7"] },
    { id: "light-cool", name: "Arctic Light", colors: ["#1769d2", "#008c8c"] }
  ];
  var themeIds = themes.map(function (theme) { return theme.id; });
  var savedUiTheme;
  try { savedUiTheme = localStorage.getItem("gary-ui-theme"); } catch (e) {}
  if (themeIds.indexOf(savedUiTheme) >= 0) document.documentElement.setAttribute("data-theme", savedUiTheme);

  document.body.classList.add("ds-enhanced");
  if (isSiteHome) {
    document.body.classList.add("ds-home");
    document.documentElement.classList.add("ds-home-html");
  }
  else if (inArticles) document.body.classList.add("ds-article");
  else if (galleryPages.indexOf(file) >= 0) document.body.classList.add("ds-core", "ds-gallery");
  else if (corePages.indexOf(file) >= 0) document.body.classList.add("ds-core", "ds-" + file.replace(".html", ""));
  else document.body.classList.add("ds-tool");

const sectionTerms = {
  '首页': ['Home', 'ホーム', '홈', 'Главная'],
  'AI福利': ['AI offers', 'AI 特典', 'AI 혜택', 'Бонусы ИИ'],
  '知识库文档': ['Knowledge base', 'ナレッジ', '지식 베이스', 'База знаний'],
  '资源库': ['Resources', 'リソース', '리소스', 'Ресурсы'],
  '视频教程': ['Video tutorials', '動画講座', '영상 강좌', 'Видеоуроки'],
  '社区': ['Community', 'コミュニティ', '커뮤니티', 'Сообщество'],
  'B站': ['Bilibili', 'Bilibili', 'Bilibili', 'Bilibili'],
  '复制邀请码': ['Copy invite code', '招待コードをコピー', '초대 코드 복사', 'Скопировать код'],
  '复制链接': ['Copy link', 'リンクをコピー', '링크 복사', 'Копировать ссылку'],
  '已复制': ['Copied', 'コピーしました', '복사 완료', 'Скопировано'],
  '已复制 ✓': ['Copied ✓', 'コピーしました ✓', '복사 완료 ✓', 'Скопировано ✓'],
  '查看 →': ['View →', '見る →', '보기 →', 'Открыть →'],
  '进入': ['Open', '開く', '열기', 'Открыть'],
  '查看详情 →': ['Details →', '詳細を見る →', '자세히 보기 →', 'Подробнее →'],
  '立即注册 →': ['Sign up →', '今すぐ登録 →', '지금 가입 →', 'Регистрация →'],
  '各平台专属注册福利 · 邀请码 · 优惠汇总': ['Sign-up perks, invitation codes and discounts by platform', 'サービス別の登録特典・招待コード・割引情報', '플랫폼별 가입 혜택 · 초대 코드 · 할인 모음', 'Бонусы за регистрацию, коды приглашений и скидки по платформам'],
  '重磅推荐': ['Top picks', 'イチ押し', '주요 추천', 'Рекомендуем'],
  '副业赚钱': ['Side gigs', '副業', '부업', 'Подработка'],
  '无限画布': ['Infinite canvas', '無限キャンバス', '무한 캔버스', 'Бесконечный холст'],
  'API 平台': ['API platforms', 'API プラットフォーム', 'API 플랫폼', 'API-платформы'],
  '云端平台': ['Cloud platforms', 'クラウドサービス', '클라우드 플랫폼', 'Облачные платформы'],
  'AI 音乐': ['AI music', 'AI 音楽', 'AI 음악', 'Музыка с ИИ'],
  '海外会员及镜像': ['International subscriptions and mirrors', '海外サービスの会員プランとミラーサイト', '해외 멤버십 및 미러 사이트', 'Зарубежные подписки и зеркала'],
  '全能创作平台': ['All-in-one creative platform', '総合制作プラットフォーム', '올인원 창작 플랫폼', 'Универсальная платформа для творчества'],
  '国内站': ['China site', '中国版', '중국 사이트', 'Сайт для Китая'],
  '海外站（审核宽松）': ['Global site (lighter moderation)', '海外版（審査が緩やか）', '글로벌 사이트(심사 기준 완화)', 'Международный сайт (мягче модерация)'],
  '邀请码：国内站': ['Invite code for China', '中国版の招待コード', '중국 사이트 초대 코드', 'Код для Китая'],
  '· 海外站': ['· Global', '· 海外版', '· 글로벌', '· Для других стран'],
  '邀请码：': ['Invite code', '招待コード', '초대 코드', 'Код приглашения'],
  '查看全部福利 →': ['All offers →', '特典一覧 →', '모든 혜택 →', 'Все бонусы →'],
  '注册任推邦 →': ['Sign up for Rentuibang →', '任推邦に登録 →', '任推邦 가입 →', 'Регистрация в Rentuibang →'],
  '注册 RunningHub →': ['Join RunningHub →', 'RunningHub に登録 →', 'RunningHub 가입 →', 'Регистрация в RunningHub →'],
  '注册 AIX →': ['Join AIX →', 'AIX に登録 →', 'AIX 가입 →', 'Регистрация в AIX →'],
  '用我的邀请链接注册 →': ['Sign up with my invite link →', '招待リンクから登録 →', '제 초대 링크로 가입 →', 'Регистрация по моей ссылке →'],
  '看完整攻略（价目表 + 避坑清单）': ['Full guide with prices and pitfalls', '料金表と注意点を含む完全ガイド', '전체 가이드(가격표와 주의 사항)', 'Полное руководство с ценами и списком рисков'],

  '最新更新先看，推广福利集中入口，下面按主题浏览全部教程与资料。': ['Start with the latest updates and featured offers. Browse all tutorials and resources by topic below.', '最新情報と特典をチェックしてから、下のテーマ別一覧で講座や資料を探せます。', '최신 소식과 추천 혜택을 먼저 확인하고 아래에서 주제별로 모든 강좌와 자료를 찾아보세요.', 'Сначала идут обновления и предложения. Ниже можно найти все уроки и материалы по темам.'],
  '快速入口': ['Quick links', 'クイックリンク', '바로가기', 'Быстрые ссылки'],
  '推广福利': ['Referral offers', '紹介特典', '추천인 혜택', 'Бонусы за приглашения'],
  'RunningHub、API 与无限画布': ['RunningHub, APIs and infinite canvas', 'RunningHub・API・無限キャンバス', 'RunningHub, API, 무한 캔버스', 'RunningHub, API и бесконечный холст'],
  '邀请码、免费额度与平台入口': ['Invite codes, free credits and platform links', '招待コード・無料枠・各サービスへのリンク', '초대 코드, 무료 크레딧, 플랫폼 링크', 'Коды приглашений, бесплатные лимиты и ссылки'],
  '模型调用与视频生成接口': ['Model and video generation APIs', 'モデル呼び出し・動画生成 API', '모델 호출 및 영상 생성 API', 'API моделей и генерации видео'],
  '硅基流动、Token Plan、Seedance API': ['SiliconFlow, Token Plan, Seedance API', 'SiliconFlow・Token Plan・Seedance API', 'SiliconFlow, Token Plan, Seedance API', 'SiliconFlow, Token Plan, Seedance API'],
  '整合包、模型与资源合集': ['Bundles, models and resource packs', '統合パッケージ・モデル・素材集', '통합 패키지, 모델, 자료 모음', 'Сборки, модели и наборы материалов'],
  '下载说明与可直接使用的素材': ['Download guides and ready-to-use assets', 'ダウンロード手順とすぐ使える素材', '다운로드 안내 및 바로 쓸 수 있는 자료', 'Инструкции по скачиванию и готовые материалы'],
  '最新内容': ['Latest updates', '新着情報', '최신 콘텐츠', 'Новое'],
  '按发布日期 / 最近更新自动排序': ['Sorted by publication or update date', '公開日・更新日の新しい順', '게시일 또는 최근 수정일순', 'По дате публикации или обновления'],
  '暂无带日期的更新': ['No dated updates yet', '日付のある更新はまだありません', '날짜가 표시된 업데이트가 아직 없습니다', 'Пока нет обновлений с датой'],
  '平台福利、使用场景与注册入口': ['Platform offers, use cases and sign-up links', '各サービスの特典・活用例・登録リンク', '플랫폼 혜택, 활용 사례, 가입 링크', 'Бонусы, примеры использования и регистрация'],
  '视频教学专栏': ['Video courses', '動画講座', '영상 강좌', 'Видеокурсы'],
  '全部视频教程按分类集中在这里': ['All video tutorials by category', '動画講座をカテゴリー別に掲載', '모든 영상 강좌를 주제별로 모았습니다', 'Все видеоуроки по категориям'],
  '安装、更新、排错到进阶实战': ['Installation, updates, troubleshooting and advanced projects', '導入・更新・トラブル対策から応用実践まで', '설치, 업데이트, 문제 해결부터 고급 실습까지', 'Установка, обновление, решение проблем и практика'],
  'AI 绘画': ['AI image creation', 'AI 画像制作', 'AI 이미지 제작', 'Изображения с ИИ'],
  '提示词、放大与编辑模型': ['Prompts, upscaling and editing models', 'プロンプト・高解像度化・編集モデル', '프롬프트, 업스케일링 및 편집 모델', 'Промпты, увеличение разрешения и модели для редактирования'],
  'AI 视频': ['AI video', 'AI 動画', 'AI 영상', 'Видео с ИИ'],
  'Seedance、H3 与视频创作实战': ['Hands-on video creation with Seedance, H3 and more', 'Seedance・H3 と動画制作の実践', 'Seedance, H3 및 영상 제작 실습', 'Seedance, H3 и практика создания видео'],
  'AI 编程工具与配置': ['AI coding tools and setup', 'AI 開発ツールと設定', 'AI 코딩 도구와 설정', 'Инструменты и настройка ИИ для программирования'],
  'API 与平台进阶': ['Advanced API and platform guides', 'API とプラットフォームの応用', 'API 및 플랫폼 심화 활용', 'Работа с API и расширенные возможности платформы'],
  '分镜镜头': ['Storyboards and shots', '絵コンテとカット', '스토리보드와 숏', 'Раскадровка и планы'],
  '镜头语言与构图速查': ['Quick guide to visual storytelling and composition', 'カメラワークと構図の早見表', '카메라 연출과 구도 요약', 'Краткий справочник по языку кино и композиции'],
  '玩赚系列与会员体系': ['Earning on RunningHub and membership plans', '収益化シリーズと会員制度', '수익 창출 시리즈와 멤버십', 'Серия о заработке и планы подписки'],
  'Seedance 横评与实战': ['Seedance comparisons and walkthroughs', 'Seedance 比較と実践', 'Seedance 비교 및 실습', 'Сравнения и практика с Seedance'],
  '自研工具、平台与模型实测': ['Hands-on tests of my tools, platforms and models', '自作ツール・プラットフォーム・モデルの実測', '자체 개발 도구, 플랫폼 및 모델 실사용 테스트', 'Тесты авторских инструментов, платформ и моделей'],
  '从聊天到干活，普通人也能跟做': ['From chat to real tasks, step by step for beginners', '会話から作業まで、誰でも試せる手順', '대화부터 실제 작업까지 초보자도 따라 할 수 있어요', 'От чата к реальным задачам, доступно новичкам'],
  '从安装到实战': ['From setup to practical projects', '導入から実践まで', '설치부터 실전까지', 'От установки до практики'],
  '硬件选购指南': ['Hardware buying guide', 'パーツ選びのガイド', '하드웨어 구매 가이드', 'Как выбрать комплектующие'],
  '断网排错': ['Connection troubleshooting', '接続トラブルの対処法', '연결 끊김 문제 해결', 'Диагностика обрывов связи'],

  '整合包、工作流、工具与提示词，夸克网盘转存即可用。': ['Save bundles, workflows, tools and prompts to Quark Drive to use them.', '統合パッケージやワークフロー、ツール、プロンプトを夸克網盤に保存して使えます。', '통합 패키지, 워크플로, 도구, 프롬프트를 Quark Drive에 저장해 사용하세요.', 'Сохраните сборки, процессы, инструменты и промпты на Quark Drive, чтобы ими пользоваться.'],
  '旧版信息简报存档': ['Bulletin archive', '旧ニュースレターのアーカイブ', '이전 소식지 보관함', 'Архив бюллетеней'],
  '查看最新内容 →': ['Latest updates →', '新着を見る →', '최신 콘텐츠 보기 →', 'К обновлениям →'],
  '关键词搜索(标题、描述、日期),如 sageattention / ComfyUI / H3...': ['Search titles, descriptions or dates, e.g. sageattention / ComfyUI / H3…', 'タイトル・説明・日付で検索（例：sageattention / ComfyUI / H3）', '제목, 설명, 날짜 검색 (예: sageattention / ComfyUI / H3)', 'Поиск по названию, описанию или дате, например sageattention / ComfyUI / H3…'],
  '清空搜索': ['Clear search', '検索をクリア', '검색어 지우기', 'Очистить поиск'],
  '没有匹配的信息简报。试试其他关键词?': ['No matching bulletins. Try another keyword.', '一致する記事がありません。別のキーワードをお試しください。', '일치하는 소식지가 없습니다. 다른 검색어를 입력해 보세요.', 'Ничего не найдено. Попробуйте другой запрос.'],
  '打开网盘': ['Open drive', 'ドライブを開く', '드라이브 열기', 'Открыть диск'],
  'ComfyUI 轻量整合包': ['ComfyUI lightweight bundle', 'ComfyUI 軽量パッケージ', 'ComfyUI 경량 패키지', 'Облегчённая сборка ComfyUI'],
  '不含模型 · 解压密码见粉丝群公告': ['No models included. See the fan group notice for the archive password.', 'モデルは別途。解凍パスワードはファングループのお知らせを参照。', '모델 미포함 · 압축 해제 암호는 팬 그룹 공지 참조', 'Без моделей. Пароль от архива в объявлении группы.'],
  '老许模型自取': ['Lao Xu’s model downloads', '老許のモデル配布', '라오쉬의 모델 다운로드', 'Модели Лао Сюя'],
  '模型自取文件夹（含 MiniMax H3）': ['Model downloads including MiniMax H3', 'モデル配布フォルダ（MiniMax H3 を含む）', '모델 다운로드 폴더(MiniMax H3 포함)', 'Папка с моделями, включая MiniMax H3'],
  'B站老许分享': ['Lao Xu’s Bilibili files', '老許の Bilibili 共有資料', '라오쉬의 Bilibili 공유 자료', 'Материалы Лао Сюя с Bilibili'],
  '视频配套素材与分享文件合集': ['Video assets and shared files', '動画の関連素材と共有ファイル', '영상 관련 소재 및 공유 파일 모음', 'Материалы к видео и общие файлы'],
  'B站老许工具包': ['Lao Xu’s Bilibili toolkit', '老許の Bilibili ツール集', '라오쉬의 Bilibili 도구 모음', 'Инструменты Лао Сюя с Bilibili'],
  '教程里用到的软件与工具打包': ['Software and tools used in the tutorials', '講座で使用したソフトとツール', '강좌에 사용된 소프트웨어와 도구 모음', 'Программы и инструменты из уроков'],
  '老许搜集提示词': ['Lao Xu’s prompt collection', '老許のプロンプト集', '라오쉬의 프롬프트 모음', 'Промпты от Лао Сюя'],
  '长期搜集整理的提示词库': ['A library of prompts collected over time', '長年収集・整理したプロンプト集', '꾸준히 수집하고 정리한 프롬프트 모음', 'Коллекция промптов, собранная за долгое время'],

  '精选 B 站教程，点击封面站内播放。国内外均可观看，视频流走 B 站官方 CDN。': ['Select a thumbnail to play a Bilibili tutorial here. Videos stream worldwide through Bilibili’s official CDN.', '厳選した Bilibili 講座のサムネイルを押すと、このページで再生できます。Bilibili 公式 CDN 経由で中国国内外から視聴できます。', '엄선한 Bilibili 강좌의 썸네일을 누르면 이 페이지에서 재생됩니다. Bilibili 공식 CDN을 통해 중국 안팎에서 시청할 수 있습니다.', 'Нажмите на обложку, чтобы посмотреть урок здесь. Видео доступны в Китае и за его пределами через официальную сеть доставки Bilibili.'],
  '88 期精选 · 持续补充': ['88 selected videos · More to come', '厳選動画 88 本・随時追加', '추천 영상 88편 · 계속 추가 중', '88 избранных видео · Список пополняется'],
  '最新更新': ['Latest videos', '新着動画', '최신 영상', 'Новые видео'],
  '最近发布的视频，按发布日期倒序自动排列；每个分类内仍按推荐观看顺序保留。': ['New releases appear first. Each category keeps its recommended viewing order.', 'ここでは公開日の新しい順に表示します。各カテゴリー内はおすすめの視聴順です。', '최신 영상부터 표시됩니다. 각 카테고리 안에서는 추천 시청 순서를 유지합니다.', 'Новые видео идут первыми. В каждом разделе сохранён рекомендуемый порядок просмотра.'],
  'Agent 公开课': ['AI agent course', 'AI エージェント講座', 'AI 에이전트 공개 강좌', 'Курс по ИИ-агентам'],
  '从名词科普、工具选型到落地实操，普通人也能跟做的 Agent 系列。': ['A beginner-friendly series on AI agents, from basic terms and tool selection to hands-on projects.', '用語の解説やツール選びから実践まで、初心者でも試せる AI エージェント講座です。', '용어 설명과 도구 선택부터 실습까지 초보자도 따라 할 수 있는 AI 에이전트 시리즈입니다.', 'Курс по ИИ-агентам для начинающих. От терминов и выбора инструментов до практики.'],
  '玩赚系列、RHTV 教程、新会员体系。入坑 RH 按这个顺序看。': ['New to RunningHub? Start with the series on earning, then explore RHTV tutorials and the new membership plans.', 'RunningHub が初めてなら、収益化シリーズ、RHTV 講座、新しい会員制度の順にご覧ください。', 'RunningHub가 처음이라면 수익 창출 시리즈, RHTV 강좌, 새 멤버십 제도 순으로 시청하세요.', 'Знакомство с RunningHub начните с серии о заработке. Затем посмотрите уроки RHTV и обзор новых планов подписки.'],
  '先看横评选模型，再看实战学打法。': ['Compare models first, then learn techniques through real projects.', '比較でモデルを選び、実例を見て使い方を学びましょう。', '비교 영상으로 모델을 고른 뒤 실전 예제로 활용법을 배우세요.', 'Сначала сравните модели и выберите подходящую, затем изучите приёмы на практике.'],
  'AI 工具与项目': ['AI tools and projects', 'AI ツールとプロジェクト', 'AI 도구와 프로젝트', 'ИИ-инструменты и проекты'],
  'Gary 自研工具、VibeX 项目与最新模型实测，先看演示再决定是否上手。': ['Watch demos of Gary’s tools, VibeX projects and the latest model tests before deciding what to try.', 'Gary の自作ツール、VibeX のプロジェクト、最新モデルのテストをデモで見て、試すものを選べます。', 'Gary가 만든 도구, VibeX 프로젝트, 최신 모델 테스트를 데모로 보고 직접 써 볼지 결정하세요.', 'Посмотрите демонстрации инструментов Gary, проектов VibeX и тесты новых моделей, чтобы решить, что попробовать.'],
  '按顺序观看：基础入门 → 进阶控图 → 工作流实战 → 维护排错。': ['Watch in order from the basics → advanced image control → practical workflows → maintenance and troubleshooting.', '基礎 → 高度な画像制御 → ワークフロー実践 → メンテナンスとトラブル対策の順にご覧ください。', '기초 → 고급 이미지 제어 → 워크플로 실습 → 유지보수와 문제 해결 순서로 보세요.', 'Порядок просмотра — основы → управление изображением → рабочие процессы на практике → обслуживание и диагностика.'],
  'AIPC 装机': ['AI PC builds', 'AI PC 自作', 'AI PC 조립', 'Сборка ПК для ИИ'],
  'AIPC 装机指南': ['AI PC build guide', 'AI PC 自作ガイド', 'AI PC 조립 가이드', 'Как собрать ПК для ИИ'],
  '跑 AI 该买什么电脑？从显卡到电源逐个讲透，按编号顺序观看，最后看问题汇总。': ['Which PC should you buy for AI? Explore each component from GPU to power supply. Watch in numerical order and finish with the FAQ.', 'AI に向く PC は？ GPU から電源までパーツごとに解説します。番号順に視聴して、最後に質問集をご覧ください。', 'AI에 맞는 PC는 무엇일까요? 그래픽 카드부터 전원 공급 장치까지 설명합니다. 번호순으로 보고 마지막에 질문 모음을 확인하세요.', 'Какой компьютер выбрать для ИИ? Разбираем все компоненты от видеокарты до блока питания. Смотрите по номерам, в конце — ответы на вопросы.'],
  '网络自救': ['Network fixes', 'ネット接続の復旧', '네트워크 복구', 'Проблемы с сетью'],
  '断网不用求人，按流程排查，99% 的问题自己就能修。': ['Lost your connection? Follow the troubleshooting steps to fix 99% of issues yourself.', 'ネットが切れても、手順に沿って原因を調べれば、問題の 99% は自分で解決できます。', '인터넷이 끊겼나요? 순서대로 점검하면 문제의 99%는 직접 해결할 수 있습니다.', 'Пропал интернет? Следуйте инструкции по диагностике, чтобы решить 99% проблем самостоятельно.'],
  '更多': ['More', 'その他', '더 보기', 'Ещё'],
  '更多教程': ['More tutorials', 'その他の講座', '더 많은 강좌', 'Другие уроки'],
  '无限画布、Seedance 实战、AI 服装广告等更多内容，站内持续整理中。先到主页看全量。': ['We’re adding infinite canvas tutorials, Seedance projects, AI fashion ads and more. Visit the channel for the full collection.', '無限キャンバスや Seedance の実践、AI ファッション広告などを順次掲載中です。全動画はチャンネルでご覧ください。', '무한 캔버스, Seedance 실습, AI 패션 광고 등을 정리하고 있습니다. 전체 영상은 채널 홈에서 보세요.', 'Добавляем материалы о бесконечном холсте, работе с Seedance и рекламе одежды с ИИ. Полная подборка доступна на канале.'],
  '新': ['New', '新着', '신규', 'Новое'],
  '↗ 在 B 站打开': ['↗ Open on Bilibili', '↗ Bilibili で開く', '↗ Bilibili에서 열기', '↗ Открыть на Bilibili'],
  '在 B 站打开': ['Open on Bilibili', 'Bilibili で開く', 'Bilibili에서 열기', 'Открыть на Bilibili'],
  'B 站主页': ['Bilibili channel', 'Bilibili チャンネル', 'Bilibili 채널', 'Канал на Bilibili'],
  '全部 145 期视频，国内海外都能看': ['All 145 videos, available in China and abroad', '全 145 本、中国国内外から視聴可能', '중국 안팎에서 볼 수 있는 전체 영상 145편', 'Все 145 видео доступны в Китае и за его пределами'],
  '无限画布系列': ['Infinite canvas series', '無限キャンバス講座', '무한 캔버스 시리즈', 'Серия о бесконечном холсте'],
  '画布入门、价格对比、平台横评、发布应用': ['Canvas basics, price and platform comparisons, app publishing', 'キャンバス入門・料金比較・サービス比較・アプリ公開', '캔버스 기초, 가격과 플랫폼 비교, 앱 게시', 'Основы работы с холстом, сравнение цен и платформ, публикация приложений'],
  'AI 视频实战': ['AI video projects', 'AI 動画の実践', 'AI 영상 실습', 'Практика создания видео с ИИ'],
  'Seedance 全系、Shotlab、服装广告全流程': ['All Seedance models, Shotlab and the full fashion ad workflow', 'Seedance 全シリーズ・Shotlab・ファッション広告の全工程', 'Seedance 전 시리즈, Shotlab, 패션 광고 제작 전 과정', 'Все модели Seedance, Shotlab и полный цикл создания рекламы одежды'],
  'YouTube 频道': ['YouTube channel', 'YouTube チャンネル', 'YouTube 채널', 'Канал на YouTube'],
  '海外镜像，46 期视频同步更新': ['International mirror with 46 videos updated in sync', '海外向けミラーで 46 本の動画を同時更新', '해외 미러 채널에 영상 46편 동시 업데이트', 'Зарубежное зеркало с синхронным обновлением 46 видео'],

  '联系 合作': ['Contact and collaborations', 'お問い合わせ・コラボ', '문의 및 협업', 'Контакты и сотрудничество'],
  '商务合作、工具评测、教程定制、技术交流，欢迎通过以下方式找到我。添加微信时请备注来意，加入私域获取最新资源与一对一答疑。': ['Contact me below for partnerships, tool reviews, custom tutorials or technical discussions. Please mention why you’re getting in touch when you add me on WeChat. Join my private community for new resources and one-on-one Q&A.', 'お仕事のご相談、ツールのレビュー、オーダーメイド講座、技術交流は以下からご連絡ください。WeChat の友達申請時にご用件をお書きください。会員向けコミュニティでは最新資料の配布や個別の質問対応を行っています。', '비즈니스 협업, 도구 리뷰, 맞춤 강좌, 기술 교류는 아래 연락처로 문의해 주세요. WeChat 친구 추가 시 용건을 남겨 주세요. 비공개 커뮤니티에서 최신 자료와 일대일 질의응답을 이용할 수 있습니다.', 'Свяжитесь со мной по вопросам сотрудничества, обзоров инструментов, индивидуальных уроков и обмена опытом. При добавлении в WeChat укажите цель обращения. В закрытом сообществе доступны новые материалы и личные ответы на вопросы.'],
  '微信': ['WeChat', 'WeChat', 'WeChat', 'WeChat'],
  '站点': ['Website', 'サイト', '웹사이트', 'Сайт'],
  '关注 B 站': ['Follow on Bilibili', 'Bilibili でフォロー', 'Bilibili에서 팔로우', 'Подписаться на Bilibili'],
  '微信二维码 1': ['WeChat QR code 1', 'WeChat QR コード 1', 'WeChat QR 코드 1', 'QR-код WeChat 1'],
  '微信二维码 2': ['WeChat QR code 2', 'WeChat QR コード 2', 'WeChat QR 코드 2', 'QR-код WeChat 2'],
  '社区功能 · 近期开放': ['Community features coming soon', 'コミュニティ機能・近日公開', '커뮤니티 기능 · 곧 공개', 'Скоро появятся функции сообщества'],
  '交流群、作品广场与更多互动功能正在筹备中，暂时没有开放注册登录，敬请关注。': ['Group chats, a project gallery and more ways to interact are in the works. Registration and sign-in are not available yet. Stay tuned.', '交流グループや作品ギャラリーなどを準備中です。登録とログインの受付開始まで、もうしばらくお待ちください。', '대화방, 작품 갤러리 등 다양한 소통 기능을 준비하고 있습니다. 아직 가입과 로그인을 지원하지 않습니다. 소식을 기다려 주세요.', 'Готовим группы для общения, галерею работ и другие функции. Регистрация и вход пока недоступны. Следите за новостями.'],
  '© 2025 GaryAIGC · 让 AI 创作更简单': ['© 2025 GaryAIGC · Making AI creation easier', '© 2025 GaryAIGC · AI 制作をもっと簡単に', '© 2025 GaryAIGC · 더 쉬운 AI 창작', '© 2025 GaryAIGC · Упрощаем творчество с ИИ'],
  '© 2025 Gary AIGC · 视频托管于 B 站，点击封面加载播放': ['© 2025 Gary AIGC · Videos hosted on Bilibili. Select a thumbnail to play.', '© 2025 Gary AIGC · Bilibili 配信。サムネイルを押すと動画を読み込んで再生します。', '© 2025 Gary AIGC · Bilibili 제공 영상입니다. 썸네일을 누르면 재생됩니다.', '© 2025 Gary AIGC · Видео размещены на Bilibili. Нажмите на обложку для просмотра.'],
  '© 2025 GaryAIGC · 所有资源皆为个人推荐，仅供学习交流 · 建议根据自身需求选择合适平台': ['© 2025 GaryAIGC · Personal recommendations for learning and discussion. Choose a platform that suits your needs.', '© 2025 GaryAIGC · 学習と情報交換のための個人的なおすすめです。目的に合ったサービスをお選びください。', '© 2025 GaryAIGC · 학습과 교류를 위한 개인 추천 자료입니다. 목적에 맞는 플랫폼을 선택하세요.', '© 2025 GaryAIGC · Личные рекомендации для обучения и обмена опытом. Выбирайте платформу с учётом своих задач.']
};

// Translate only listed UI labels, leaving article titles, links, codes and native i18n untouched.
  const originals = new WeakMap();
  const countNames = [
    ['Articles','Videos','Latest','Matches'],
    ['記事','動画','最新','一致'],
    ['글','영상','최근','검색 결과'],
    ['Статьи','Видео','Последние','Найдено']
  ];
  function labelFor(text,idx) {
    if(idx<0)return text;
    const t=text.trim();
    const k=t.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\p{Regional_Indicator}\s]+/u,'');
    const key=[t,k].find(s=>s&&Object.hasOwn(sectionTerms,s));
    if(key)return text.replace(key,sectionTerms[key][idx]);
    const [articles,video,latest,matches]=countNames[idx];
    let m=t.match(/^文章\s*(\d+)\s*·\s*视频\s*(\d+)$/);
    if(m)return articles+' '+m[1]+' · '+video+' '+m[2];
    m=t.match(/^(\d+)\s*(篇|期)$/);
    if(m)return (m[2]==='篇'?articles:video)+' '+m[1];
    m=t.match(/^最近\s*(\d+)\s*期$/);
    if(m)return latest+' '+m[1];
    m=t.match(/^匹配\s*(\d+)\s*\/\s*(\d+)\s*条$/);
    return m?matches+' '+m[1]+' / '+m[2]:text;
  }
  function translateSection(code,scope=document.body) {
    const idx=['en','ja','ko','ru'].indexOf(code);
    const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
    const ignore='script,style,noscript,svg,.ds-nav-shell,.ds-skip,.notranslate,[translate=no],[data-i18n],[data-ark-i18n],.brief-name,.brief-desc,.doc-title,.doc-desc,.video-title,.video-desc,.donate-strip,.unav,h1';
    function replace(node){
      if(!node.value && !node.nodeValue)return;
      const previous=originals.get(node);
      const source=previous?.display===node.nodeValue?previous.source:node.nodeValue;
      const display=labelFor(source,idx);
      if(display!==node.nodeValue) {
        originals.set(node,{source,display});
        node.nodeValue=display;
      }
    }
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(node.data.trim()&&!node.parentElement.closest(ignore))replace(node);
    }
    scope.querySelectorAll('[placeholder],[alt],[aria-label],[title]').forEach(el=>{
      if(el.closest(ignore))return;
      for(const attr of ['placeholder','aria-label','title','alt']){
        const node=el.getAttributeNode(attr);
        if(node)replace(node);
      }
    });
  }
  function watchSection(){
    const fields=document.querySelectorAll('#briefSearchMeta,.promo-copy,#rhCodeCopy,.res-btn:not([data-i18n]),.btn-copy');
    const watcher=new MutationObserver(changes=>{
      for(const el of new Set(changes.map(c=>c.target.nodeType===3?c.target.parentElement:c.target))) {
        if(el&&el.isConnected) translateSection(language,el);
      }
    });
    fields.forEach(el=>watcher.observe(el,{childList:true,subtree:true,characterData:true}));
  }

// Inserted into the isolated shell, before the existing navigation is assembled.
  const sectionPage = /^(benefits|resources|knowledge|community|videos)\.html$/.test(file);
  const localUI={
    zh:['创作工具','站内搜索','流光金','荧光青柠','暮山蓝','暗夜紫','鸢尾紫','暖纸白','冰川白','联系与合作','主导航'],
    en:['Creative tools','Search site','Luminous Gold','Signal Lime','Mountain Blue','Ultraviolet','Kimi Iris','Warm Paper','Arctic Light','Contact & collaboration','Main navigation'],
    ja:['制作ツール','サイト内検索','ブラックゴールド','ライム','山の夕暮れ','ウルトラバイオレット','アイリス','暖色の紙','アイスブルー','連絡・コラボ','メインナビゲーション'],
    ko:['창작 도구','사이트 검색','블랙 골드','라임','저녁 산빛','울트라 바이올렛','아이리스','따뜻한 종이','아이스 블루','문의 및 협업','기본 탐색'],
    ru:['Инструменты','Поиск по сайту','Чёрный с золотом','Лайм','Синие горы','Ультрафиолет','Ирис','Тёплая бумага','Ледяной свет','Связь и сотрудничество','Главное меню']
  };
  const previewMap={gold:'black-gold',lime:'dark-gold',blue:'dark-blue',purple:'dark-purple',iris:'kimi',warm:'light-warm',cool:'light-cool'};
  const wanted=new URLSearchParams(location.search).get('preview');
  let proofTone=Object.hasOwn(previewMap,wanted)?previewMap[wanted]:null;
  try {
    if(proofTone)sessionStorage.setItem('studioPreview',proofTone);
    else proofTone=sessionStorage.getItem('studioPreview');
    if(!themeIds.includes(savedUiTheme))savedUiTheme=localStorage.getItem('gary-theme');
  } catch {}
  savedUiTheme=[proofTone,savedUiTheme,'dark-blue'].find(t=>themeIds.includes(t));
  document.documentElement.setAttribute("data-theme",savedUiTheme);
  document.documentElement.setAttribute("data-suite","");
  function localiseStudio(code,words) {
    const labels=localUI[code];
    navShell.querySelectorAll('[data-theme-option]').forEach((button,i)=>{
      button.querySelector('span:nth-child(2)').textContent=labels[i+2];
      button.setAttribute('aria-label',labels[i+2]);
    });
    navShell.querySelector('nav').setAttribute('aria-label',labels[10]);
    navShell.querySelector('.ds-brand').setAttribute('aria-label','GaryAIGC · '+words.home);
    if(!sectionPage){
      const finder=navShell.querySelector('.studio-search');
      if(finder){finder.setAttribute('aria-label',labels[1]);finder.title=labels[1]}
      return;
    }
    const title=document.querySelector('h1 span')||document.querySelector('h1');
    const key=file.replace('.html','');
    if(title && code!=='zh') title.textContent=key==='community'?labels[9]:words[key];
    if(title && code==='zh') title.textContent=({benefits:'AI福利',knowledge:'知识库文档',community:'联系 合作'})[key]||words[key];
    document.title=(key==='community'?labels[9]:words[key])+' · GaryAIGC';
    const search=navShell.querySelector('.studio-search');
    if(search){search.setAttribute('aria-label',labels[1]);search.title=labels[1]}
  }

  var dictionary = {
    zh: { home: "AI 创作", benefits: "AI 福利", knowledge: "知识库", resources: "资源库", videos: "视频教程", community: "社区", theme: "主题", language: "语言", menu: "菜单", donate: "打赏作者", donateTitle: "请作者喝杯咖啡", donateDesc: "如果本站对你有帮助，微信扫码支持一下。", close: "关闭", skip: "跳到主要内容", brand: "AI 创作者实验室" },
    en: { home: "AI Studio", benefits: "Benefits", knowledge: "Knowledge", resources: "Resources", videos: "Videos", community: "Community", theme: "Theme", language: "Language", menu: "Menu", donate: "Support Gary", donateTitle: "Buy Gary a coffee", donateDesc: "If this site helps, scan with WeChat to support the creator.", close: "Close", skip: "Skip to content", brand: "AI Creator Lab" },
    ja: { home: "AI 制作", benefits: "AI 特典", knowledge: "ナレッジ", resources: "リソース", videos: "動画講座", community: "コミュニティ", theme: "テーマ", language: "言語", menu: "メニュー", donate: "作者を応援", donateTitle: "作者にコーヒーを", donateDesc: "役に立ったら、WeChatで応援してください。", close: "閉じる", skip: "本文へ移動", brand: "AI クリエイターラボ" },
    ko: { home: "AI 제작", benefits: "AI 혜택", knowledge: "지식 베이스", resources: "리소스", videos: "영상 강좌", community: "커뮤니티", theme: "테마", language: "언어", menu: "메뉴", donate: "후원하기", donateTitle: "커피 한 잔 후원", donateDesc: "사이트가 도움이 되었다면 WeChat으로 응원해 주세요.", close: "닫기", skip: "본문으로 이동", brand: "AI 크리에이터 랩" },
    ru: { home: "AI Студия", benefits: "Бонусы", knowledge: "База знаний", resources: "Ресурсы", videos: "Видео", community: "Сообщество", theme: "Тема", language: "Язык", menu: "Меню", donate: "Поддержать", donateTitle: "Угостить автора кофе", donateDesc: "Если сайт полезен, поддержите автора через WeChat.", close: "Закрыть", skip: "К содержанию", brand: "Лаборатория AI" }
  };
  var languageNames = { zh: "中文", en: "English", ja: "日本語", ko: "한국어", ru: "Русский" };
  var validLanguages = Object.keys(dictionary);
  var savedLanguage;
  try { savedLanguage = localStorage.getItem("gary-lang"); } catch (e) {}
  var language = validLanguages.indexOf(savedLanguage) >= 0 ? savedLanguage : "zh";

  function icon(name) {
    var icons = {
      sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
      palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a9 9 0 100 18h1.2a2 2 0 001.5-3.3 1.7 1.7 0 011.3-2.8h2a3 3 0 003-3A9 9 0 0012 3z"/><circle cx="7.5" cy="10" r="1"/><circle cx="10" cy="6.8" r="1"/><circle cx="14" cy="7" r="1"/></svg>',
      globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
      menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
    };
    return icons[name] || "";
  }

  for(const key of Object.keys(dictionary))dictionary[key].tools=localUI[key][0];
  var navItems = [
    ["home", "index.html"],
    ["benefits", "benefits.html"],
    ["knowledge", "knowledge.html"],
    ["resources", "resources.html"],
    ["videos", "videos.html"],
    ["community", "community.html"]
  ];

  if (!isSiteHome) navItems.splice(5,0,["tools","index.html#tools"]);
  function activeKey() {
    if (inGaryPrompt) return "tools";
    if (file === "404.html") return "";
    if (inArticles && file === "runninghub-membership-2026.html") return "benefits";
    if (['zhenzhen-promo.html','h3-price.html'].includes(file)) return 'benefits';
    if (inArticles || !isSiteHome && !sectionPage) return "knowledge";
    if (isSiteHome) return "home";
    for (var i = 0; i < navItems.length; i += 1) {
      if (navItems[i][1] === file) return navItems[i][0];
    }
    return "";
  }

  var progress = document.createElement("div");
  progress.className = "ds-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  var skip = document.createElement("a");
  skip.className = "ds-skip";
  
  document.body.insertBefore(skip, document.body.firstChild);

  var mainTarget = document.querySelector("main") || document.querySelector(".container") || document.body.children[1];
  if (mainTarget && !mainTarget.id) mainTarget.id = "ds-main";

  skip.href = "#" + (mainTarget?.id || "ds-main");
  var navShell = document.createElement("div");
  navShell.className = "ds-nav-shell";
  var links = navItems.map(function (item) {
    return '<a href="' + root + item[1] + '" data-ds-label="' + item[0] + '"' + (activeKey() === item[0] ? ' class="is-active" aria-current="page"' : "") + "></a>";
  }).join("");
  var languageButtons = validLanguages.map(function (code) {
    return '<button type="button" data-lang="' + code + '">' + languageNames[code] + "</button>";
  }).join("");
  var themeButtons = themes.map(function (theme) {
    return '<button type="button" data-theme-option="' + theme.id + '"><span class="ds-theme-swatch" style="--swatch-a:' + theme.colors[0] + ';--swatch-b:' + theme.colors[1] + '"></span><span>' + theme.name + '</span><i>✓</i></button>';
  }).join("");
  navShell.innerHTML =
    '<nav class="ds-nav" aria-label="Primary">' +
      '<a class="ds-brand" href="' + root + 'index.html" aria-label="GaryAIGC home">' +
        '<span class="ds-brand-mark">G.</span><span class="ds-brand-copy"><strong>GaryAIGC</strong><small data-ds-label="brand"></small></span>' +
      "</a>" +
      '<div class="ds-links">' + links + "</div>" +
      '<div class="ds-controls">' +
        '<div class="ds-theme-picker"><button class="ds-control ds-theme" type="button" aria-haspopup="true" aria-expanded="false">' + icon("palette") + '<span data-ds-label="theme"></span></button><div class="ds-theme-menu">' + themeButtons + "</div></div>" +
        '<div class="ds-lang"><button class="ds-control" type="button" aria-haspopup="true" aria-expanded="false">' + icon("globe") + '<span data-ds-label="language"></span></button><div class="ds-lang-menu">' + languageButtons + "</div></div>" +
        '<button class="ds-menu-toggle" type="button" aria-expanded="false" aria-label="Menu">' + icon("menu") + "</button>" +
      "</div>" +
    "</nav>";
  document.body.insertBefore(navShell, document.body.firstChild);

  var nav = navShell.querySelector(".ds-nav");
  if(!isSiteHome){
    const search=document.createElement('a');
    search.className="ds-control studio-search";
    search.href=root+"index.html?search=1";
    search.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="8"/><path d="m17 17 5 5"/></svg>';
    navShell.querySelector('.ds-controls').prepend(search);
  }
  var menuToggle = navShell.querySelector(".ds-menu-toggle");
  var lang = navShell.querySelector(".ds-lang");
  var langToggle = lang.querySelector(".ds-control");
  var themePicker = navShell.querySelector(".ds-theme-picker");
  var themeToggle = themePicker.querySelector(".ds-theme");

/* Shared shell fragment. The canonical links, current page and locale all come
   from the primary navigation. Keep the short visual labels on small screens. */
const compactLabels = {
  zh: ['首页', 'AI 福利', '知识库', '资源库', '回到顶部', '栏目直达'],
  en: ['Home', 'AI Perks', 'Learn', 'Resources', 'Back to top', 'Quick navigation'],
  ja: ['ホーム', 'AI 特典', 'ナレッジ', '素材', 'ページ上部へ', 'クイック移動'],
  ko: ['홈', 'AI 혜택', '지식', '자료', '맨 위로', '빠른 이동'],
  ru: ['Главная', 'Бонусы', 'Знания', 'Ресурсы', 'Наверх', 'Быстрая навигация']
};
for (const code of validLanguages) dictionary[code].home = compactLabels[code][0];

const quick = document.createElement('div');
const rail = document.createElement('nav');
const jump = document.createElement('button');
const endSpace = document.createElement('div');
const brandLink = nav.querySelector('.ds-brand');
const compact = matchMedia('(max-width: 900px)');
quick.id = 'way-dock';
quick.translate = false;
quick.className = 'notranslate';
endSpace.id = 'way-space';
endSpace.setAttribute('aria-hidden','true');
jump.type = 'button';
jump.id = 'way-top';
jump.disabled = true;
jump.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M12 20V8m-6 6 6-6 6 6"/></svg>';

const quickLinks = ['home','benefits','knowledge','resources'].map(key => {
  const source = nav.querySelector('.ds-links [data-ds-label="' + key + '"]');
  const link = document.createElement('a');
  link.dataset.wayLink = key;
  link.href = source.href;
  if (source.hasAttribute('aria-current')) link.setAttribute('aria-current', 'page');
  rail.append(link);
  return {key,link};
});
function updateQuickLabels(code) {
  const labels = compactLabels[code];
  rail.setAttribute('aria-label', labels[5]);
  jump.setAttribute('aria-label', labels[4]);
  jump.title = labels[4];
  brandLink.title = labels[0];
  quickLinks.forEach(({key,link}, i) => {
    link.textContent = labels[i];
    link.title = dictionary[code][key];
    link.setAttribute('aria-label', labels[i] === link.title ? labels[i] : labels[i] + ' · ' + link.title);
  });
}
function updateQuickState(y) {
  const ready = y > (compact.matches ? 2 : Math.min(innerHeight * .58, 360));
  quick.classList.toggle('available', ready);
  if (jump.disabled === ready) jump.disabled = !ready;
}
function returnToStart() {
  brandLink.focus({preventScroll:true});
  window.scrollTo({top:0, left:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
jump.addEventListener('click',returnToStart);
if (isSiteHome) quickLinks[0].link.addEventListener('click', e => {
  if (e.button || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  returnToStart();
});
quick.append(rail,jump);
document.body.append(endSpace,quick);
document.documentElement.setAttribute('data-way','bar');
function closeStudioMenu() {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded','false');
}
document.addEventListener('click', e => {
  if (!menuToggle.contains(e.target)) closeStudioMenu();
}, true);
compact.addEventListener('change', closeStudioMenu);
addEventListener('resize', () => updateQuickState(scrollY));
addEventListener('pageshow', () => updateQuickState(scrollY));

  function applyLanguage(code, callPageTranslator) {
    language = validLanguages.indexOf(code) >= 0 ? code : "zh";
    var words = dictionary[language];
    localiseStudio(language,words);
    updateQuickLabels(language);
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.querySelectorAll("[data-ds-label]").forEach(function (element) {
      var key = element.getAttribute("data-ds-label");
      if (words[key]) element.textContent = words[key];
    });
    if(sectionPage)translateSection(code);
    skip.textContent = words.skip;
    menuToggle.setAttribute("aria-label",words.menu);
    langToggle.setAttribute('aria-label',words.language);
    themeToggle.setAttribute('aria-label',words.theme);
    lang.querySelectorAll("[data-lang]").forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-lang") === language);
      button.setAttribute("aria-pressed",String(button.classList.contains("is-active")));
    });
    var donation = document.querySelector(".donate-strip");
    if (donation) donation.textContent = words.donate;
    var injectedTitle = document.querySelector("[data-ds-donate-title]");
    var injectedDesc = document.querySelector("[data-ds-donate-desc]");
    var injectedClose = document.querySelector("[data-ds-donate-close]");
    if (injectedTitle) injectedTitle.textContent = words.donateTitle;
    if (injectedDesc) injectedDesc.textContent = words.donateDesc;
    if (injectedClose) injectedClose.textContent = words.close;
    try { localStorage.setItem("gary-lang", language); } catch (e) {}
    if (callPageTranslator && typeof window.setLang === "function") {
      try { window.setLang(language); } catch (e) {}
    }
  }

  langToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    var open = !lang.classList.contains("is-open");
    lang.classList.toggle("is-open", open);
    langToggle.setAttribute("aria-expanded", String(open));
    themePicker.classList.remove("is-open");
    themeToggle.setAttribute("aria-expanded", "false");
  });
  lang.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-lang"), true);
      lang.classList.remove("is-open");
      langToggle.setAttribute("aria-expanded", "false");
    });
  });

  menuToggle.addEventListener("click", function () {
    var open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navShell.querySelectorAll(".ds-links a").forEach(function (link) {
    link.addEventListener("click", closeStudioMenu);
  });

  function applyTheme(themeId, persist) {
    var next = themeIds.indexOf(themeId) >= 0 ? themeId : "dark-gold";
    if (!sectionPage && typeof window.setTheme === "function") {
      try { window.setTheme(next); } catch (e) { document.documentElement.setAttribute("data-theme", next); }
    } else document.documentElement.setAttribute("data-theme", next);
    document.documentElement.setAttribute("data-theme", next);
    themePicker.querySelectorAll("[data-theme-option]").forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-theme-option") === next);
      button.setAttribute("aria-pressed",String(button.classList.contains("is-active")));
    });
    if (persist !== false) {
      const where=new URL(location.href);
      if(where.searchParams.has('preview')){where.searchParams.delete('preview');history.replaceState(null,'',where.href);}
      try {
        sessionStorage.removeItem('studioPreview');
        localStorage.setItem("gary-ui-theme", next);
        localStorage.setItem("gary-theme", next);
      } catch (e) {}
    }
  }

  applyTheme(savedUiTheme || document.documentElement.getAttribute("data-theme"), false);
  themeToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    var open = !themePicker.classList.contains("is-open");
    themePicker.classList.toggle("is-open", open);
    themeToggle.setAttribute("aria-expanded", String(open));
    lang.classList.remove("is-open");
    langToggle.setAttribute("aria-expanded", "false");
  });
  themePicker.querySelectorAll("[data-theme-option]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.getAttribute("data-theme-option"), true);
      themePicker.classList.remove("is-open");
      themeToggle.setAttribute("aria-expanded", "false");
    });
  });

  function ensureDonation() {
    var button = document.querySelector(".donate-strip");
    var modal = document.getElementById("donateModal");
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "donate-strip";
      button.id = "donateBtn";
      document.body.appendChild(button);
    }
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "modal-mask";
      modal.id = "donateModal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = '<div class="modal-card"><div class="modal-title" data-ds-donate-title></div><div class="modal-desc" data-ds-donate-desc></div><div class="modal-qr"><img src="' + root + 'wx-pay.jpg" alt="WeChat payment QR code"></div><button type="button" class="modal-close" data-ds-donate-close></button></div>';
      document.body.appendChild(modal);
    }
    if (!button.dataset.dsBound) {
      button.dataset.dsBound = "true";
      button.addEventListener("click", function () {
        modal.classList.add("show");
        document.documentElement.style.overflow = "hidden";
      });
    }
    if (!modal.dataset.dsBound) {
      modal.dataset.dsBound = "true";
      modal.addEventListener("click", function (event) {
        if (event.target === modal || event.target.closest(".modal-close")) {
          modal.classList.remove("show");
          document.documentElement.style.overflow = "";
        }
      });
    }
  }

  ensureDonation();

  /* Wide data tables remain readable on small screens without widening the
     document. This wrapper is presentation-only and leaves table content intact. */
  document.querySelectorAll("table").forEach(function (table) {
    if (table.parentElement && table.parentElement.classList.contains("ds-table-scroll")) return;
    var scroller = document.createElement("div");
    scroller.className = "ds-table-scroll";
    table.parentNode.insertBefore(scroller, table);
    scroller.appendChild(table);
  });

  applyLanguage(language, false);
  if(sectionPage)watchSection();

  document.addEventListener("click", function (event) {
    if (!lang.contains(event.target)) {
      lang.classList.remove("is-open");
      langToggle.setAttribute("aria-expanded", "false");
    }
    if (!themePicker.contains(event.target)) {
      themePicker.classList.remove("is-open");
      themeToggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    lang.classList.remove("is-open");
    langToggle.setAttribute("aria-expanded", "false");
    themePicker.classList.remove("is-open");
    themeToggle.setAttribute("aria-expanded", "false");
    var modal = document.getElementById("donateModal");
    if (modal) modal.classList.remove("show");
    document.documentElement.style.overflow = "";
  });

  var ticking = false;
  function updateScrollState() {
    var top = window.scrollY || document.documentElement.scrollTop;
    var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    progress.style.width = Math.min(100, top / max * 100) + "%";
    nav.classList.toggle("is-scrolled", top > 18);
    updateQuickState(top);
    ticking = false;
  }
  addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });
  updateScrollState();

  if (matchMedia("(pointer:fine)").matches) {
    addEventListener("pointermove", function (event) {
      document.body.style.setProperty("--ds-pointer-x", event.clientX + "px");
      document.body.style.setProperty("--ds-pointer-y", event.clientY + "px");
    }, { passive: true });
  }

  /* The former home layout used an internal desktop scroller. The new visual
     layer restores normal document scrolling while leaving the legacy code in
     place for easy migration and rollback. */
  if (document.body.classList.contains("ds-home")) {
    addEventListener("wheel", function (event) {
      event.stopImmediatePropagation();
    }, { capture: true, passive: true });
    document.addEventListener("click", function (event) {
      var anchor = event.target.closest && event.target.closest('a[href^="#"]');
      if (!anchor) return;
      var id = anchor.getAttribute("href").slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#" + id);
    }, true);
  }

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    document.body.classList.add("ds-reveal-ready");
    var targets = document.querySelectorAll(".cat-card,.tool-card,.brief-panel,.section,.article > h1,.article-body > *,body.ds-article .sec");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("ds-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6%", threshold: .05 });
    targets.forEach(function (target, index) {
      target.style.transitionDelay = Math.min(index % 6 * 42, 210) + "ms";
      observer.observe(target);
    });
  }

  addEventListener("load", function () {
    applyLanguage(language, true);
  }, { once: true });
})();
