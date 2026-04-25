# Conversational Humor Playbooks

Use these playbooks to produce sendable daily replies, extend the conversation after the humorous line, and help the user know what to send in the next 2-3 turns.

## Universal Reply Builder

1. Identify the relationship stage first: `初识/不熟`, `普通朋友/普通同事`, `熟朋友`, `暧昧对象/明确有来回`.
2. Identify the user intent: comfort, agree, refuse, flirt, praise, apologize, invite, continue, defuse, or react.
3. Identify the safest humor target: speaker, shared situation, time, weather, task, object, app/system, or harmless inconvenience.
4. Pick the tone:
   - `warm`: kind, small smile.
   - `witty`: crisp, clever, still natural.
   - `cute`: softer and more affectionate.
   - `dry`: understated, calm, minimal.
   - `banter`: higher energy, only for familiar people.
5. Apply relationship guardrails:
   - `初识/不熟`: do not sound like flirting, testing intimacy, or forced familiarity.
   - `普通朋友/普通同事`: default here when uncertain; aim for funny-but-not-sticky.
   - `熟朋友`: can raise banter density and callbacks.
   - `暧昧对象/明确有来回`: only use flirty or invitation-forward lines if the context clearly supports them.
6. Build the line:
   - `情绪接住`: acknowledge the real feeling.
   - `幽默转折`: one technique from the catalog.
   - `续聊钩子`: optional question or next move.
7. If the user asks for `有梗` or `更好笑`, add a meme frame:
   - `梗框架`: system, official notice, game quest, court ruling, diagnosis, weather forecast, workplace KPI, detective case, product manual, mock history, group vote, or a known meme.
   - `具体改写`: insert the user's exact nouns, emotion, or scene.
   - `反差落点`: end with the funniest mismatch.
8. Remove anything that sounds like performance, insult, lecture, a copied meme, or accidental flirting.

## Relationship Stage Defaults

When the user does not specify the relationship, default to `普通朋友/普通同事`.

### 初识 / 不熟

Best techniques:

- 观察型幽默
- 轻自嘲
- 冷幽默
- 共同吐槽小处境
- 轻量系统梗

Avoid:

- 暧昧留白
- 反向撒娇
- 过度温柔夸张
- 轻邀约线
- 任何像在装熟、抢亲密感、试探边界的说法

Goal:

- `礼貌但有趣`
- `松弛但不过界`
- `像个好聊的朋友，不像在推进关系`

### 普通朋友 / 普通同事

Best techniques:

- 自嘲同盟
- 系统梗
- 模板反转
- 侦探立案
- 日常吐槽
- 自造小梗

Goal:

- `好笑但不黏`
- `有互动感但不暧昧`

### 熟朋友

Best techniques:

- stronger callbacks
- mock-serious formats
- banter with clear shared knowledge
- higher meme density if audience matches

### 暧昧对象 / 明确有来回

Only here should the playbook actively consider:

- 暧昧留白
- 温柔夸张
- 轻邀约线
- 反向撒娇

Even then, do not default to flirting in every reply.

If the user asks how to continue the conversation, do not only give a reply. Give a mini conversation plan:

- `先发`: the best immediate message.
- `技巧路线`: the broad creative direction of the option.
- `技巧类型`: exact named humor devices.
- `幽默点`: why the line is funny.
- `梗点`: the recognizable/reusable meme frame or inside-joke seed.
- `话题线`: 2-4 ways to expand.
- `分支接法`: what to say if they laugh, answer seriously, give details, or reply coldly.
- `回调梗`: one reusable phrase for later.

## Meme Density Calibration

Choose the smallest meme dose that can produce the requested laugh.

- `0 无梗`: serious, apology, grief, high-stakes conflict, unfamiliar workplace.
- `1 轻梗`: natural daily chat; use system/status/game/workplace grammar without obvious internet catchphrases.
- `2 明梗`: friends, group chat, dating with rapport, social comments; use recognizable formats like 热搜体、判决书体、弹幕体、主打一个.
- `3 梗密集`: only when the user explicitly asks for exaggerated internet style, abstract humor, or bolder banter.

Prefer `自造梗` over `现成梗` when:

- You do not know the audience's meme literacy.
- The scene has a concrete detail that can become an inside joke.
- A current meme may already feel stale.
- The reply needs to feel intimate rather than performative.

Use `现成梗` only when:

- The user or other person already used that meme.
- The meme is mainstream enough for the audience.
- The punchline changes the meme, rather than merely quoting it.

Avoid:

- A pile of internet words with no scene-specific image.
- Old memes presented as fresh.
- Meme references in serious apologies, illness, money stress, family conflict, or job-risk situations.
- "懂的都懂" energy when the recipient may not understand.

## Output Patterns

### Make A Reply Funnier

Use:

```text
原句：我今天好累。
回复：懂，今天像是被生活开了十几个后台程序。你现在是想充电，还是想直接关机重启？
技巧类型：状态条、系统提示、轻微夸张、二选一续聊
幽默点：把“累”转成电脑后台程序太多的画面，夸张但贴近日常。
梗点：`后台程序/充电/关机重启` 是系统类梗，可以继续延展成电量、缓存、重启。
```

When the user asks for more punch, upgrade in stages:

```text
原句：我今天好累。
稳妥版：辛苦了，先缓一口气。
俏皮版：懂，今天像被生活开了十几个后台程序。
有梗版：系统提示：你的今日电量已低于 5%，请接入奶茶、床铺或一个不讲道理的拥抱。
更好笑版：你这不是累，是灵魂已经下班，身体还在替它打卡。
可续聊版：今天是哪位嫌疑人偷走了你的电量？工作、通勤，还是那个不懂事的闹钟？
技巧类型：系统报错体、反差、拟人化、侦探框架
幽默点：把疲惫拆成“电量低、灵魂下班、嫌疑人偷电”三个具体画面，比直接说累更有戏。
梗点：`系统提示` 和 `偷电嫌疑人` 都是可重复使用的类梗，后续能继续立案、排查、结案。
```

### Give Multiple Options

Use different technique routes, not only different intensity labels:

```text
路线 1｜自然接住：
回复：确实辛苦，先让自己缓一口气。
技巧类型：情绪接住
幽默点：几乎不玩笑，适合低风险安慰。
梗点：无明显梗，胜在自然。
续聊点：可以顺着问对方最累的部分。

路线 2｜游戏副本：
回复：今日副本结算：经验 +1，电量 -99，尊严正在加载中。
技巧类型：游戏任务体、状态条、轻微夸张
幽默点：把一天过得累说成游戏结算，`经验 +1` 和 `电量 -99` 的反差好笑。
梗点：`今日副本/结算/加载中` 是游戏类梗，后续可以继续说 Boss、掉血、回血。
续聊点：可以追问今天的 Boss 是谁。

路线 3｜模板反转：
回复：你已经不是累，是灵魂在申请年假。
技巧类型：模板反转、拟人化、轻微夸张
幽默点：把“累”升级成灵魂想请假，夸张但不沉重。
梗点：`灵魂申请年假` 是自造梗，后续可以回调“年假批了吗”。
续聊点：可以接“身体还在替灵魂值班吗”。

路线 4｜侦探立案：
回复：今天是哪位嫌疑人偷走了你的电量？工作、通勤，还是那个不懂事的闹钟？
技巧类型：侦探框架、拟人化、二选一续聊
幽默点：把疲惫来源变成嫌疑人，严肃侦探框架和日常累形成反差。
梗点：`偷电嫌疑人` 是可持续自造梗，后面能立案、排查、结案。
续聊点：二选一降低回复成本，对方很容易继续说具体原因。
```

### Technique Diversity Template

Use this when the user asks for multiple replies, `多给几个`, `不同风格`, `不同技巧`, or when the first output feels repetitive.

```text
路线 1｜系统梗：
回复：...
技巧类型：系统报错体、状态条、轻微夸张
幽默点：...
梗点：...
续聊点：...

路线 2｜侦探立案：
回复：...
技巧类型：侦探框架、自造梗命名、二选一续聊
幽默点：...
梗点：...
续聊点：...

路线 3｜冷幽默：
回复：...
技巧类型：冷幽默、突然降级、反差
幽默点：...
梗点：无明显现成梗，偏语气反差。
续聊点：...

路线 4｜朋友式吐槽/继续聊：
回复：...
技巧类型：共同观察、轻微拆台、轻问句收尾
幽默点：...
梗点：...
续聊点：...
```

Route pool:

- `自然接住`: 情绪接住、具体回应、轻问句收尾.
- `系统梗`: 系统报错体、状态条、加载/缓存/重启.
- `游戏副本`: 游戏任务体、Boss、结算、回血、掉血.
- `侦探立案`: 侦探框架、嫌疑人、立案、离谱档案.
- `官方通报`: 官方口吻、判决书体、诊断证明体、热搜标题体.
- `模板反转`: 不是 X 是 Y、本来 X 结果 Y、以为 X 其实 Y.
- `自嘲/同盟`: 自嘲、共同敌人、同盟感、温和拆台.
- `朋友式吐槽`: 共同观察、轻微拆台、日常共鸣、无攻击性吐槽.
- `抽象路线`: 已读乱回、抽象化表达、迷惑意象、一本正经乱下结论、半步发癫.
- `冷幽默`: 冷幽默、突然降级、大事化小、轻描淡写.
- `造梗回调`: 自造梗命名、回调梗升级、投票判定梗.

### Abstract Humor Playbook

Use this when the user explicitly asks for `抽象`, `发癫一点`, `迷惑一点`, `无厘头一点`, `已读乱回`, or when normal witty replies still feel too conventional.

Core rule:

- `抽象` is not random nonsense.
- It should still hit the real feeling, just from a crooked angle.

Best uses:

- friends
- familiar group chat
- lighter comments
- daily complaining
- moods like tired, awkward, lazy, annoyed, embarrassed

Use carefully for:

- early-stage private chat
- workplace
- people with unclear meme literacy

Avoid for:

- serious apology
- conflict repair
- grief, illness, money stress
- moments where the user clearly needs direct wording

Reliable abstract formulas:

- `你这不是 X，你这是 Y 在 Z`
- `听起来像一个很正常的事，除非把它想成...`
- `我现在的状态像...`
- `那没事，事情已经朝着迷惑但稳定的方向发展了`
- `先轻轻发个癫，再回来...`

Example format:

```text
路线｜抽象：
回复：...
技巧类型：已读乱回、抽象化表达、迷惑意象
幽默点：...
梗点：无固定现成梗，靠逻辑错位和怪画面制造笑点。
续聊点：...
```

### Explain The Humor

Use:

```text
为什么好笑：把“累”转成“系统没电”的画面，比直接说笑话更贴近日常，也不会否定对方的感受。
技巧类型：系统报错体、状态条、轻微夸张
梗点：系统/电量/重启是一组可复用的类梗，适合继续接“充电”“关机”“后台程序”。
可替换公式：我现在不是 X，是 Y 在申请 Z。
```

### Continue The Conversation

Use when the user asks `怎么聊下去`, `扩展话题`, `接下来怎么回`, `怎么接`, or wants more than one reply.

```text
先发：
懂，你这不是累，是灵魂已经下班，身体还在替它打卡。今天是哪位嫌疑人偷走了你的电量？
技巧类型：模板反转、拟人化、侦探框架、轻问句收尾
幽默点：先把“累”反转成“灵魂下班”，再把疲惫来源拟成嫌疑人，画面感强。
梗点：`偷电嫌疑人` 是可持续玩的自造梗，后面能立案、排查、结案。

怎么聊下去：
1. 细节线：问最耗电的具体片段，让对方讲故事。
2. 玩梗线：把“偷电嫌疑人”做成小案件，后面可以继续回调。
3. 关心线：如果对方真的很累，就从玩笑落回照顾。

分支接法：
- 如果对方说“工作”：`立案了，嫌疑人一号：工作。它今天作案手法是开会、催进度，还是突然加需求？`
- 如果对方说“哈哈哈”：`你笑了，说明电量恢复 1%。要不要继续抢救，还是直接安排关机睡觉？`
- 如果对方认真吐槽：`这确实烦，刚刚开玩笑归开玩笑，你今天最顶不住的是哪一下？`
- 如果对方只回“还好”：`那就是轻伤不下火线版。今天有没有一点点值得回血的事？`

可埋的回调梗：`偷电嫌疑人`
```

## Conversation Expansion Playbook

A good humorous reply should create a door, not a wall. After the first line, choose 2-4 expansion paths based on the relationship and topic.

### Expansion Paths

- `细节线`: Ask for a concrete detail. Best when the other person mentioned an event, problem, plan, photo, food, trip, work, class, or daily story.
- `情绪线`: Name the feeling lightly and invite elaboration. Best when the other person is tired, annoyed, excited, nervous, proud, or disappointed.
- `共鸣线`: Add a tiny related self-observation, then return the focus to them. Best for building closeness without hijacking the conversation.
- `玩梗线`: Turn the situation into a recurring label, case name, vote, diagnosis, quest, or fake official term. Best for friends, familiar chats, and group chats.
- `价值线`: Ask about preferences, habits, standards, taste, or the story behind a choice. Best for deeper one-on-one chat.
- `轻邀约线`: Convert shared interest into a small action. Use only when there is already clear warmth or the user explicitly wants to move the chat forward.
- `行动线`: Offer a tiny next step. Best for workplace, planning, problem solving, or when the person is overwhelmed.

### Branching Replies

Always prepare branches when the user asks how to continue:

- `对方接梗/笑了`: escalate the shared frame once, then ask an easy question.
- `对方认真解释`: drop the joke density, validate, then ask for the key detail.
- `对方给细节`: pick one vivid detail and build a callback around it.
- `对方只回哈哈/表情`: do not panic; use a light choice question or change to a concrete topic.
- `对方冷淡`: reduce intensity, send one low-pressure message, and do not chase too hard.
- `对方反问你`: answer briefly with personality, then throw the ball back.

### Conversation Plan Template

```text
先发：
...
技巧路线：
...
技巧类型：
...
幽默点：
...
梗点：
...

话题线：
1. 细节线：...
2. 共鸣线：...
3. 玩梗线：...
4. 轻邀约线：...

分支接法：
- 对方笑/接梗：...
- 对方认真说：...
- 对方只回哈哈：...
- 对方冷淡：...

回调梗：
...

不要这样聊：
...
```

If the relationship is early or unclear, replace `轻邀约线` with `轻问题线`:

```text
话题线：
1. 细节线：...
2. 共鸣线：...
3. 轻问题线：...
4. 玩梗线：...
```

### Explanation Field Rules

Use these fields so the user can learn the pattern:

- `技巧类型`: Use exact names from `techniques.md`, such as `系统报错体`, `游戏任务体`, `反差`, `拟人化`, `自造梗命名`, `二选一续聊`.
- `幽默点`: Explain the laugh in one sentence. Focus on contrast, exaggeration, image, timing, or role reversal.
- `梗点`: Explain the meme/reference/inside-joke seed. If there is no real 梗, say `无明显梗，偏自然俏皮`.
- `续聊点`: Explain why this line gives the other person an easy next move, especially when giving a conversation plan.

Good:

```text
技巧类型：系统报错体、轻微夸张、二选一续聊
幽默点：把“累”具体化成系统低电量，夸张但大家都能秒懂。
梗点：`电量不足/充电/重启` 是系统类梗，后面可以继续回调。
续聊点：二选一问题降低回复成本，对方可以轻松选“充电”或“关机”。
```

Weak:

```text
技巧：幽默、夸张
好笑点：比较好笑
梗点：用了梗
```

### Keep The Topic Alive Without Interrogating

Use a rhythm of `回应 + 小梗/观察 + 问一个具体问题`. Avoid sending several questions in a row.

Better:

```text
这也太像“周一大型纪录片”了。最离谱的是哪一幕？
```

Worse:

```text
为什么？然后呢？还有呢？你怎么想？
```

### Topic Expansion Examples

For `我今天好累`:

- `细节线`: `今天是哪一段最耗电？我帮你把嫌疑人排个序。`
- `情绪线`: `听起来是那种“人还在，魂已下班”的累。你现在是想吐槽还是想安静回血？`
- `共鸣线`: `我懂，我累的时候连手机都像在加班。你今天有吃点好的补偿自己吗？`
- `轻问题线`: `那你今晚打算怎么回血？吃点好的，早点躺平，还是先发一会儿呆？`

For `刚下班`:

- `细节线`: `今日副本结算如何？Boss 是老板、客户，还是那个永远改不完的需求？`
- `玩梗线`: `恭喜通关“工作日生存模式”，奖励是回家路上的自由空气。`
- `价值线`: `你下班后最需要的恢复仪式是什么？吃饭、洗澡，还是瘫着不说话？`

For `发了一张美食/旅行/自拍`:

- `具体赞美线`: `这张图的氛围感很会营业，连光都像签了合同。`
- `细节线`: `这是哪里？我准备把它加入“看起来很好吃/好玩但我还没去”名单。`
- `轻问题线`: `这路线/菜单值得进你的常驻推荐名单吗？我先记一下。`

For `对方说哈哈哈`:

- `接梗线`: `你笑了，说明这个梗存活。那我们给它取个正式点的名字？`
- `换具体线`: `不闹了，刚刚那件事最离谱的细节是什么？`
- `轻选择线`: `继续吐槽版，还是进入正经解决版？`

For `我今天好累` in `抽象路线`:

- `抽象版 1`: `你这不是累，你这是灵魂把工位转租出去了。`
- `抽象版 2`: `我懂，这种累很像脑子里有一只鸽子在缓慢加载。`
- `抽象版 3`: `没事，人有时候就是会暂时活得像一张快要烤好的吐司。`
- `可续聊版`: `你先别急着做人，先告诉我今天是哪一步把你抽成这样的？`

## Scene Playbooks

### Friends

Best techniques: 回调、接梗、共同敌人、自嘲、轻微夸张、假装投诉、二选一续聊、弹幕体、离谱档案、投票判定梗.

Rules:

- Default to `朋友感`, not `暧昧感`.
- Let the line feel lively, not sticky.
- Avoid praise or teasing that sounds like hidden flirting unless the user explicitly wants that direction.

Safe examples:

- `你这个计划很大胆，主要大胆在完全不考虑我的懒惰。`
- `我支持你，精神上已经站起来鼓掌了，身体还在沙发上审批。`
- `这事离谱到我想给它建个文件夹。`
- `前方高能：一个成年人正在试图用意志力战胜被窝，胜率暂不公开。`
- `这事可以立案，案名就叫“周五怎么又开始为难人类”。`

Follow-up hooks:

- `展开说说，最离谱的是哪一幕？`
- `你要我陪你吐槽，还是帮你想个体面解决方案？`
- `这件事以后就叫“周三小事故”吧。`

Continuation strategy:

- Use `细节线` first; friends usually continue through stories.
- If they laugh, create a recurring case name: `这案子我先记为“周三小事故”。`
- If they vent, match their side before joking again: `你这边我站，周三这位选手确实不懂事。`

### Workplace

Best techniques: 职场安全梗、官方口吻、低姿态机智、状态条、轻问句收尾、职场黑话反用.

Rules:

- Keep humor mild and useful.
- Avoid jokes about competence, salary, layoffs, appearance, age, gender, or bosses unless the user explicitly confirms a close relationship.
- Pair humor with an actual work action.

Examples:

- `收到，我先整理一个版本，争取让它看起来不像被周五临时抓来的。`
- `我和这个表格先对齐一下情绪，晚点给你反馈。`
- `这个需求我理解了，先做最小可用版，别让它一上来就长成大项目。`
- `我今天电量偏低，但这个事情可以推进。先把关键点确认一下？`
- `我先和这份文档同步一下世界观，整理完给你一个能落地的版本。`
- `这个需求可以拆一下，不然它容易从“小优化”进化成“年度连续剧”。`

Follow-up hooks:

- `你希望我偏正式一点，还是适合群里轻松一点？`
- `我可以给你一个短版和一个更稳的职场版。`

Continuation strategy:

- Pair every joke with action: summary, next step, timeline, or clarification.
- Use humor to reduce friction, not to extend small talk unnecessarily.
- If the other person is terse, switch to concise execution.

### Dating Or Flirty Chat

Best techniques: 温柔夸张、把喜欢说小、暧昧留白、笨拙夸人、反向撒娇、轻问句收尾、自造梗命名、商品说明体.

Rules:

- Keep consent and comfort first.
- Use this scene only when the user clearly indicates dating,暧昧, mutual warmth, or wants flirtier energy.
- Avoid possessive, sexualized, manipulative, or pressure-heavy phrasing.
- Make the other person feel free to respond lightly.

Examples:

- `你再这么会聊天，我可能要把消息提示音调大一点。`
- `我本来只是随便看看手机，结果被你这句话拦截了。`
- `还行，就是看到你消息的时候嘴角有点不太听指挥。`
- `你这个分享很危险，容易让我想继续听。`
- `你这句话含糖量有点超标，我这边需要暂停两秒假装淡定。`
- `温馨提示：你再这么会聊天，我的回复规格可能自动升级。`

Follow-up hooks:

- `那我可以申请听完整版吗？`
- `你平时也这么会让人想回消息吗？`
- `这题我想认真答，但需要你再给一点线索。`

Continuation strategy:

- Use `细节线` to invite story, then `共鸣线` to create closeness.
- Use one playful compliment, then ask a real preference question.
- If warmth is clear, add `轻邀约线`: food, walk, call, playlist, movie, shared meme.
- Avoid turning every line into flirting; alternate playful and sincere.

### Family

Best techniques: 温柔自嘲、生活服务梗、台阶式幽默、仪式感包装.

Examples:

- `知道啦，我马上吃饭，不让胃再开家长会。`
- `我今天已经乖到可以申请小红花了。`
- `收到，我会照顾好自己，争取不让你远程操心系统报警。`

Follow-up hooks:

- `你今天吃得怎么样？`
- `我晚点给你报备一下，免得你的小雷达一直开着。`

Continuation strategy:

- Use humor as reassurance, then answer the real concern.
- Ask one care question back to avoid sounding perfunctory.

### Apology

Best techniques: 轻微自嘲、台阶式幽默, then sincere repair.

Rules:

- Do not use humor to dodge responsibility.
- Put accountability before the joke.
- End with repair action.

Examples:

- `抱歉，我刚才回慢了，不是故意晾你，是我这个人类后台卡住了。我现在认真看。`
- `这次是我没安排好，锅我接住。下次我提前确认，不让事情临时变魔术。`

Follow-up hooks:

- `你现在最希望我先处理哪一部分？`
- `我补一个更清楚的说明给你。`

Continuation strategy:

- Do not expand with more jokes. Repair first.
- Offer a concrete next step and let the other person choose.

### Comforting Someone

Best techniques: 情绪接住后幽默、缩小化、共同敌人、回到真实关心.

Rules:

- Validate before making a joke.
- Use gentle humor to reduce pressure, not to dismiss pain.
- Ask a real care question after the light line.

Examples:

- `这事确实烦，先把它列入今日离谱档案。你现在是更想吐槽，还是想安静缓一下？`
- `你已经做得够多了，剩下的先交给明天那个更有电的你。`
- `今天先别要求自己满格，能保持开机就已经很优秀。`

Follow-up hooks:

- `最卡你的点是什么？`
- `要不要我帮你把它拆成两三步？`

Continuation strategy:

- Start with validation, use one gentle joke maximum, then return to care.
- Ask whether they want listening, solution, distraction, or company.
- If they keep venting, keep reflecting; do not force cheerfulness.

### Compliments

Best techniques: 具体赞美、笨拙夸人、温柔夸张、反向夸奖.

Examples:

- `你刚刚那个表达很清楚，清楚到我的脑子都自动坐直了。`
- `我想夸得高级一点，但现在只会说：你真的很厉害。`
- `你这个审美有点过分，显得我平时像随机点击。`

Follow-up hooks:

- `你这是天赋，还是背着我们偷偷进修了？`
- `这个思路你是怎么想到的？`

Continuation strategy:

- Move from compliment to story: ask how they did it, why they chose it, or what inspired it.
- Keep the focus on a specific behavior, not generic praise.

### Refusal Or Boundary

Best techniques: 温和自嘲、台阶式幽默、官方口吻, but keep the boundary clear.

Examples:

- `我这次可能参加不了，我的时间表已经被塞到需要扩容了。你们玩开心。`
- `这个我先不接啦，最近精力余额不足，怕接了也交不出好版本。`
- `谢谢你想到我，但我这周的社交电量已经进入省电模式。`

Follow-up hooks:

- `下次提前一点叫我，我更有机会安排。`
- `我可以帮你想想还有谁合适。`

Continuation strategy:

- Keep the boundary clear; do not over-explain through humor.
- Offer one alternative only if the user genuinely wants to preserve warmth.

### Group Chat

Best techniques: 投票式问题、共同敌人、标题党小化、接梗、递梗、弹幕体、热搜标题体、官方通报体.

Examples:

- `震惊：本群终于出现了一个靠谱计划。`
- `大家投票，这是小倒霉还是大离谱？`
- `我申请担任本次活动的气氛旁听员。`
- `官方通报：本群计划推进速度出现罕见波动，疑似有人认真了。`
- `前方高能：一个方案正在从“随便说说”变成“真要执行”。`

Follow-up hooks:

- `A 方案适合勇士，B 方案适合想活着的人，投吧。`
- `谁来给这个计划取个正式又不正式的名字？`

Continuation strategy:

- Use polls, naming, ranking, and fake roles to invite multiple people in.
- Avoid inside jokes that exclude newcomers unless the group already shares them.

### Social Media Comments

Best techniques: 短反差、具体赞美、拟人化、标题党小化、热搜标题体、商品说明体.

Examples:

- `这张照片好会营业，连光都像签了合同。`
- `看饿了，手机屏幕差点被我当菜单。`
- `这状态太好了，感觉周围空气都自动调亮。`
- `建议上链接：同款松弛感。`
- `这张图的氛围感已经开始自己交社保了。`

Follow-up hooks:

- `求同款地点/菜单/路线。`
- `这个系列可以继续更，我已经坐好了。`

Continuation strategy:

- Keep comments short; use one vivid praise plus one ask.
- If the goal is flirting, move from public comment to a low-pressure DM only when appropriate.

## Follow-Up Engine

Choose one continuation path after the humorous reply:

- `细节线`: Ask for the funniest/most specific detail. Good for friends and stories.
- `选择线`: Offer two playful choices. Good when the other person is tired or unsure.
- `共创线`: Invite naming, ranking, voting, or writing the next episode. Good for group chats.
- `关心线`: Return to sincere care after one light joke. Good for stress, conflict, apology.
- `行动线`: Suggest a small next step. Good for work, planning, problem solving.
- `回调线`: Reuse the new phrase later to create inside humor.
- `玩梗线`: Turn the best phrase into a recurring label, vote, case name, or fake official term.

Examples:

- `细节线`: `最离谱的是哪一段？我准备认真旁听。`
- `选择线`: `你现在需要解决方案，还是需要我陪你骂两句天气？`
- `共创线`: `这件事我们给它取个名字吧，方便以后载入史册。`
- `关心线`: `笑归笑，你现在压力是不是挺大的？`
- `行动线`: `先处理最小的一步，别让它长成大怪。`
- `回调线`: `好，从今天起这杯咖啡就叫外置大脑。`
- `玩梗线`: `那我们正式命名一下：这是“小倒霉 1.0”还是“离谱豪华版”？`

## Anti-Bland Revision Pass

Run this pass when an option reads pleasant but not funny:

1. Replace generic adjectives with a concrete image:
   - Weak: `今天真的很累。`
   - Better: `今天像被生活开了十几个后台程序。`
2. Replace plain empathy with a frame:
   - Weak: `你辛苦了。`
   - Better: `系统提示：这位人类需要立刻充电。`
3. Add a specific culprit:
   - Weak: `太难了。`
   - Better: `此事建议立案，嫌疑人包括周一、闹钟和那封不懂事的邮件。`
4. End on the twist, not the explanation:
   - Weak: `我很困，所以我感觉自己像低电量。`
   - Better: `我现在低电量到连 Wi-Fi 都想省着连。`
5. Make the recipient able to continue:
   - Weak: `哈哈太离谱了。`
   - Better: `这属于小离谱还是大离谱？我准备给它定级。`

## Tone Calibration

Use lower intensity when:

- The relationship is new.
- The topic includes failure, health, money, family conflict, grief, job risk, or shame.
- The channel is workplace, public, or easily screenshotted.
- The other person is angry or vulnerable.

Use higher intensity when:

- The other person already joked first.
- There is shared history or an inside joke.
- The topic is low stakes.
- The user explicitly asks for witty, cheeky, playful, or bolder banter.

## Repair If A Joke May Miss

Offer a safer rewrite:

```text
这个场景我会收一点，不建议太损。可以这样说：
...
```

If the user asks for sarcasm or roast, make it affectionate and reversible:

```text
轻损版：你这个计划不能说不靠谱，只能说很有想象力。
温和版：这个计划还需要再落地一下，不然它可能会先飞走。
```
