/* 站点增量条目：与版本化主数据分离，避免修改 data/docs.v*.js。 */
/* 新条目使用真实主题分类；通过校验后再合并到下一版 docs.v*.js。 */
const SITE_DOC_ADDITIONS = [
  {
    t: "再拍一张：一场姐弟对话，可灵 4.5 / HappyWan / Seedance 2.6 真人情绪短片三模型实测",
    file: "articles/one-more-shot.html",
    cat: "ai-video",
    date: "2026-12-22",
    d: "30 秒姐弟对话情绪短片同题实测：五次试拍完整提示词（可复制）与原声成片、三模型同秒截帧对照、双卡/三图/双人首帧输入差异、实扣积分与 0.078 元/秒会员折算，含 RunningHub 与贞贞 API 邀请链接及披露"
  },
  {
    t: "《再拍一张》真人情绪短片三模型实测：可灵 4.5 Preview / HappyWan / Seedance 2.6 同题五次试拍",
    file: "zaipai/",
    cat: "ai-video",
    date: "2026-12-22",
    d: "一场姐弟对话、一句“特别像妈”的停顿，三款 AI 视频模型同题实测：5 条带原声成片视频、36 张同秒截图、完整可复制的提示词、实扣费用复盘（含 RunningHub 大师版 C 约 0.078 元/秒折算与贞贞 API 试片价），附三条邀请链接与披露"
  },
  {
    t: "Midjourney 选版与提示词教程：五版选型、天宫巨鸟同题对比与官方案例",
    file: "articles/midjourney-tutorial.html",
    cat: "ai-image",
    date: "2026-12-21",
    d: "V7 / V8.1 / V8.2 / V9 / Niji 8 五版选型对照与功能速查矩阵；同一段提示词的天宫巨鸟 GPT 2.6 vs Midjourney(RHTV) 局部放大对比；官方参考图、编辑案例图例与来源；正文可搜索、提示词可复制、附完整资料下载",
    t_en: "Midjourney Guide: Choosing a Model (V7 / V8.1 / V8.2 / V9 / Niji 8) and Writing Prompts",
    d_en: "Five-model comparison with a feature matrix; the same giant-bird prompt rendered by GPT 2.6 vs Midjourney (RHTV) with zoomed crops; official reference and editing examples with sources; searchable text, copyable prompts, and a full notes download"
  },
  {
    t: "H3 Character Swap Relay V2 节点图解：7 组节点看懂人物替换工作流",
    file: "articles/h3-character-swap-guide.html",
    cat: "ai-video",
    date: "2026-12-20",
    d: "ComfyUI 工作流 H3 Character Swap Relay V2 的 7 组节点图解：用户输入、模型与 LoRA、SAM 人物遮罩、窗口规划、条件与编辑、采样与解码、拼接输出，逐节点说明作用并附 8 张界面截图"
  },
  {
    t: "PrefixStream：给 MiniMax H3 接长视频的 ComfyUI 插件，组合 Latent 连续解码 + 故事板树",
    file: "articles/prefixstream-h3-long-video.html",
    cat: "ai-video",
    date: "2026-12-18",
    d: "383 Star MIT 的 H3 长视频插件 v2.3.1：原生遮罩 Latent 接力（5/22/39 帧重叠）+ 组合 Latent 单次连续解码 + 2D 故事板树（切镜/分叉/双端重生成）；附安装命令、6 节点、61.1 秒实测与 18 段提示词"
  },
  {
    t: "narrator-ai-cli-skill：一句话让 Agent 做完整条电影解说，但它不是免费工具",
    file: "articles/narrator-ai-cli-skill-guide.html",
    cat: "ai-video",
    date: "2026-12-18",
    d: "3.5k Star 的 Agent Skill：装进 Claude Code / Cursor 后一句话做完电影解说全流程。核对后纠三处：需向厂商申请 API Key、按积分计费；90+ 是解说风格模板，视觉模板 13 个另收 30 积分/分钟；93 部与约 100 部口径不一"
  },
  {
    t: "Motion Prompt：264 个带动态演示的 AI 运镜与动效名字库（开源 MIT）",
    file: "articles/motion-prompt-guide.html",
    cat: "ai-video",
    date: "2026-12-18",
    d: "11 个包 264 个镜头/动效/网页/画风/图表术语，每个名字配动态演示、中文含义和向 AI 提问的示例句；可装成 Skill 接进 Claude Code / Codex，附原帖三处数字纠错"
  },
  {
    t: "可灵打斗 Skill 领取：用 Astra 6.3 指挥可灵 4.5 拍武侠片",
    file: "articles/kling-fight-skill.html",
    cat: "ai-video",
    date: "2026-12-18",
    d: "本期视频《用 Astra 6.3 指挥可灵 4.5 拍武侠片，有多爽？》+ 可灵 4.5 实战 X 长文整理 + Skill 夸克网盘领取（加群 GaryAigo 备注平台）"
  },
  {
    t: "可灵 4.5 Preview 实战：单首帧拼图实现多参、2D 打戏与二创角色处理",
    file: "articles/kling-4-5-preview-guide.html",
    cat: "ai-video",
    date: "2026-12-17",
    d: "整理自 Diko：七格素材拼图替代全能参考、连续交锋与打击感分镜设计、角色外形描述法，附 5 秒试拍版与 45 秒 18 镜完整提示词及开源导演 Skill"
  },
  {
    t: "五个开源 TTS 实测：方言、外语、数字读法该用哪个",
    file: "articles/tts-voice-selection.html",
    cat: "briefing",
    date: "2026-11-26",
    d: "CPM2 / FireRed / IndexTTS 2.5 / Qwen3 同批文案实听 280 条：上海话、粤语、川鲁豫方言，日葡韩俄法外语，英语数字三种解法，附可照抄参数与耗时显存"
  },
  {
    t: "五个开源 TTS 实测：方言、外语、数字读法该用哪个",
    file: "articles/tts-voice-selection.html",
    cat: "ai-video",
    date: "2026-11-26",
    d: "配音选型速查：哪种话交给哪个模型、哪些配置会让方言或音色翻车，含 5 组可照抄参数与本地资源占用表"
  },  {
    t: "RunningHub 改版，对你有什么影响？（2026-11 口径）",
    file: "articles/runninghub-membership-2026.html",
    cat: "runninghub",
    date: "2026-11-13",
    d: "按使用场景看改版影响：闭源报价、共享算力涨价、余额迁移、新旧会员套餐与邀请签到权益，附核对截图"
  },
{ t:"硅基流动模型比价与场景选择", file:"articles/siliconflow-pricing.html", cat:"ai-coding", date:"2026-11-09", d:"GLM-5.3-Flash vs DeepSeek-V4.1-Flash 等四款模型价格、缓存价与场景选型" },
  {
    t: "国家超算互联网 11.11 薅羊毛攻略：0.1 元 5000 万 Tokens（2026-11-06 口径）",
    file: "articles/scnet-1111.html",
    cat: "briefing",
    date: "2026-11-06",
    d: "新用户 0.1 元秒杀 5000 万 Tokens 量包（GLM-5.3-Flash / DeepSeek-V4.1-Flash-1017，1024K），另有 1 亿 Tokens 额度、MaaS 专场价目、Token Plan 折扣与领券/续费红线"
  },
  {
    t: "国家超算互联网 11.11 薅羊毛攻略：0.1 元 5000 万 Tokens（2026-11-06 口径）",
    file: "articles/scnet-1111.html",
    cat: "ai-coding",
    date: "2026-11-06",
    d: "新用户 0.1 元秒杀 5000 万 Tokens 量包（GLM-5.3-Flash / DeepSeek-V4.1-Flash-1017，1024K），另有 1 亿 Tokens 额度、MaaS 专场价目、Token Plan 折扣与领券/续费红线"
  },
  {
    t: "MiniMax H3 字幕问题实测：伪字幕与烧录字幕",
    file: "articles/h3-subtitle.html",
    cat: "ai-video",
    date: "2026-11-06",
    d: "H3 生成画面里冒字幕怎么处理：实测证明时间码/帧数/长否定清单是高风险结构、简洁自然语言句可消伪字、Character Swap 不是通用去字幕器，含 10 段对照小样"
  },
  {
    t: "火山方舟 API 价格速查：文本、生图、生视频（2026-11 口径）",
    file: "articles/volcengine-ark-pricing.html",
    cat: "briefing",
    date: "2026-11-06",
    d: "火山方舟 2026-11 官方价目整理：文本十二档、Seedream 生图、Seedance 2.5 与 2.0 视频价，含本机实测成本、包月折算与选型建议"
  },
  {
    t: "火山方舟 API 价格速查：文本、生图、生视频（2026-11 口径）",
    file: "articles/volcengine-ark-pricing.html",
    cat: "ai-video",
    date: "2026-11-06",
    d: "火山方舟 2026-11 官方价目整理：文本十二档、Seedream 生图、Seedance 2.5 与 2.0 视频价，含本机实测成本、包月折算与选型建议"
  },
  {
    t: "AI 订阅怎么花钱才不亏：平台政策与多执行器工作链",
    file: "articles/ai-subscription-workchain.html",
    cat: "briefing",
    date: "2026-11-06",
    d: "四家平台套餐对比、免费额度的真实口径、五条封号红线与本机多执行器工作链，附实测证据与待办清单"
  },
  {
    t: "AI 订阅怎么花钱才不亏：平台政策与多执行器工作链",
    file: "articles/ai-subscription-workchain.html",
    cat: "ai-coding",
    date: "2026-11-06",
    d: "四家平台套餐对比、免费额度的真实口径、五条封号红线与本机多执行器工作链，附实测证据与待办清单"
  },
  {
    t: "Hermes 配置优先级：先配什么，后配什么？",
    file: "articles/hermes-configuration-priorities.html",
    cat: "briefing",
    date: "2026-11-03",
    d: "从模型、安全和记忆到备份与扩展，梳理 Hermes 的配置顺序与三个常见风险"
  },
  {
    t: "Hermes 配置优先级：先配什么，后配什么？",
    file: "articles/hermes-configuration-priorities.html",
    cat: "ai-coding",
    date: "2026-11-03",
    d: "从模型、安全和记忆到备份与扩展，梳理 Hermes 的配置顺序与三个常见风险"
  },
  {
    t: "Hermes 自动巡航指南：10 个无人值守配置（已逐条核对）",
    file: "articles/hermes-autopilot.html",
    cat: "briefing",
    date: "2026-11-02",
    d: "把 Hermes 从聊天软件变成自动员工：网页监控、零模型费健康检查、降级链、多 Key 池、批量审批放行，全部命令在 v0.22.5 实测"
  },
  {
    t: "Hermes 自动巡航指南：10 个无人值守配置（已逐条核对）",
    file: "articles/hermes-autopilot.html",
    cat: "ai-coding",
    date: "2026-11-02",
    d: "把 Hermes 从聊天软件变成自动员工：网页监控、零模型费健康检查、降级链、多 Key 池、批量审批放行，全部命令在 v0.22.5 实测"
  },
  {
    t: "Grok Bot 产品与工程分析：能力、边界、价格与试用建议",
    file: "articles/grok-bot-analysis.html",
    cat: "briefing",
    date: "2026-11-02",
    d: "18 个来源拆解 Grok Bot：8 类能力、9 项局限与解法、订阅价格、资产导出边界与国内用户注意事项"
  },
  {
    t: "Grok Bot 产品与工程分析：能力、边界、价格与试用建议",
    file: "articles/grok-bot-analysis.html",
    cat: "ai-coding",
    date: "2026-11-02",
    d: "18 个来源拆解 Grok Bot：8 类能力、9 项局限与解法、订阅价格、资产导出边界与国内用户注意事项"
  },
  {
    t: "读懂 DeepSeek Superagent：工作原理、授权与真实边界",
    file: "articles/deepseek-superagent.html",
    cat: "briefing",
    date: "2026-11-01",
    d: "从官方文档与源码拆解 dsh-superagent：任务分工、授权机制、真实边界与小白使用门槛"
  },
  {
    t: "读懂 DeepSeek Superagent：工作原理、授权与真实边界",
    file: "articles/deepseek-superagent.html",
    cat: "ai-coding",
    date: "2026-11-01",
    d: "从官方文档与源码拆解 dsh-superagent：任务分工、授权机制、真实边界与小白使用门槛"
  },
  {
    t: "LTX-2.5 LoRA 生态指南：官方 14 项、社区 21 项与测试路线",
    file: "articles/ltx25-lora-ecosystem.html",
    cat: "ai-video",
    date: "2026-10-16",
    d: "一页看懂 LTX-2.5 22B 的修复、VFX、控制与音频 LoRA，含 SepGen 区别和四项优先测试方案"
  }
];
