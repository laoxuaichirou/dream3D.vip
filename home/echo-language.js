// Supplement the five section pages after suite-shell. Exact source strings only.
(() => {
  'use strict';
  const root = document.documentElement;
  const locale = () => ['en', 'ja', 'ko', 'ru'].indexOf(root.lang.split('-')[0]);
  const select = (values, source) => values[locale()] ?? source;
  const renderers = [];
  const terms = {
    '请作者喝杯咖啡': ['Buy Gary a coffee','作者にコーヒーを','커피 한 잔 후원','Угостить автора кофе'],
    '如果你觉得本站对你有帮助，微信扫码支持一下，任意金额都是鼓励': ['If this site helps you, scan with WeChat to support me. Any amount is appreciated.','サイトが役に立ったら、WeChat で読み取って応援してください。金額は自由です。','도움이 되셨다면 WeChat으로 QR 코드를 스캔해 주세요. 금액에 관계없이 큰 힘이 됩니다.','Если сайт вам помог, отсканируйте код в WeChat. Буду благодарен за любую сумму.'],
    '微信收款码': ['WeChat payment QR code','WeChat 決済用 QR コード','WeChat 결제 QR 코드','QR-код для оплаты в WeChat'],
    '关闭': ['Close','閉じる','닫기','Закрыть'],
    '模型接入速度、性价比、功能都是 Top！主推': ['Fast model releases, excellent value and a broad toolkit. My picks are','新モデル対応の速さ、コスパ、機能が魅力。おすすめは','빠른 모델 도입과 뛰어난 가성비, 다양한 기능이 강점입니다. 추천 기능은','Быстрая поддержка новых моделей, отличная цена и функциональность. Рекомендую'],
    '模型接入速度、性价比、功能都很强。主推': ['Fast model support, good value and strong features. My picks are','新モデルへの対応が速く、機能もコスパも充実。おすすめは','새 모델 도입이 빠르고 기능과 가성비가 좋습니다. 추천 기능은','Быстрая интеграция моделей, доступные цены и широкие возможности. Рекомендую'],
    'RHTV 无限画布': ['RHTV Infinite Canvas','RHTV 無限キャンバス','RHTV 무한 캔버스','Бесконечный холст RHTV'],
    '与': [' and','と',' 및',' и'],
    'VibeX 云端 Coding': ['VibeX Cloud Coding','VibeX クラウド開発','VibeX 클라우드 코딩','Облачная разработка VibeX'],
    '（一句话生成项目，内置 Hermes），ComfyUI 在线工作流和 AI 应用同样强大。适配 GPT-Image-2、Nano Banana Pro、Seedance 等上百个模型。': [' (generate a project from one prompt with built-in Hermes). Online ComfyUI workflows and AI apps are equally capable. Hundreds of models are supported, including GPT-Image-2, Nano Banana Pro and Seedance.','（Hermes 内蔵で、一文からプロジェクトを生成）。オンラインの ComfyUI ワークフローや AI アプリも充実。GPT-Image-2、Nano Banana Pro、Seedance など数百のモデルに対応。','(Hermes 내장, 한 문장으로 프로젝트 생성)입니다. 온라인 ComfyUI 워크플로와 AI 앱도 강력합니다. GPT-Image-2, Nano Banana Pro, Seedance 등 수백 개 모델을 지원합니다.',' (проект по одному запросу, Hermes встроен). Также доступны мощные онлайн-процессы ComfyUI и ИИ-приложения. Поддерживаются сотни моделей, включая GPT-Image-2, Nano Banana Pro и Seedance.'],
    '（一句话生成项目，内置 Hermes），也支持 ComfyUI 在线工作流和 AI 应用，覆盖 GPT-Image-2、Nano Banana Pro、Seedance 等上百个模型。': [' (generate a project from one prompt with built-in Hermes). Also supports online ComfyUI workflows, AI apps and hundreds of models including GPT-Image-2, Nano Banana Pro and Seedance.','（Hermes 内蔵で、一文からプロジェクトを生成）。オンライン ComfyUI、AI アプリ、GPT-Image-2、Nano Banana Pro、Seedance など数百のモデルにも対応。','(Hermes 내장, 한 문장으로 프로젝트 생성)입니다. 온라인 ComfyUI 워크플로, AI 앱과 GPT-Image-2, Nano Banana Pro, Seedance 등 수백 개 모델도 지원합니다.',' (проект по одному запросу, Hermes встроен). Есть онлайн-процессы ComfyUI, ИИ-приложения и сотни моделей, включая GPT-Image-2, Nano Banana Pro и Seedance.'],
    '模型最多': ['Widest model selection','最多のモデル数','최다 모델','Больше всего моделей'],
    '性价比之王': ['Best value','コスパ抜群','최고의 가성비','Лучшая цена и качество'],
    '性价比高': ['Great value','高コスパ','높은 가성비','Выгодная цена'],
    'ComfyUI 在线': ['ComfyUI online','オンライン ComfyUI','온라인 ComfyUI','ComfyUI онлайн'],
    '工作流社区': ['Workflow community','ワークフロー交流','워크플로 커뮤니티','Обмен рабочими процессами'],
    '/ 海外站': ['/ Global','/ 海外版','/ 글로벌','/ Другие страны'],
    'AIX 无限画布': ['AIX Infinite Canvas','AIX 無限キャンバス','AIX 무한 캔버스','Бесконечный холст AIX'],
    '不仅能创作，还能推广赚钱！AI 原生创作画布，无限图层自由排版，功能更新快，邀请好友注册使用还有推广收益。': ['Create and earn through referrals. This AI canvas offers unlimited layers, flexible layouts and frequent updates. Earn when friends sign up and use it.','無限レイヤーと自由な配置が特徴の AI キャンバス。機能更新も速く、友人が招待から登録して使うと紹介収益が得られます。','무제한 레이어와 자유로운 배치를 지원하고 업데이트가 빠른 AI 캔버스입니다. 초대한 친구가 가입하고 사용하면 추천 수익도 얻을 수 있습니다.','Холст с ИИ, неограниченными слоями, свободной компоновкой и частыми обновлениями. Зарабатывайте, приглашая друзей зарегистрироваться и пользоваться сервисом.'],
    'AI 原生创作画布，无限图层自由排版，功能更新快，也支持邀请推广收益。': ['AI canvas with unlimited layers, flexible layouts, frequent updates and referral earnings.','無限レイヤーと自由な配置に対応する AI キャンバス。更新が速く、紹介収益にも対応。','무제한 레이어와 자유 배치, 빠른 업데이트와 추천 수익을 지원하는 AI 캔버스.','ИИ-холст со свободной компоновкой, неограниченными слоями, частыми обновлениями и доходом от приглашений.'],
    '老牌云平台，靠谱稳定。GPU 算力共享，支持 AI 训练、推理、渲染，按量计费。': ['Established cloud platform with reliable shared GPUs for AI training, inference and rendering. Pay for usage.','安定した老舗クラウド。AI 学習、推論、レンダリング向けの共有 GPU を従量課金で利用できます。','오랜 경험과 안정성을 갖춘 클라우드. AI 학습, 추론, 렌더링용 공유 GPU를 사용량에 따라 결제합니다.','Проверенное облако с оплатой по факту использования общих GPU для обучения, инференса и рендеринга.'],
    '老牌云平台，提供 GPU 算力共享，支持训练、推理、渲染，按量计费。': ['Established cloud service with shared GPUs for training, inference and rendering, billed by usage.','学習、推論、レンダリング向け共有 GPU を従量課金で提供する老舗クラウド。','학습, 추론, 렌더링용 공유 GPU를 사용량 단위로 제공하는 오랜 경력의 클라우드.','Облачный сервис с общими GPU для обучения, инференса и рендеринга. Оплата по факту использования.'],
    '模型最全，价格划算！大模型 API 聚合平台，认证就送体验金，零门槛上手。': ['A broad range of models at affordable rates through one API platform. Verify your account for trial credit to get started.','豊富なモデルを手頃な料金で利用できる API 集約サービス。認証でお試し枠を受け取って手軽に始められます。','다양한 모델을 합리적인 가격으로 이용할 수 있는 통합 API 플랫폼. 인증 후 체험 크레딧으로 시작하세요.','Единая API-платформа с широким выбором моделей и доступными ценами. Пробные средства после подтверждения личности.'],
    '模型齐全、价格友好，大模型 API 聚合平台，认证即可领取体验金。': ['One API platform with a wide choice of models and affordable rates. Verify your account for trial credit.','多様なモデルを手頃な料金で利用できる API 集約サービス。認証でお試し枠を受け取れます。','다양한 모델과 합리적 요금의 통합 API 플랫폼. 인증 시 체험 크레딧 제공.','Единая платформа API с широким выбором моделей и доступными ценами. Пробные средства после проверки.'],
    '一站式 AI 生成 API：视频（即梦 Seedance）、图片、音频 TTS 与语言模型，异步任务按量计费，即开即用。': ['One AI API for Seedance video, images, text-to-speech and language models. Ready to use, with usage-based billing for asynchronous jobs.','Seedance 動画、画像、音声合成、言語モデルをまとめた AI API。すぐに利用でき、非同期タスクは従量課金です。','Seedance 영상, 이미지, 음성 합성, 언어 모델을 위한 통합 AI API. 즉시 사용 가능하며 비동기 작업은 사용량 기준 과금.','Единый API для видео Seedance, изображений, синтеза речи и языковых моделей. Можно начать сразу. Асинхронные задачи оплачиваются по использованию.'],
    '即梦 Seedance API 中转平台，视频生成接口稳定，按量计费，即开即用。': ['Seedance API gateway with stable video generation, usage-based billing and immediate access.','安定した動画生成に対応する Seedance API 中継サービス。従量課金ですぐに利用可能。','안정적인 영상 생성과 사용량 기반 과금을 지원하는 Seedance API 중계 서비스. 바로 사용 가능.','Шлюз API Seedance для стабильной генерации видео. Сразу доступен с оплатой по использованию.'],
    '注册送 300 点': ['300 points on sign-up','登録で 300 ポイント','가입 시 300포인트','300 баллов за регистрацию'],
    '注册送 10 元算力': ['¥10 compute credit on sign-up','登録で 10 元分の計算枠','가입 시 연산 크레딧 10위안','¥10 на вычисления за регистрацию'],
    '实名送 16 元': ['¥16 after ID verification','本人確認で 16 元','본인 인증 시 16위안','¥16 за проверку личности'],
    '注册即享 API 额度': ['API credit on sign-up','登録で API 利用枠','가입 시 API 크레딧','Лимит API за регистрацию'],
    '荐': ['★','★','★','★'],
    '网盘推广 · 短剧推广 · APP 拉新 · 官方直签': ['Cloud drives · Short dramas · App referrals · Direct contracts','クラウド・短編ドラマの紹介・アプリ新規獲得・直接契約','클라우드와 숏드라마 홍보 · 앱 신규 가입 · 직접 계약','Облачные диски · Сериалы · Пользователи приложений · Прямые договоры'],
    '推广变现 · 注册送 300 点': ['Referral earnings · 300 points on sign-up','紹介収益・登録で 300 ポイント','추천 수익 · 가입 시 300포인트','Доход от приглашений · 300 баллов за регистрацию'],
    'ComfyUI 在线画布 · 工作流一键运行 · 模型最多': ['Online ComfyUI canvas · One-click workflows · Widest model selection','オンライン ComfyUI・ワンクリック実行・最多のモデル数','온라인 ComfyUI · 원클릭 워크플로 · 최다 모델','Холст ComfyUI онлайн · Запуск в один клик · Большой выбор моделей'],
    'AI 原生创作画布 · 自由排版 · 可接单赚钱': ['AI canvas · Flexible layouts · Paid commissions','AI キャンバス・自由な配置・制作依頼で収益化','AI 캔버스 · 자유 배치 · 유료 의뢰','Холст с ИИ · Свободная компоновка · Работа на заказ'],
    '新片场旗下 · 20年老牌影视工厂 · 优质模板多 · AI 图像生成与编辑': ['Part of Xinpianchang · 20 years in production · Templates and AI image creation and editing','新片場系列・映像制作 20 年・豊富なテンプレート・AI 画像生成と編集','신편장 계열 · 영상 제작 20년 · 다양한 템플릿 · AI 이미지 생성 및 편집','Xinpianchang · 20 лет видеопроизводства · Шаблоны, генерация и обработка изображений'],
    'AI 图像编辑 · 智能抠图 · AI 扩图 · 风格迁移': ['AI image editing · Cutouts · Outpainting · Style transfer','AI 画像編集・切り抜き・画像拡張・スタイル変換','AI 이미지 편집 · 배경 제거 · 이미지 확장 · 스타일 전환','ИИ-редактор · Удаление фона · Расширение кадра · Перенос стиля'],
    '模型最全，价格划算，认证就送体验金。大模型 API 聚合平台。': ['Model API hub with a wide selection, affordable rates and trial credit after verification.','多数のモデルを手頃に使える API 集約サービス。認証でお試し枠を付与。','다양한 모델을 저렴하게 제공하는 API 플랫폼. 인증 시 체험 크레딧 제공.','Агрегатор API с широким выбором моделей, доступными тарифами и пробным балансом после проверки.'],
    '通义千问官方 Token 计划 · 千问系列大模型 API': ['Official Qwen token plan · Qwen model APIs','Qwen 公式トークンプラン・Qwen モデル API','Qwen 공식 토큰 플랜 · Qwen 모델 API','Официальный план токенов Qwen · API моделей Qwen'],
    '视频 · 图片 · 音频 TTS · 语言模型，一站式 AI API 中转': ['API gateway for video, images, speech synthesis and language models','動画・画像・音声合成・言語モデルの統合 API 中継','영상, 이미지, 음성 합성, 언어 모델 통합 API 중계','Единый шлюз API для видео, изображений, синтеза речи и языковых моделей'],
    '老牌云平台，GPU 算力共享，支持训练、推理、渲染': ['Established cloud service with shared GPUs for training, inference and rendering','老舗クラウド・学習、推論、レンダリング向け共有 GPU','학습, 추론, 렌더링용 공유 GPU 클라우드','Облачные GPU для обучения, инференса и рендеринга'],
    '一键部署 AI 绘画 · LLM · 支持 GPU 实例': ['One-click deployment for AI art and LLMs · GPU instances','AI 画像生成と LLM をワンクリックで展開・GPU 対応','AI 그림 및 LLM 원클릭 배포 · GPU 인스턴스','Запуск генерации изображений и LLM в один клик · Поддержка GPU'],
    'AI 全流程部署体验 · 模型训练 · 微调 · 推理一站式': ['End-to-end AI deployment · Training, fine-tuning and inference','AI 導入から学習・微調整・推論まで一括対応','AI 배포부터 모델 학습, 미세 조정, 추론까지','Полный цикл развёртывания ИИ · Обучение, дообучение и инференс'],
    '海外 API 中转服务 · 稳定访问 ChatGPT / Claude 等接口': ['International API gateway · Stable access to ChatGPT, Claude and more','海外 API 中継・ChatGPT や Claude などに安定接続','해외 API 중계 · ChatGPT, Claude 등 안정적인 접속','Шлюз зарубежных API · Стабильный доступ к ChatGPT, Claude и другим сервисам'],
    '大厂官方合作的拉新任务平台（聚名科技旗下，阿里/百度/字节一级服务商）。主打夸克/百度/UC 网盘推广，还有短剧推广、APP 拉新，5-15 元/单，按单结算。我已跑通，适合有流量渠道或想做副业的朋友。': [
      'A user acquisition platform from Juming Technology, a direct service provider for Alibaba, Baidu and ByteDance. Promote Quark, Baidu or UC cloud drives, short dramas and apps. Each order pays ¥5–15. I’ve tried it myself. It suits people with an audience or looking for side work.',
      '阿里・百度・字節の一次サービス事業者、聚名科技の新規ユーザー獲得プラットフォーム。夸克・百度・UC のクラウド、短編ドラマやアプリの紹介で 1 件 5～15 元、案件ごとに精算。私も実践済みで、集客経路のある方や副業を探す方に向いています。',
      '알리바바, 바이두, 바이트댄스의 1차 서비스 업체인 聚名科技의 신규 사용자 유치 플랫폼입니다. Quark, Baidu, UC 클라우드와 숏드라마, 앱 홍보로 건당 5~15위안을 정산합니다. 제가 직접 해 봤고 홍보 채널이 있거나 부업을 찾는 분에게 적합합니다.',
      'Сервис привлечения пользователей от Juming Technology, прямого партнёра Alibaba, Baidu и ByteDance. Продвижение облачных дисков Quark, Baidu и UC, мини-сериалов и приложений. Оплата за каждый заказ от 5 до 15 юаней. Я сам попробовал. Подойдёт тем, у кого есть аудитория или кто ищет подработку.'
    ],

    'AI 原生创作画布，无限图层自由排版，功能更新快。平台自带推广分成机制，邀请好友注册使用即可获得推广收益，适合有流量渠道的朋友。': [
      'AI canvas with unlimited layers, flexible layouts and frequent updates. Earn referral income when friends sign up and use the platform. Suited to creators with an audience.',
      '無限レイヤーで自由に配置でき、更新も速い AI キャンバス。招待した友人が登録して使うと紹介報酬が得られます。集客経路のある方におすすめです。',
      '레이어를 무제한으로 배치할 수 있고 업데이트가 빠른 AI 캔버스입니다. 초대한 친구가 가입하고 사용하면 추천 수익이 생겨 홍보 채널이 있는 분에게 적합합니다.',
      'Холст с ИИ, неограниченными слоями, свободной компоновкой и частыми обновлениями. Вы получаете вознаграждение, когда друзья регистрируются и используют сервис. Подойдёт авторам с аудиторией.'
    ],
    'K3 模型（截至26年8月国内最强）· 邀你助力，双方100%拿权益，抢1年会员': ['K3 model (top in China as of August 2026) · Both sides get benefits for participating, with a chance at a one-year membership','K3 モデル（2026 年 8 月時点で中国最強）・協力で双方に特典、1 年会員のチャンス','K3 모델(2026년 8월 기준 중국 최강) · 참여 시 양쪽 모두 혜택, 1년 멤버십 기회','K3 (лидер в Китае на август 2026 г.) · Бонусы обеим сторонам за участие и шанс на годовую подписку'],
    '语音 · 视频 · 音色克隆 · 多模态理解 · 9折订阅优惠': ['Speech · Video · Voice cloning · Multimodal understanding · 10% off subscriptions','音声・動画・声の複製・マルチモーダル理解・定期購入 10% オフ','음성 · 영상 · 음성 복제 · 멀티모달 이해 · 구독 10% 할인','Речь · Видео · Клонирование голоса · Мультимодальный анализ · Скидка 10% на подписку'],
    'GLM 系列模型 · AI 编程助手 · 专属链接最高7折': ['GLM models · AI coding assistant · Up to 30% off via the special link','GLM モデル・AI 開発支援・専用リンクで最大 30% オフ','GLM 모델 · AI 코딩 도우미 · 전용 링크 최대 30% 할인','Модели GLM · ИИ-помощник для кода · По специальной ссылке скидка до 30%'],
    'AI 编程工作台 · GLM-5.3-Flash 夜间免费额度 · 绑定邀请码后完成三步新手任务': ['AI coding workspace · Free nighttime GLM-5.3-Flash quota · Enter an invite code, then complete three onboarding steps','AI 開発環境・GLM-5.3-Flash 夜間無料枠・招待コード登録後に初回タスクを 3 ステップで完了','AI 코딩 작업 환경 · GLM-5.3-Flash 야간 무료 한도 · 초대 코드 등록 후 입문 과제 3단계 완료','ИИ-среда разработки · Бесплатный ночной лимит GLM-5.3-Flash · Привяжите код приглашения и пройдите три вводных шага'],
    '免费额度可用 Seedance 2.5 + Seedream 5.5 生成视频和图片 · 邀请豆包电脑版新用户下载并登录，双方各得 1000 额度 · 每天签到再领 200 积分': ['Free credits for video and images with Seedance 2.5 and Seedream 5.5. Invite a new Doubao desktop user to download and sign in for 1000 credits each. Daily check-in adds 200 points.','無料枠で Seedance 2.5 と Seedream 5.5 の動画・画像生成が可能。招待した豆包 PC 版の新規利用者がダウンロードしてログインすると双方に 1000 枠。毎日チェックインでさらに 200 ポイント。','Seedance 2.5와 Seedream 5.5로 영상과 이미지 생성에 무료 크레딧 사용 가능. 초대한 Doubao PC 신규 사용자가 다운로드 후 로그인하면 양쪽에 각 1000크레딧. 매일 출석 시 200포인트 추가.','Бесплатный лимит на видео и изображения в Seedance 2.5 и Seedream 5.5. За приглашение нового пользователя Doubao для ПК после загрузки и входа оба получают по 1000 кредитов. Ежедневная отметка даёт ещё 200 баллов.'],
    '轻量 GPU 算力 · 老用户补填邀请码补赠 4000 脑力值': ['Lightweight GPU compute · Existing users can add an invite code for 4000 extra points','軽量 GPU・既存ユーザーも招待コードの追加で 4000 ポイント','경량 GPU · 기존 사용자도 초대 코드 추가 등록 시 4000포인트','Облачные GPU · Действующим пользователям ещё 4000 баллов за добавление кода приглашения'],
    'AI 音乐生成 · 语音克隆 · TTS · 每月送 10000 积分，限时免费！': ['AI music · Voice cloning · TTS · 10000 points per month, free for a limited time','AI 音楽生成・音声クローン・TTS・月 10000 ポイント、期間限定無料','AI 음악 생성 · 음성 복제 · TTS · 월 10000포인트 한시 무료','Музыка с ИИ · Клонирование голоса · TTS · 10000 баллов в месяц, бесплатно на ограниченный срок'],
    '顶级 AI 音乐生成工具 · 专属链接解锁 25 首免费创作': ['Leading AI music generator · Special link for 25 free tracks','高性能 AI 音楽生成・専用リンクで 25 曲無料','고급 AI 음악 생성 도구 · 전용 링크로 25곡 무료 제작','Генератор музыки с ИИ · По специальной ссылке 25 бесплатных треков'],
    'ChatGPT · Midjourney · Claude 等 AI 会员镜像购买，官方通道偏贵，此渠道 95 折': ['ChatGPT, Midjourney, Claude and other subscriptions via mirrors · 5% off compared with official pricing','ChatGPT・Midjourney・Claude などのミラー経由の会員購入・公式より 5% オフ','ChatGPT, Midjourney, Claude 등 미러 구독 · 공식가 대비 5% 할인','Подписки ChatGPT, Midjourney и Claude через зеркала · Скидка 5% к официальной цене'],
    '送300点': ['300 bonus points','300 ポイント付与','300포인트 지급','300 баллов'],
    '1000积分': ['1000 points','1000 ポイント','1000포인트','1000 баллов'],
    '送16元': ['¥16 bonus','16 元付与','16위안 지급','Бонус ¥16'],
    '双方权益': ['Perks for both','双方に特典','양쪽 혜택','Бонусы обоим'],
    '9折': ['10% off','10% オフ','10% 할인','Скидка 10%'],
    '1000万tokens': ['10M tokens','1000 万トークン','1000만 토큰','10 млн токенов'],
    '最高7折': ['Up to 30% off','最大 30% オフ','최대 30% 할인','Скидка до 30%'],
    '注册即享额度': ['Sign-up credit','登録特典枠','가입 크레딧','Лимит за регистрацию'],
    '1 亿 tokens': ['100M tokens','1 億トークン','1억 토큰','100 млн токенов'],
    '双方各得1000额度': ['1000 credits each','双方に 1000 枠','각 1000크레딧','По 1000 кредитов'],
    '送10元': ['¥10 bonus','10 元付与','10위안 지급','Бонус ¥10'],
    '送7元': ['¥7 bonus','7 元付与','7위안 지급','Бонус ¥7'],
    '5000脑力值': ['5000 points','5000 ポイント','5000포인트','5000 баллов'],
    '25首免费': ['25 free songs','25 曲無料','25곡 무료','25 треков бесплатно'],
    '95折': ['5% off','5% オフ','5% 할인','Скидка 5%']
  };

  // Capture only literal, untranslated text in these widgets. No article, video
  // or bulletin titles, promotional codes, prices from other records or links.
  const regions = '#donateModal, .hero-card, .featured-card, .list-card, #promotions';
  for (const area of document.querySelectorAll(regions)) {
    const walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      if (text.parentElement.closest('a,button:not(.modal-close),[translate=no],.notranslate,[data-i18n],#ark-agent-plan')) continue;
      const raw = text.data;
      const key = raw.trim().replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u,'');
      if (!Object.hasOwn(terms, key)) continue;
      renderers.push(() => { text.data = raw.replace(key, select(terms[key], key)); });
    }
  }

  function attr(element, name, zh, alternatives) {
    if (element) renderers.push(() => element.setAttribute(name, select(alternatives, zh)));
  }
  attr(document.querySelector('#donateModal .modal-qr img'), 'alt', '微信收款码', terms['微信收款码']);
  const dialog = document.querySelector('#donateModal');
  if (dialog) {
    dialog.setAttribute('role', 'dialog');
    attr(dialog, 'aria-label', '请作者喝杯咖啡', terms['请作者喝杯咖啡']);
  }
  for (const el of document.querySelectorAll('.res-code')) {
    const match = el.textContent.match(/^提取码(\s+\S+)$/);
    if (match && !el.childElementCount) renderers.push(() => {
      el.textContent = select(['Access code','取得コード','접근 코드','Код доступа'], '提取码') + match[1];
    });
  }
  const search = document.querySelector('#briefSearchInput');
  attr(search, 'aria-label', '搜索旧版信息简报', ['Search the bulletin archive','旧ニュースレターを検索','이전 소식지 검색','Поиск в архиве бюллетеней']);
  const clear = document.querySelector('#briefSearchClear');
  if (clear) renderers.push(() => clear.setAttribute('aria-label', clear.title));
  document.querySelector('#briefSearchMeta')?.setAttribute('aria-live', 'polite');


  // Reuse the translated category links rendered by the shared shell.
  if (typeof VIDEO_CATS !== 'undefined' && document.querySelector('#videoList')) {
    const rows = Array.from(document.querySelectorAll('#videoList .v-name'));
    for (const el of document.querySelectorAll('#latestList a.latest-row[target=_blank] .latest-desc')) {
      const index = VIDEO_CATS.findIndex(c => el.textContent === '视频 · ' + c.name);
      if (!rows[index]) continue;
      renderers.push(() => {
        el.textContent = select(['Video','動画','영상','Видео'],'视频') + ' · ' + rows[index].textContent;
      });
    }
  }
  const videoGrid = document.querySelector('.video-item')?.closest('main');
  if (videoGrid) {
    const namePlayer = el => {
      const title = el.closest('.video-item')?.querySelector('h3')?.textContent;
      if (!title) return;
      const embedded = el.tagName === 'IFRAME';
      const action = embedded
        ? select(['Video player','動画プレーヤー','영상 플레이어','Видеоплеер'], '视频播放器')
        : select(['Play','再生','재생','Смотреть'], '播放');
      el.setAttribute(embedded ? 'title' : 'aria-label', action + ' · ' + title);
    };
    for (const cover of videoGrid.querySelectorAll('.video-facade')) {
      cover.tabIndex = 0;
      cover.setAttribute('role','button');
      cover.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        const parent = cover.parentElement;
        cover.click();
        parent.querySelector('iframe')?.focus();
      });
    }
    renderers.push(() => videoGrid.querySelectorAll('.video-facade,.video-item iframe').forEach(namePlayer));
    new MutationObserver(records => {
      for (const record of records) for (const el of record.addedNodes) {
        if (el.nodeName === 'IFRAME') namePlayer(el);
      }
    }).observe(videoGrid, {childList: true, subtree: true});
  }
  const render = () => renderers.forEach(update => update());
  render();
  new MutationObserver(render).observe(root, {attributes: true, attributeFilter: ['lang']});
})();
