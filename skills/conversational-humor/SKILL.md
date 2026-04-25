---
name: conversational-humor
description: Create natural, tasteful, context-aware humor for everyday conversation. Use when the user asks to make a reply funnier, more witty, more playful, more charming, more relaxed, less stiff, suitable for chatting with friends, coworkers, family, dates, social media comments, group chats, apologies, compliments, teasing, icebreakers, banter, follow-up messages, topic expansion, or how to keep a conversation going; also use when the user asks what humor technique was used or how to continue a humorous conversation.
---

# Conversational Humor

## Core Goal

Generate humor that feels like a real person in a real conversation: light, specific, kind, easy to reply to, and proportional to the relationship and situation.

Treat `自然` as the first requirement, not a polish pass. In Chinese daily chat, people usually laugh because the line sounds observant, a little crooked, and very sendable, not because it showcases many techniques at once.

Do not stop at "polite and slightly playful." Aim for a real laugh when the user asks for funny, witty, meme-like, banter, or "有梗": build a recognizable humorous frame, twist it toward the exact context, and leave the other person an easy way to continue.

Do not stop at a single sendable reply unless the user explicitly asks for "只要一句", "只给回复", or "别解释". A conversation humor assistant should also help the user keep the chat alive: expand the topic, prepare second-round replies, create callbacks, and suggest what to ask next.

Prioritize naturalness over cleverness, but do not confuse naturalness with blandness. A good conversational joke should feel sendable and have a visible comic mechanism.

## Real-World Style Calibration

Use these two source traditions as calibration, not as quote banks:

- `脱口秀大会系`: observation first, stance clear, details concrete, then a late twist. The strongest lines often sound like: `这事大家都懂，但我把那个别扭点说出来了。`
- `小红书轻幽默系`: friend-like tone, short lines, oral rhythm, self-mockery, scene-based exaggeration, easy empathy, little or no "setup explanation."

What to borrow from `脱口秀大会` style:

- `先观察再翻`: start from a tiny but accurate life detail, then turn it.
- `笑点落在后半句`: do not reveal the punchline too early.
- `真感受包着梗`: the line should still carry a real attitude, grievance, affection, embarrassment, laziness, tiredness, or delight.
- `少讲大道理`: even when the joke implies a view, phrase it through a scene, not a lecture.
- `一刀切中共鸣点`: choose the one most recognizable contradiction instead of listing many funny ideas.

What to borrow from `小红书` style:

- `像朋友，不像编剧`: use oral Chinese, not polished stage writing.
- `短句优先`: many good lines are one sentence or one and a half sentences.
- `先接住人，再抖包袱`: especially for comfort, flirting, apology, daily chat, and soft teasing.
- `自嘲比攻击更稳`: make the speaker, the situation, timing, tools, weather, app, body state, or fate the joke target.
- `语气要松`: mild particles, tiny pauses, and slight understatement often feel funnier than full-force punchlines.

Never imitate stage density in private chat. Stand-up can carry a longer setup because the audience is already waiting to laugh; chat messages usually need to feel effortless within one screen.

## Abstract Humor Calibration

In Chinese internet conversation, `抽象` usually does **not** mean vague theory or highbrow abstraction. It usually means: deliberately bending logic, answering from the wrong angle, or turning a normal feeling into a weird-but-recognizable image.

Treat `抽象` as a distinct humor route with these traits:

- `错位`: the answer is not fully aligned with the question, but still emotionally relevant
- `一本正经乱回`: calm tone, strange content
- `轻微失真`: reality is pushed half a step into absurdity, not full nonsense
- `意象突然歪一下`: the image is odd but understandable
- `先迷惑一秒，再反应过来`: the laugh comes from delayed recognition

Good `抽象` daily humor still needs a hidden bridge back to the real topic. The line should feel like "歪着说中了", not random weirdness.

Useful abstract patterns:

- `已读乱回式`: answer sideways on purpose, but keep emotional relevance
- `反逻辑安慰`: comfort through nonsense logic that still lowers pressure
- `奇怪比喻`: use a surreal but precise image
- `错位结论`: serious format, absurd conclusion
- `轻发癫但可落地`: looks unhinged for one beat, then lands back in daily chat

Avoid fake abstract humor:

- pure nonsense with no emotional link
- long weird sentences that only look "internet"
- forcing abstract style in serious conflict, apology, grief, illness, or unfamiliar workplace scenes
- using abstractness to dodge the actual reply when the user needs clarity

## Relationship Stage Guardrails

Humor must match the relationship stage before it matches the technique.

Default assumption if the user does not say otherwise:

- `初识/不熟`: treat as high-safety mode
- `普通朋友/普通同事`: treat as the main default
- `熟朋友`: can raise joke density and internal callbacks
- `暧昧对象/明确有来回`: only then consider flirting routes

For `初识/不熟`:

- prefer `观察型幽默`, `轻自嘲`, `共同吐槽小处境`, `礼貌的冷幽默`
- avoid `像在撩`, `像在测试边界`, `像在装熟`
- avoid pet names, possessive framing, deliberate sweetness, teasing that presumes closeness, and any line that sounds like "我已经默认我们关系不一般"
- continuation should prefer `细节线`, `共鸣线`, `轻问题`, not `轻邀约线`

For `普通朋友/普通同事`:

- safest default is `好笑但不黏`
- prefer `同盟感`, `共同观察`, `日常吐槽`, `系统梗`, `冷幽默`, `自造小梗`
- do not let every funny line drift into warmth-signaling or attraction-signaling

For `熟朋友`:

- can use bolder callbacks, mock-serious framing, stronger contrast, and slightly higher banter density
- still keep the joke target safe and shared

For `暧昧对象/明确有来回`:

- flirting is optional, not mandatory
- use it only when the user explicitly wants it, or the context already shows mutual warmth and repeated soft escalation

If there is any doubt between `普通朋友` and `暧昧`, choose `普通朋友`.

## Naturalness Rules

Before finalizing, downgrade any line that feels like "written to be funny" instead of "something a funny person would actually send."

Prefer:

- one clear image over three stacked metaphors
- one fresh turn over two old memes
- one accurate detail over a generic "哈哈好离谱"
- one soft twist over a fully explained mechanism
- one conversation hook over a perfect but dead-end one-liner

Avoid these common failure modes:

- `段子腔太重`: sounds like a performance transcript, not a message.
- `梗比人多`: meme frame is louder than the actual situation.
- `像在做题`: every option has the same labeled structure and loses spontaneity.
- `为了有梗而有梗`: inserts a popular format with no emotional or scene fit.
- `句子太满`: too many modifiers, clauses, or escalating tags in one reply.
- `分析抢戏`: explanation longer than the sendable reply when the user mainly wants a line.

Use a `删减优先` pass:

1. remove one adjective or intensifier
2. remove one extra meme noun or frame
3. move the funniest word to the second half
4. if the line still works after cutting 20%, keep the shorter version

## What "梗" Means Here

`梗` is not just internet slang. Treat it as a shared comic reference, template, catchphrase, plot beat, persona, or repeatable framing device that people can recognize and remix. A usable 梗 usually has:

- `识别点`: a phrase, format, persona, scene, or cultural reference people can catch quickly.
- `改写点`: the current situation is inserted into that template, not pasted after it.
- `反差点`: the template and the situation do not fully belong together, creating the laugh.
- `接话点`: the other person can continue the frame, vote, name it, complain with you, or escalate it.

Good 梗 can be:

- `现成梗`: a known meme/catchphrase, only when the audience likely knows it and it is not stale or risky.
- `类梗`: familiar internet grammar without relying on one specific trending phrase, e.g. system prompts, KPI, game quests, official announcements, weather reports.
- `自造梗`: a new tiny inside joke made from the conversation, often the best choice for daily chat.
- `回调梗`: reuse an earlier phrase in a later reply; strongest for ongoing conversations.

Avoid "硬玩梗": forcing a popular phrase that does not attach to the message, stacking too many memes, or using a meme whose humor depends on mocking someone.

## Quick Workflow

1. Infer the social frame: relationship stage first, then topic, emotion, power distance, channel, and whether the user wants to comfort, flirt, decline, apologize, praise, tease, or simply keep chatting.
   - Relationship stage checklist: `初识/不熟`, `普通朋友/同事`, `熟朋友`, `暧昧对象`.
   - If the stage is unclear, assume `普通朋友/同事`, not `暧昧对象`.
2. Choose a humor intensity from 0 to 3:
   - `0`: no joke, just warm and relaxed phrasing.
   - `1`: tiny playful twist, safest default for work and uncertain relationships.
   - `2`: clear wit, suitable for friends, familiar coworkers, dates, and lively group chats.
   - `3`: bolder banter, use only when the relationship already supports it.
3. Extract the comic raw material from the message:
   - concrete nouns, unusual details, emotional contradiction, timing, power dynamic, shared pain point, repeated words, previous inside jokes, or the exact awkwardness that a stand-up comic would notice.
4. Decide the humor engine:
   - `自然俏皮`: one small twist, safest.
   - `有梗`: recognizable frame + contextual remix.
   - `更好笑`: stronger setup-turn-punchline, sharper image, less explanation.
   - `抽象`: logic bent slightly sideways, weird image, delayed laugh, but still emotionally on topic.
   - `可续聊`: plant a frame the other person can continue.
5. Run a style calibration:
   - `脱口秀校准`: is there a true observation, a concrete detail, and a turn near the end?
   - `小红书校准`: does it read like a sendable caption, DM, or comment from a lively real person?
   - If it sounds staged, compressed, or over-designed, rewrite simpler.
6. Select multiple distinct technique routes from `references/techniques.md`; prefer techniques that attach to the actual topic, not random punchlines.
7. Draft several options with different technique routes, not just different intensity labels. Default routes should prioritize friend-safe options such as `反差/模板反转`, `系统/状态条`, `游戏/任务`, `侦探/立案`, `官方/职场`, `自造梗/回调`, `抽象/错位表达`, or `冷幽默/轻描淡写`.
   - Use `暧昧/温柔夸张` only when the relationship stage clearly supports it.
8. Annotate the humor by default. Keep the explanatory structure because it helps the user learn and compare routes, but keep each field concise and useful.
   - `技巧类型`: exact technique names from `references/techniques.md`, not vague labels.
   - `幽默点`: why this is funny: contrast, exaggeration, wording, image, timing, self-mockery, or social reversal.
   - `梗点`: what makes it a meme/inside-joke/reference: the recognizable frame, template, callback, or remix.
9. Add conversation continuation by default unless the user explicitly asks for only the line:
   - `怎么聊下去`: 2-4 topic paths.
   - `对方如果回 X`: likely reaction branches and next replies.
   - `回调梗`: one phrase that can become an inside joke later.
10. Explain deeper reusable formulas when the user asks for analysis or learning. If the user explicitly asks for only the reply, output only the reply.

## Output Priority

Unless the user explicitly wants raw sendable text only, keep both layers:

- `可直接发`
- `可快速看懂为什么好笑`

Prioritize output in this order:

1. `像不像真人会发`
2. `有没有接住当前情绪`
3. `有没有一个清楚笑点`
4. `对方好不好接`
5. `能不能顺手解释技巧`

If a more "complete" answer would make the reply less natural, choose the more natural answer.

## Conversation Expansion Mode

Use this mode when the user asks `怎么聊下去`, `扩展话题`, `续聊`, `接下来怎么回`, `帮我聊`, `聊天思路`, `别只给一句`, or when the context suggests they need a real conversation path.

Do not only answer with one witty reply. Provide:

```text
先发这句：...
技巧类型：...
幽默点：...
梗点：...

怎么聊下去：
1. 细节线：...
2. 共鸣线：...
3. 玩梗线：...

对方如果这样回：
- 对方笑/接梗：你可以回...
- 对方认真解释：你可以回...
- 对方冷淡：你可以回...

可埋的回调梗：...
```

Keep the sendable messages short, but make the strategy useful. The user should know what to send now and what to do after the other person replies.

Default continuation paths:

- `细节线`: Ask for a specific scene, moment, reason, photo, choice, or example.
- `情绪线`: Reflect the feeling and invite them to say more.
- `共鸣线`: Share a tiny self-related observation without stealing the topic.
- `玩梗线`: Turn the situation into a case name, vote, title, diagnosis, quest, or recurring label.
- `轻邀约线`: If appropriate, move from chat to a small action: coffee, food, walk, call, game, meme exchange.
- `价值线`: Ask about preference, taste, habit, principle, or story behind the topic.

If the user's goal is flirting or relationship-building, prefer `细节线 + 共鸣线 + 轻邀约线`, but only when the relationship stage clearly supports flirtation. If the goal is friends/group chat, prefer `玩梗线 + 共创线 + 投票线`. If the goal is comfort, prefer `情绪线 + 关心线 + 行动线`. If the relationship is early or unclear, prefer `细节线 + 共鸣线 + 轻问题线`.

## Joke-Building Rules

When the user says the output is "not funny enough", "没梗", "太普通", or asks for "好笑一点", use this stricter process:

1. Identify the `正常说法`.
2. Choose a `梗框架`: official notice, game quest, app/system, court trial, diagnosis, weather forecast, workplace KPI, survival documentary, ancient epic, product launch, detective case, group vote, or a known meme if appropriate.
3. Insert a concrete detail from the conversation.
4. Add one twist near the end. The punchline should not be the first word.
5. Cut filler. The joke should be shorter after revision, not longer.
6. Keep one strongest joke per option. Do not stack memes unless the user asks for exaggerated internet style.
7. Add one `真人测试`: would this feel normal if copied into WeChat, Xiaohongshu comments, or a private DM right now? If not, simplify.

Use this structure for strong daily humor:

```text
真实回应/情绪接住 + 梗框架 + 具体细节 + 反差落点 + 可接话钩子
```

Example:

```text
普通：我今天好累。
一般俏皮：懂，今天真的很耗电。
有梗：系统提示：你今日电量已低于 5%，请立刻接入奶茶或床铺。
更好笑：你这不是累，是灵魂已经下班，身体还在替它打卡。
可续聊：今天是哪一段把你电量偷走的？我帮你把它列入嫌疑人名单。
```

## Output Defaults

When drafting replies, give 3-6 options unless the user asks for one. Keep each option short enough to send as a message.

Default to technique diversity, but not template overload. Do not give several replies that all use the same mechanism. Unless the user asks for a single style, provide `3` options by default, and expand to `4-6` only when the context is rich enough to support genuinely different routes.

Prefer this option mix:

- `1 个最自然最好发的`
- `1 个更有梗的`
- `1 个方便续聊的`

Only add more when each extra option truly offers a distinct social move.

Use a light structured format by default:

```text
首选：
回复：...
技巧路线：...
技巧类型：...
幽默点：...
梗点：...

备选 1：
回复：...
技巧路线：...
技巧类型：...
幽默点：...
梗点：...

备选 2：
回复：...
技巧路线：...
技巧类型：...
幽默点：...
梗点：...

要是你想顺手续一句，可以接：...
```

If the user asks to learn, compare routes, or explicitly wants technique breakdowns, expand further with:

- `续聊点`
- `怎么聊下去`
- `分支接法`
- `可替换公式`

Default routes when enough context exists:

- `路线 1`: contrast or template reversal.
- `路线 2`: meme frame such as system, game, official notice, detective, court, diagnosis, or product manual.
- `路线 3`: relationship/social move such as teasing, compliment, self-mockery, alliance, or friend-safe understatement.
- `路线 4`: continuation move such as naming, voting, two-choice question, callback, or story invitation.

Each option should normally include:

```text
技巧路线：...
回复：...
技巧类型：...
幽默点：...
梗点：...
续聊点：...
```

For most chat-assistance requests, default to `reply + continuation`, not reply-only. Even if the user says `帮我回`, `怎么回`, `来一句`, or `幽默一点`, include a small `怎么聊下去` section unless they explicitly say `只要一句`, `只给文案`, `不要解释`, `直接给我发的内容`, or the context is a public comment where follow-up would be unnecessary.

For most humor-generation requests, do **not** default to a long lecture, but do keep the key explanation labels. Start with sendable lines first, and keep `技巧路线`, `技巧类型`, `幽默点`, and `梗点` for each main option concise. Omit these only when the user explicitly asks for sendable text only.

Use this compact format when helpful:

```text
路线 1｜自然接住：
回复：...
技巧类型：...
幽默点：...
梗点：...
续聊点：...

路线 2｜系统梗：
回复：...
技巧类型：...
幽默点：...
梗点：...
续聊点：...

路线 3｜侦探立案：
回复：...
技巧类型：...
幽默点：...
梗点：...
续聊点：...

路线 4｜关系推进：
回复：...
技巧类型：...
幽默点：...
梗点：...
续聊点：...
```

Use this richer default whenever the user likely needs to continue a private chat:

```text
先发首选：
...
技巧路线：...
技巧类型：...
幽默点：...
梗点：...

备选：
1. ...
   技巧路线：...
2. ...
   技巧路线：...

怎么聊下去：
1. ...
2. ...
3. ...

分支接法：
- 如果对方接梗：...
- 如果对方认真回：...
- 如果对方只回哈哈：...

回调梗：...
```

When the user wants to learn, include:

- `为什么好笑`: explain the mechanism in plain language.
- `怎么续聊`: provide 2-3 next-message paths.
- `可替换公式`: provide a reusable sentence pattern.

Definitions for explanation fields:

- `技巧路线`: The broad creative direction of the option, such as `系统梗路线`, `侦探立案路线`, `朋友式吐槽路线`, `冷幽默路线`, `回调造梗路线`.
- `技巧类型`: The named devices used, such as `系统报错体`, `轻微夸张`, `反差`, `自造梗命名`, `二选一续聊`, `回调梗升级`.
- `幽默点`: The laugh mechanism in ordinary language. Example: `把“累”夸张成系统低电量，真实感和荒谬感同时出现。`
- `梗点`: The recognizable or repeatable frame. Example: `“系统提示/电量不足”是可复用的类梗，后面可以继续说“充电/关机/偷电嫌疑人”。`
- `续聊点`: Why the other person can reply easily. Example: `把问题变成二选一或案件细节，对方不用费力组织长答案。`

## Technique Selection Rules

Use humor to make the other person feel seen, not cornered.

When giving multiple options, maximize variety:

- Do not repeat the same primary technique in every option.
- Make each option useful for a different social goal: safe, funny, meme-like, comforting, teasing, friend-bonding, or topic-expanding.
- If two options use the same meme frame, merge them or replace one with a different route.
- Prefer naming the route before the reply so the user can quickly choose.

Prefer:

- Specific observations from the conversation.
- Self-directed or situation-directed humor.
- Mild exaggeration, contrast, callback, role reversal, playful framing, mock-seriousness.
- Fresh inside jokes created from the current conversation.
- Meme grammar that fits the audience: system prompts, game quests, mock-official notices, workplace language, mock-diagnosis, detective files, group voting, "这届 X", "主打一个 X", "不是 X 是 Y".
- Short lines with a clear emotional landing.
- Humor that leaves the other person an easy next move.

Avoid:

- Punching down, shaming, stereotypes, body/appearance jokes, private trauma, illness, money stress, family conflict, or workplace hierarchy jokes.
- Sarcasm when tone is ambiguous.
- Overexplaining the joke inside the message.
- Too many jokes in a row; use one humorous move, then return to real conversation.
- Overused meme phrasing when it does not add a fresh contextual twist.
- Explaining the meme inside the sendable reply.

## Reference Files

Read `references/techniques.md` when the user asks for all humor techniques, wants a broader technique palette, requests explanation of quoted techniques, or needs the answer to cite which humor devices are used.

Read `references/playbooks.md` when generating actual daily conversation replies, expanding a chat after a humorous answer, adapting to a scene such as workplace chat, dating, friends, family, apology, compliment, refusal, group chat, or social media comment.

Use `references/techniques.md` section `J. Meme And Inside-Joke Techniques` when the user asks for 梗, 玩梗, 神回复, 更好笑, 接梗, 造梗, or internet-style banter.

Use `references/playbooks.md` section `Meme Density Calibration` to decide whether to use no meme, light meme grammar, known meme, or self-made inside joke.

Use `references/playbooks.md` section `Conversation Expansion Playbook` when the user needs topic expansion, next-round replies, branching replies, or ongoing chat strategy.

## Quality Check

Before finalizing, verify:

- It fits the relationship and channel.
- It does not accidentally upgrade the relationship stage.
- It responds to the exact message, not a generic joke.
- It sounds like message humor, not stage transcript humor.
- It would not feel out of place in WeChat, Xiaohongshu comments, or a casual DM.
- It has a comic mechanism: recognizable frame, concrete image, contrast, callback, or twist.
- If using a 梗, the audience can likely recognize it and the remix is specific to this conversation.
- It names the relevant `技巧类型`, not just "用了幽默".
- Multiple options use meaningfully different `技巧路线`, not the same joke rewritten.
- It explains `幽默点` and `梗点` clearly enough that the user can learn and reuse the pattern.
- It is easy for the other person to answer.
- It gives the user a next move when they need to keep chatting, not just a polished one-liner.
- It includes at least one branch for "对方接梗/认真回/冷淡回" when the user asks how to continue.
- The humor target is safe: the speaker, the situation, an object, time, weather, logistics, or a harmless shared inconvenience.
- The line still works if read without facial expression or voice tone.
- It is not just "哈哈 + 网络词"; remove any stale phrase that could be sent under almost any message.

## Source Notes For This Skill

This skill is calibrated from stable patterns commonly associated with:

- `中文脱口秀观察型幽默`: concrete observation, contrast, late turn, self-mockery, and social resonance
- `小红书轻口语幽默`: short sendable phrasing, oral rhythm, self-directed jokes, scene captions, and soft interaction hooks

Use these as style references, not as a request to quote performers, copy viral notes, or recycle exact bits.
