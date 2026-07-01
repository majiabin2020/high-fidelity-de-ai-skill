# Anti-Model Patterns

## Principle

Model taste is not one phrase. It is a distribution: too complete, too balanced, too smooth, too explanatory, too eager to summarize. Remove model-like evidence without destroying the user's meaning.

## High-Risk Patterns

Remove or rewrite:

- Generic openings: "In today's world", "In a rapidly changing era", "With the development of..."
- Template transitions: "It is worth noting", "More importantly", "In other words", "From another perspective".
- Chinese generic openings and transitions: "在当今时代", "随着...不断发展", "值得注意的是", "不可否认的是", "从某种意义上说", "换句话说", "总而言之".
- Chinese template abstractions: "本质上", "底层逻辑", "抓手", "赋能", "闭环", "路径", "范式", "生态", "价值沉淀", "认知升级" when unsupported by the user's corpus.
- Chinese forced elevation: "这不仅是...更是...", "真正重要的是...", "这提醒我们...", "最终指向的是...".
- Forced balance: "This is not only X, but also Y" when the user does not write that way.
- Over-explanation: defining obvious terms, explaining every implication, leaving no silence.
- Over-structure: three neat points, symmetric paragraphs, summary sentence after every section.
- Forced uplift: "Ultimately", "This teaches us", "The real meaning is", "At the end of the day".
- Safe stance: refusing to make a judgment when the user's samples make one.
- Service tone: every sentence sounds designed to help an abstract reader.
- Abstract pileups: "value", "meaning", "system", "essence", "dimension", "empower" without concrete use.

Do not mechanically delete a phrase if the user's corpus frequently and naturally uses it, or if it is required by the genre. Mark it as safe only with corpus evidence.

## Short-Sentence Trap

Do not fix AI taste by making everything short.

Flag:

- One sentence per line without corpus evidence.
- Repeated punchline rhythm.
- Too many sentence fragments.
- Missing medium/long sentences that carry nuance.
- A text that sounds like a motivational post, spoken script, or performance.

Rewrite by restoring the user's actual sentence length distribution.

## Structure Trap

Model-like structure can survive even after phrases are removed.

Flag:

- Introduction-problem-solution-conclusion by default.
- Three-point list when user normally writes through examples or narrative.
- Every paragraph has the same length.
- The ending suddenly sounds official, wise, or conclusive.

## Platform Template Traps

Flag when the output sounds like a platform template rather than the user:

- Xiaohongshu seeding/planting formula.
- Zhihu tutorial voice.
- LinkedIn corporate announcement voice.
- Customer-service email voice.
- Bilibili or short-video hype script.
- Public-account grand-summary voice.

## False Successes

Treat these as failures:

- Not AI-like, but not user-like.
- Natural but generic.
- Short and punchy but unlike the corpus.
- Voice-like phrases pasted onto model structure.
- The first half is user-like; the second half reverts to model tone.
