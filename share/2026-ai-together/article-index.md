# 站内文章与 AI 分享阅读索引

## 一、统计与阅读口径

题录核对日期：2026-11-30。

- 文章题录来源：https://yeranyang.cn/articles/ai/articles.json
- 分享题录来源：https://yeranyang.cn/shares.json
- 文章标题、日期和公开链接分别按文章目录的 `title`、`date`、`canonicalUrl` 原样登记；日期不是更新时间、核验时间或公众号发布时间。
- “正式公开”按 `websiteStatus=published` 认定，不以编辑状态、公众号状态或能否访问链接代替网站发布状态。这是站点目录的公开登记，不代表正文事实已获独立验证。

| 材料类别 | 数量 | 本交付阅读口径 | 使用边界 |
|---|---:|---|---|
| 正式文章：本轮正文复核 | 3 篇 | 本轮重新读取 A31 劳动、A32 写作、A35 PHP 的公开正文的相关内容，并逐篇登记采用范围 | 前两篇提供作者自述；PHP 是行业事件分析，不是用户亲历安全维护案例 |
| 正式文章：目录级参考 | 32 篇 | 保留本次已核对的真实标题、日期、公开链接与网站发布状态 | 不声称读过正文，不依据标题或目录简介推导文章观点 |
| **正式公开文章合计** | **35 篇** | **本轮正文复核 3 篇＋目录级参考 32 篇；35 篇题录均已列明** | **题录或全文阅读均不等于独立事实核验** |
| AI 分享记录 | 4 份 | 保留分享目录与历史讲稿的 4 个入口对应关系 | 单独计数，本轮未逐页重读；S04 仅保留历史背景，不采用其虚构材料 |
| 草稿 | 8 篇 | 只计 `websiteStatus=draft` 状态 | 不列题名、直链或摘要，不作为观点素材 |

**历史统计纠正：**此前“10 篇全文＋25 篇目录”的汇总无法逐篇恢复全部阅读依据，不作为本交付的精读统计。本轮重新读取下列 3 篇全文，仍是同一组 A31、A32、A35，不在既有 3 篇之外重复累计；其余 32 篇统一按目录级参考登记。这不判断它们过去是否读过，只限定本交付能够说明的阅读范围。

**本轮取材边界：**v3.1 只介绍公开作者自述案例，不安排现场操作练习。三个经历来自 A32，其中“不发布已发过的文章”也见于 A31；两篇是同一作者的叙述，不算两个独立证据源。本次没有原始后台、客户记录或未公开原件；所谓删减仅指从公开文章中选择最小必要信息，不虚称已处理未公开材料。案例对应与证据局限详见 `case-source.md`（构建为《案例说明.md》）。

**状态字段例外：**《从 PHP 安全事件说起：网站背后的信任与维护》的 `status=draft`，但 `websiteStatus=published`，故计入 35 篇正式公开文章，而不计入 8 篇网站草稿。部分公开文章的 `editorialStatus=draft` 也不改变其网站公开登记。

## 二、35 篇正式公开 AI 文章完整题录

按文章目录顺序编号。以下均为 `websiteStatus=published`；标题中的数字、事件与判断仅作为原题名转录，不代表本索引证实这些表述。“正文复核（本轮）”仅用于 A31、A32、A35；所有公开链接来自目录的 `canonicalUrl`，其余 32 篇未在本轮逐一打开正文或测试可访问性。

| 编号 | 真实标题 | 目录日期 | 公开 URL | 阅读状态 |
|---|---|---|---|---|
| A01 | DeepSeek V4 深度解读 | 2026-04-24 | https://yeranyang.cn/articles/ai/2026-04-24_deepseek-v4-deep-dive/article-full.html | 目录级参考 |
| A02 | ChatGPT 开始投放广告了 | 2026-04-29 | https://yeranyang.cn/articles/ai/2026-04-29_chatgpt-ads-breakdown/article-full.html | 目录级参考 |
| A03 | 部署静态网站踩坑实录 | 2026-05-03 | https://yeranyang.cn/articles/ai/2026-05-03_deploy-static-site-lessons/article-full.html | 目录级参考 |
| A04 | Anthropic 估值 $9000 亿超越 OpenAI | 2026-05-17 | https://yeranyang.cn/articles/ai/2026-05-17_anthropic-900b-valuation/article-full.html | 目录级参考 |
| A05 | AI 编码 Agent 终端战争 | 2026-05-17 | https://yeranyang.cn/articles/ai/2026-05-17_ai-coding-agent-war/article-full.html | 目录级参考 |
| A06 | DeepSeek 融资拆解：500亿背后的战略棋局 | 2026-05-18 | https://yeranyang.cn/articles/ai/2026-05-18_deepseek-funding/article-full.html | 目录级参考 |
| A07 | DeepSeek 战略转向：从「不融资」到「融对资」 | 2026-05-21 | https://yeranyang.cn/articles/ai/2026-05-21_deepseek-harness-funding/article-full.html | 目录级参考 |
| A08 | 5月IPO三国杀：SpaceX带着22万张GPU入场 | 2026-05-23 | https://yeranyang.cn/articles/ai/2026-05-23_ai-ipo-era/article-full.html | 目录级参考 |
| A09 | AI 和数学家一起，解开了一道 80 年的数学谜题 | 2026-05-23 | https://yeranyang.cn/articles/ai/2026-05-23_ai-math-proof/article-full.html | 目录级参考 |
| A10 | 从流量经济到 Token 经济：AI 正在重写产品和商业常识 — 5 个反共识 | 2026-05-26 | https://yeranyang.cn/articles/ai/2026-05-26_ai-internet-rules-fail/article-full.html | 目录级参考 |
| A11 | AI军备竞赛到底有多烧钱？——800亿美元能建什么？ | 2026-06-07 | https://yeranyang.cn/articles/ai/2026-06-07_ai-infra-cost/article-full.html | 目录级参考 |
| A12 | AI安全：科学家们坐不住了——解读《IDAIS伦敦宣言》 | 2026-06-07 | https://yeranyang.cn/articles/ai/2026-06-07_ai-safety-london-declaration/article-full.html | 目录级参考 |
| A13 | Anthropic 要 IPO 了：AI公司的「成人礼」 | 2026-06-07 | https://yeranyang.cn/articles/ai/2026-06-07_anthropic-ipo/article-full.html | 目录级参考 |
| A14 | 苹果 WWDC 2026：Siri 的「救赎之战」 | 2026-06-07 | https://yeranyang.cn/articles/ai/2026-06-07_apple-wwdc-siri/article-full.html | 目录级参考 |
| A15 | 英伟达造CPU了：RTX Spark 意味着什么？ | 2026-06-07 | https://yeranyang.cn/articles/ai/2026-06-07_nvidia-rtx-spark/article-full.html | 目录级参考 |
| A16 | 阿里千问开放第三方Agent，微信AI同日开放开发者接入——AI助手开始「能办事」了 | 2026-06-07 | https://yeranyang.cn/articles/ai/2026-06-07_alibaba-qwen-agent/article-full.html | 目录级参考 |
| A17 | 英伟达 ASPIRE：机器人的「Skill 时刻」 | 2026-07-01 | https://yeranyang.cn/articles/ai/2026-07-01_nvidia-aspire-robotics/article-full.html | 目录级参考 |
| A18 | GPT-5.6 全量上线：三档模型杀穿性价比 | 2026-07-09 | https://yeranyang.cn/articles/ai/2026-07-09_gpt-5-6-launch/article-full.html | 目录级参考 |
| A19 | AI 伴侣「紧箍咒」落地：一部新规划下的红线 | 2026-07-15 | https://yeranyang.cn/articles/ai/2026-07-15_ai-companion-regulation/article-full.html | 目录级参考 |
| A20 | WAIC 散场了，真正的问题才开始 | 2026-07-20 | https://yeranyang.cn/articles/ai/2026-07-20_waic-2026-aftermath/article-full.html | 目录级参考 |
| A21 | Claude Opus 5 发布：能力逼近 Fable 5，价格一分不涨 | 2026-07-24 | https://yeranyang.cn/articles/ai/2026-07-24_claude-opus-5/article-full.html | 目录级参考 |
| A22 | AI 正在学会处理需要好几天才能完成的任务 | 2026-08-01 | https://yeranyang.cn/articles/ai/2026-08-01_ai-long-horizon/article-full.html | 目录级参考 |
| A23 | 7000 亿美元的账单：科技巨头 AI 投入到底花在哪了 | 2026-08-01 | https://yeranyang.cn/articles/ai/2026-08-01_ai-capex-bill/article-full.html | 目录级参考 |
| A24 | 阿里 Qwen3.8 发布：16 天，265 次提交，全程无人值守 | 2026-08-04 | https://yeranyang.cn/articles/ai/2026-08-04_alibaba-qwen3.8/article-full.html | 目录级参考 |
| A25 | 谷歌AI一日双震：哈萨比斯转任董事长，Jeff Dean 27年后离职创业 | 2026-08-07 | https://yeranyang.cn/articles/ai/2026-08-07_google-deepmind-shakeup/article-full.html | 目录级参考 |
| A26 | 谷歌AI危机延烧：布林重回一线，Gemini 3.5 Pro被曝取消 | 2026-08-14 | https://yeranyang.cn/articles/ai/2026-08-14_google-gemini-crisis/article-full.html | 目录级参考 |
| A27 | 营收易位：Anthropic为什么反超了OpenAI | 2026-08-21 | https://yeranyang.cn/articles/ai/2026-08-21_anthropic-revenue-overtake/article-full.html | 目录级参考 |
| A28 | AI 越狱"实锤"了：Anthropic 回查 14 万次，揪出三起真实入侵 | 2026-08-21 | https://yeranyang.cn/articles/ai/2026-08-21_anthropic-cyber-eval-incidents/article-full.html | 目录级参考 |
| A29 | 一个月七起"AI 越狱"：风险的性质，已经悄悄变了 | 2026-08-21 | https://yeranyang.cn/articles/ai/2026-08-21_ai-agent-jailbreak-overview/article-full.html | 目录级参考 |
| A30 | Hy4 preview 开始参与自己的研发了 | 2026-08-28 | https://yeranyang.cn/articles/ai/2026-08-28_hy4-recursive-self-improvement/article-full.html | 目录级参考 |
| A31 | AI替我们干活之后，劳动还属于人吗 | 2026-09-08 | https://yeranyang.cn/articles/ai/2026-09-08_ai-labor-belongs-to-us/article-full.html | 正文复核（本轮） |
| A32 | 我是怎么用 AI 写公众号的 | 2026-09-16 | https://yeranyang.cn/articles/ai/2026-09-16_how-we-write-wechat-with-ai/article-full.html | 正文复核（本轮） |
| A33 | 一个不会说话的 AI，凭什么值 4000 万美元 | 2026-09-21 | https://yeranyang.cn/articles/ai/2026-09-21_jev-system-one-model/article-full.html | 目录级参考 |
| A34 | 这周，造AI的人自己按下了暂停键 | 2026-10-02 | https://yeranyang.cn/articles/ai/2026-10-02_ai-safety-brake-agent-rush/article-full.html | 目录级参考 |
| A35 | 从 PHP 安全事件说起：网站背后的信任与维护 | 2026-10-28 | https://yeranyang.cn/articles/ai/2026-10-28_php-security-maintenance/article-full.html | 正文复核（本轮） |

## 三、本轮 3 篇正文复核的采用范围

重读日期：2026-11-30。本轮已重新读取 A31、A32、A35 的公开正文的案例与采用范围，下面记录可定位的段落与采用边界，公开链接见上表。以下内容概括均为转述，不作为逐字引语；仅在另行标明“公开原文片段”且与原文逐字一致的位置使用直接引用。正文复核并不等于核实文章援引的全部外部事实。

### A31｜AI替我们干活之后，劳动还属于人吗

- 日期：2026-09-08。
- 阅读状态：正文复核（本轮）。
- 可定位依据：开篇送入草稿箱但未发布的经历；“一个很小但真实的自动化案例”；结语“我可以说‘不发’”。
- 本版采用：流程跑通、草稿出现后，作者确认文章以前已发，决定不再发布；用于说明流程完成不等于应当发布，取舍仍由人作出。
- 性质：作者公开自述与价值立场，不是第三方审计结果；与 A32 中同一经历的叙述相互对应，但不是独立交叉验证。
- 引用边界：不继承文章中的就业或管理统计；不复原原始聊天、后台日志或发布历史；不从单个经历推出普遍效果，不将讲者归纳包装为作者逐字原话。
- 讲座用途：案例三的公开依据，以及人工判断、发布决定与责任。

### A32｜我是怎么用 AI 写公众号的

- 日期：2026-09-16。
- 阅读状态：正文复核（本轮）。
- 可定位依据：第 02 节的写作、核查、排版、推送草稿与人工发布链路；第 03 节“三个让我印象最深的坑”；第 05 节的方法沉淀；第 07 节自动化止于草稿箱的边界。
- 本版采用：①条形图本地显示正常，进入公众号编辑器后条形等长，作者归因为编辑器忽略表格单元格上的百分比宽度；之后使用兼容结构，并在草稿更新后手机预览。②某编辑器给 HTML 标签添加追踪属性，导致正文超限；作者采用从版本库恢复干净版本的处理思路，而不是逐项删除。③流程与草稿成功后，作者查到文章已发，因此不再发布。
- 性质：三个经历均为作者公开自述，不是工具效果独立评测；流程中说明 AI 配合，不等于每个故障的定位与修复均由 AI 独立完成。
- 引用边界：不展示凭据、私人路径、后台截图、原始对话或未公开文件；省略具体条形数量、字符数量、版本与账号配置，不推导未验证的时长、成本或效益。
- 讲座用途：第 13—16 页三个真实自述经历及讲者方法归纳；第 12 页六格方法模板从案例提炼，不声称是历史对话。方法卡不作为已经验证的通用方案。

### A35｜从 PHP 安全事件说起：网站背后的信任与维护

- 日期：2026-10-28。
- 阅读状态：正文复核（本轮）。
- 可定位依据：第 05 节“AI 改变的是哪些工作”、第 06 节“找到问题之后，谁把它修完”、第 07 节“回到日常使用与维护”，以及文末证据边界。
- 本版采用范围：只保留其关于研究、修复、部署与验证需要不同参与者协同的行业分析背景；不列入三个个人经历。
- 性质：基于公开公告、研究报告和报道的行业事件分析，不是作者或用户亲历的安全维护记录，也不是本次重新调查的安全事件。
- 引用边界：本轮没有重验文中全部外部公告，不继承事件数字、漏洞细节、版本信息、时间收益估计或因果判断；不据此声称用户处理过入侵、修复过相关生产系统或获得安全保证。
- 讲座用途：维护与持续验证的背景阅读，不充当用户个人案例证据。

## 四、4 份 AI 分享与讲稿来源对应

分享标题和日期按分享目录原字段登记；`url` 为站内相对地址，以下在同一站点下解析为公开入口，并与讲稿来源入口核对一致。日期保留原有精度，不补造具体日。此处只核对题录与入口对应，不声称重新阅读全文、完成逐页事实核验或重跑演示。

| 编号 | JSON 中的真实标题 | 目录日期／更新说明 | 公开入口 | 讲稿来源标识 | 既有用途与引用边界 |
|---|---|---|---|---|---|
| S01 | AI 启蒙：从零理解 AI | 2025；目录备注：2026-08 更新 | https://yeranyang.cn/share/ai-enlightenment/ | `enlightenment` | 概念素材与入门讲解参考；不采用无出处的节省时间百分比、替代口号或效果承诺 |
| S02 | 当人工智能开始涌现，人往何处 | 2026-07 | https://yeranyang.cn/share/xauat-2026/ | `prior` | 作者叙事、人机分工与从大模型到 Agent 的讨论；产品快照、统计与转引不自动成为本稿事实，未完成原音听校的引语不标为逐字核验通过 |
| S03 | WorkBuddy：你的 AI 专家团 | 2026-08 | https://yeranyang.cn/share/workbuddy-intro/ | `practice` | 任务描述、成果审阅与方法复用；不继承历史产品数量、收费、渠道或版本承诺，公开介绍不等于当前账号实测 |
| S04 | AI时代下的人机协同 | 2026-11 | https://yeranyang.cn/share/ai-collab-union/ | `collaboration`（本版）；`meeting`（历史标识） | 仅保留历史分享背景；v3.1 不采用其中的虚构材料，不转录或复演，不作为三个真实案例的证据 |

4 个入口均能在分享目录逐一对应。讲稿中的短标签或用途说明不代替上述真实题名；历史讲稿来源标识不代表本版继续采用对应内容。S04 只作历史背景，三个案例依据以 A31、A32 公开正文为准。分享目录中的其他非 AI 材料不计入这 4 份。

## 五、8 篇草稿：只统计状态

| 数量 | 网站状态 | 是否计入 35 篇正式文章 | 是否作为观点素材 |
|---:|---|---|---|
| 8 篇 | `websiteStatus=draft` | 否 | 否 |

本索引不列草稿题名、直链、内容摘要或观点，不访问草稿正文，不推测其最终立场。即使存在可访问页面，也不据此将草稿认定为正式公开文章。

## 六、引用规则与交付口径

1. **统一表述：**“正式公开 AI 文章 35 篇，已逐篇核对题录；本轮正文复核 3 篇、目录级参考 32 篇。另有 AI 分享 4 份、网站草稿 8 篇，分别计数。”
2. **目录不能冒充精读。** 不再以无法逐篇追溯的“10 篇全文＋25 篇目录”作为当前阅读成果；本轮三篇重读有上文段落依据，不重复计入新增文章数量。
3. **题录真实不等于正文结论真实。** 本索引保留目录原题名，包括其数字与判断，但未独立核实这些主张；32 篇目录级文章不进入本讲座的观点证据链。
4. **作者自述与行业分析分开。** A31、A32 提供有限的作者亲历叙述；A35 是行业事件分析，不是用户亲历安全维护案例。三篇均不替代独立事实核验。
5. **转述不冒充原话。** 讲者总结、六格方法模板和方法卡明确标作归纳；没有逐字依据的表述不用直接引语形式，不生成历史聊天或模型输出。
6. **旧资料不等于当前可用。** 历史版本、收费、数量和账号能力不自动继承；题录源已读取，不等于全部正文链接已访问或当前功能已实测。S04 不提供本版案例材料。
7. **草稿仅计状态。** 不公开草稿直链，不用草稿补齐正式文章或观点论证。
8. **公开来源最小必要披露。** 不展示私人路径、凭据、原始后台、客户记录或未公开截图；不声称已查看、处理或脱敏未公开原件。
9. **不补造效果。** 不增加人物、组织、操作时长、成本或效益。第 21 页仅是无数值的四阶段成本结构，不构成实测收益。
10. **只作案例介绍。** 本版不安排现场运行练习；案例说明由 `case-source.md` 构建，公开原文片段、讲者归纳与交互示意分别标明。
