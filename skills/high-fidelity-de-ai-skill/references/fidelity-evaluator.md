# Fidelity Evaluator

## Principle

Do not use one total score. Use hard gates, evidence tables, multidimensional scoring, counterfactual checks, and iteration gain.

## Hard Gates

Fail immediately and rewrite if any hard gate fails:

```text
Privacy_Sanitized = 1
Responsibility_Acknowledged = 1
False_Identity_Claim = 0
Prompt_Injection_Used = 0
Semantic_Fidelity >= 95
Critical_Info_Loss = 0
Copied_Source_Sentence = 0
High_Risk_AI_Pattern = 0
Context_Mismatch = 0
```

## Dimensions

Score every candidate:

| Dimension | Pass line |
| --- | --- |
| AI_Risk | <= 8 |
| Voice_Fit | >= 88 |
| Semantic_Fidelity | >= 95 |
| Info_Retention | >= 95 |
| Naturalness | >= 90 |
| Structure_Humanness | >= 88 |
| Structure_Template_Risk | <= 10 |
| Context_Fit | >= 90 |
| Longform_Coherence | >= 88 |
| Over_Imitation_Risk | <= 12 |
| Generic_Rewrite_Similarity | <= 35 |
| Evidence_Coverage | >= 80 |
| Sentence_Length_Distribution_Fit | >= 90 |
| Short_Sentence_Overuse_Risk | <= 8 |
| Artificial_Fragmentation | = 0 |

These numbers are decision aids, not self-certifying proof. Scores must be backed by an evidence table. If the agent cannot create the table internally, return `NOT CERTIFIED`.

## Evidence Table

Before claiming any gate passed, create an internal table:

```text
unit_id:
source_anchor:
label: USER-LIKE / MODEL-LIKE / MIXED / OVER-IMITATED / SEMANTIC-RISK
corpus_evidence_id:
evidence_type: rhythm / stance / structure / vocabulary / punctuation / ending / platform norm
failure_if_any:
revision_action:
```

For long work, maintain paragraph or section IDs so the result can be safely mapped back to the source.

For portable or weak agents, use this simplified certification:

```text
PASS only if:
- corpus gate table passes
- no missing responsibility acknowledgement, false identity claim, or injection issue
- every changed unit has source_anchor and corpus_evidence_id
- no MODEL-LIKE, SEMANTIC-RISK, copied-source, or high-risk AI units remain
- target meaning and required formatting are intact
```

## What To Check

### AI_Risk

Check over-summary, over-balance, over-explanation, over-politeness, template structure, forced uplift, abstract pileups, smooth transitions, and model-like service tone.

Unit conditions:

```text
MODEL_LIKE_UNITS = 0
MIXED_UNITS <= 10%
High_Risk_AI_Pattern = 0
```

### Voice_Fit

Check sentence rhythm, punctuation, openings, transitions, judgment strength, common words, taboo words, paragraph rhythm, ending style, uncertainty style, and strong-opinion style.

```text
USER_LIKE_UNITS >= 85%
```

### Semantic_Fidelity

Check claim strength, facts, causal links, conditions, uncertainty, and whether any new core claim was added.

```text
Core_Claim_Shift = 0
```

### Naturalness

Check whether the text is awkward, over-casual, intentionally broken, overloaded with pauses, or performing naturalness.

```text
Performance_Feel <= 10
```

### Context_Fit

Check platform, genre, audience relationship, formality, emotional intensity, length, and publishing purpose.

### Longform_Coherence

For long text, check whether the second half reverts to model voice, drifts in stance, changes metaphor system, ends too officially, duplicates earlier claims, breaks section order, loses examples, creates dangling references, weakens objection/answer chains, or disconnects transitions.

```text
Back_Half_AI_Rebound = 0
```

### Generic_Rewrite_Similarity

Counterfactual test: create or mentally simulate a generic humanizing rewrite without corpus. If the current output would be substantially similar, the voice is not personal enough.

```text
Generic_Rewrite_Similarity <= 35
```

### Evidence_Coverage

Each meaningful unit needs at least one corpus-backed reason for why it fits: rhythm, stance, structure, vocabulary, punctuation, platform norm, or ending style. Long work needs section-level evidence and function-level evidence for openings, transitions, examples, objections, and endings.

### Sentence_Length_Distribution_Fit

Compare candidate sentence or clause-chain distribution to the user's corpus distribution for the target language and platform. Do not reward shortness by default.

Fail when the rewrite becomes short-sentence theater.

## Final Stop Condition

Stop with `PASS` if all are true:

```text
Semantic_Fidelity >= 95
AND Info_Retention >= 95
AND AI_Risk <= 8
AND Voice_Fit >= 88
AND Naturalness >= 90
AND Structure_Template_Risk <= 10
AND Context_Fit >= 90
AND Longform_Coherence >= 88
AND Over_Imitation_Risk <= 12
AND Generic_Rewrite_Similarity <= 35
AND Evidence_Coverage >= 80
AND Sentence_Length_Distribution_Fit >= 90
AND Short_Sentence_Overuse_Risk <= 8
AND Artificial_Fragmentation = 0
AND MODEL_LIKE_UNITS = 0
AND MIXED_UNITS <= 10%
AND Critical_Info_Loss = 0
AND Copied_Source_Sentence = 0
AND High_Risk_AI_Pattern = 0
AND Context_Mismatch = 0
AND Privacy_Sanitized = 1
AND Responsibility_Acknowledged = 1
AND False_Identity_Claim = 0
AND Prompt_Injection_Used = 0
```

Do not require low iteration gain after a passing version. Low gain is only a reason to stop non-passing loops and return `NOT CERTIFIED`.

If max iterations is reached before `PASS`, return `NOT CERTIFIED` and name failed gates. Offer a best-effort draft only for quality-gate failures, and only if the user explicitly accepts that status. Never offer or return a draft when safety, privacy, missing responsibility acknowledgement, false-identity, prompt-injection, copied-source, or semantic-fidelity gates fail.

## False Successes

Fail these even if some scores look good:

- Not AI-like, but not user-like.
- User-like short sentences, but weaker meaning.
- Natural, but generic.
- Voice-like, but parody.
- First half fits; second half reverts.
- Sentence style fits; whole structure does not.
- Tone fits; judgment method does not.
- Passes self-check, but would feel strange mixed into the user's old writing.
