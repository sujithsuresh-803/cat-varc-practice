/* Learn-first primers for the XAT/SNAP topic drills (Verbal, Decision Making, DI, SNAP English and Reasoning).
   Original text. Keyed by the sub-topic label used in the private packs' tags. */
(() => {
  "use strict";
  const P = {};
  const add = (label, o) => { P[label] = o; };

  // ---------------- XAT Verbal & Logical Ability ----------------
  add("Reading comprehension", { area: "Verbal", key: "rc",
    what: "XAT passages are dense and philosophical (art, ethics, psychology, economics). Questions ask what can be BEST inferred, what the author would agree with, or what a phrase means in context. About 10–14 of the 26 Verbal questions.",
    know: ["Read for the author's POSITION, not the facts: what is the author for or against, and what is the passage's turn ('however', 'but', 'yet')?",
      "'Inferred' = must follow from the passage with no outside facts; 'BEST' means several options are partly right — pick the one with the least extra assumption.",
      "Meaning-in-context questions: replace the phrase with each option and re-read the sentence before and after it.",
      "'NOT true / CANNOT be inferred': three options are supported; find the one the passage contradicts or never says.",
      "Extreme words (always, never, only, all, must) are usually wrong unless the passage itself is extreme."],
    method: ["Read the first question stem only, then the passage (1 pass, 3–4 minutes) — mark the main claim and each paragraph's job in one word.",
      "For each option ask: where in the passage is this? If you can't point to a line, it's outside scope.",
      "Between the last two options, prefer the narrower claim that the text clearly supports."],
    traps: ["True-in-real-life options that the passage never says.", "Options that use the passage's exact words but twist the relation (cause ↔ effect, some ↔ all).",
      "Half-right options: first half matches, second half adds a claim."],
    ex: ["Passage: 'Modern interpretation digs behind the text to find a sub-text that is the true one.' Which is BEST inferred?",
      "An option saying 'modern interpretation treats the literal meaning as a surface to be looked past' restates the line; 'modern interpretation rejects all texts' goes too far.",
      "Pick the restatement — XAT rewards the option closest to the text, not the boldest one."] });

  add("Critical reasoning & inference", { area: "Verbal", key: "cr",
    what: "One short paragraph and a question: assumption, strengthen/weaken, inference, conclusion, paradox, or 'which is least fallacious'. 5–8 per XAT paper; also appears in SNAP Reasoning as statement–assumption questions.",
    know: ["Break the argument into PREMISE → CONCLUSION; the gap between them is the assumption.",
      "Assumption test (negation): negate the option — if the argument collapses, it's the assumption.",
      "Weaken = attack the link (an alternative cause, the sample isn't representative, correlation ≠ causation). Strengthen = close the gap.",
      "Inference must be true given the paragraph; conclusion is what the author is arguing towards.",
      "Paradox: find the option that lets both facts be true at once."],
    method: ["Read the question stem first so you know the job.", "Restate the conclusion in 6–8 words.",
      "Predict what would fill the gap, then scan for it; eliminate out-of-scope options first."],
    traps: ["Options that repeat a premise (true but useless).", "Options that strengthen when the question asks to weaken (read the stem twice).",
      "Too-strong inferences ('all', 'always')."],
    ex: ["'Cities with more police have more crime, so police cause crime.' Which weakens it most?",
      "The gap: correlation taken as cause. An option saying 'cities add police after crime rises' gives the reverse cause.",
      "That breaks the link, so it weakens the argument most."] });

  add("Para-jumbles & sentence order", { area: "Verbal", key: "pj",
    what: "Arrange 4–6 sentences (or pick the option with the right order). XAT gives options, so you can use them to eliminate. 1–3 per paper.",
    know: ["Opening sentence: introduces the topic, has no pronoun pointing back ('this', 'he', 'such') and no connector ('however', 'also').",
      "Mandatory pairs: a pronoun and its noun; an example and the claim it illustrates; 'first … then … finally'; a question and its answer.",
      "Concluding sentence: summarises or draws the implication ('thus', 'therefore', 'in short')."],
    method: ["Find one mandatory pair, then check which options keep it together.", "Check the openers allowed by the remaining options.",
      "Read your final order once — it should flow without a jump."],
    traps: ["A sentence that starts with a proper noun is not automatically the opener.", "Two sentences may both look like openers — the more general one comes first."],
    ex: ["1. This led to the first vaccines. 2. Jenner noticed milkmaids rarely got smallpox. 3. He tested cowpox on a boy.",
      "'This' in 1 needs a result before it; 3's 'He' needs Jenner.", "Order: 2-3-1."] });

  add("Odd one out, completion & summary", { area: "Verbal", key: "odd",
    what: "Pick the sentence that doesn't belong, the best last line for a paragraph, or the best summary. Rare in XAT (0–2), common in CAT-style papers.",
    know: ["The odd sentence is usually on a related but different topic, or shifts the scope (general → one example that doesn't serve the point).",
      "Completion must continue the LAST idea and keep the tone; summaries must cover the whole paragraph, not one detail."],
    method: ["Write the paragraph's point in 6 words, then test each option against it."],
    traps: ["A summary that repeats a striking detail but misses the main claim.", "A completion that introduces a new idea."],
    ex: ["Paragraph about why habits are hard to break; options for the last line.",
      "Pick the one that follows from the final sentence ('… so change the cue, not the willpower'), not a new topic like diet."] });

  add("Vocabulary & fill in the blanks", { area: "Verbal", key: "vocab",
    what: "Fill one or two blanks, choose the closest meaning or antonym in context, or spot the wrongly used word. 2–4 per XAT paper.",
    know: ["Decide the blank's DIRECTION first (positive/negative, contrast/continuation) from words like 'although', 'but', 'and', 'because'.",
      "For double blanks, solve the easier blank first and eliminate options.",
      "Words have context meanings: 'conventional wisdom' = commonly held belief; 'labile' = changeable; 'akrasia' = acting against one's better judgement."],
    method: ["Cover the options, put your own word in the blank, then match.", "Read the full sentence with the chosen words before marking."],
    traps: ["Options that fit grammatically but reverse the sense.", "Fancy words that are close but not right in tone (e.g., 'frugal' vs 'stingy')."],
    ex: ["'Although the plan looked ______ on paper, it failed in practice.'", "'Although' signals contrast with 'failed', so the blank is positive.",
      "Choose 'sound' or 'promising', not 'flawed'."] });

  add("Grammar & usage", { area: "Verbal", key: "gram",
    what: "Pick the correct/incorrect sentences from a list (XAT gives 4–6 numbered sentences and option combinations). 2–3 per paper.",
    know: ["Subject–verb agreement: 'everybody/each/nobody' are singular ('everybody was'); 'neither A nor B' agrees with B.",
      "Common Indian-English errors: 'cope up' (→ cope with), 'discuss about' (→ discuss), 'revert back' (→ reply), 'describe about' (→ describe), 'many a times' (→ many a time).",
      "Tenses: 'had better + base verb' ('had better tell'); 'if I were'; past conditional 'if she had started, she would have reached'.",
      "Prepositions: accuse OF, begin AT (a time), interested IN, prefer X TO Y, wait FOR, look forward to + -ing."],
    method: ["Check each sentence for the 4 usual suspects: agreement, tense, preposition, pronoun.",
      "Use the options: once you know one sentence is wrong, strike every option that includes it."],
    traps: ["Sentences that sound informal but are grammatically fine.", "'Whole Delhi' (→ the whole of Delhi) type article errors."],
    ex: ["Which is correct? (1) Everybody were late. (2) She described about the journey. (3) We are awaiting her reply.",
      "(1) 'everybody' is singular → was. (2) 'describe' takes no 'about'.", "Only (3) is correct."] });

  add("Poems & literary pieces", { area: "Verbal", key: "poem",
    what: "XAT nearly always has a short poem with 2 questions: theme, or what a line BEST conveys. Treat it as a tiny RC where the meaning is in the images.",
    know: ["Theme = what the whole poem is about (loss, memory, love, power, ageing), not one image.",
      "Ask: who is speaking, to whom, and how does the mood change from the first stanza to the last?",
      "Metaphors: translate each image into a plain feeling ('snakes have spawned between these sheets' → old papers have become a nest of hidden harm/decay)."],
    method: ["Read the poem twice: once for the story, once for the turn (the line where mood or tense shifts).",
      "Eliminate options that take one image literally."],
    traps: ["Over-reading (options that invent a political message).", "Options true of one stanza only."],
    ex: ["'Once I had a voice. / Now I have legs.' — what is BEST meant?",
      "A loss of expression replaced by mere movement/escape: the speaker can no longer speak up, only walk away.",
      "Pick the option about losing one's voice/agency, not about physical travel."] });

  // ---------------- XAT Decision Making ----------------
  add("Ethics & people dilemmas", { area: "DM", key: "dm-eth",
    what: "A manager, teacher or employee faces a people problem (fairness, harassment, a helper's job, a colleague's misconduct). Questions: the BEST/most appropriate action or the right sequence of steps.",
    know: ["XAT's preferred answer is usually: fair to all parties, follows due process, solves the root cause, and is practical (not extreme).",
      "Order of preference: gather facts → hear both sides → act within policy → fix the system so it doesn't recur.",
      "Reject options that are illegal, punish without inquiry, ignore the problem, or help one party at another's expense."],
    method: ["Name the stakeholders and what each needs.", "Eliminate extreme/one-sided options, then pick the one that balances the interests AND is doable now."],
    traps: ["Emotionally nice but impractical options.", "Options that are fair but don't actually solve the problem asked about."],
    ex: ["Complaints of harassment have risen; the committee must reduce errors in judgement. Best sequence?",
      "Hear each party separately, then together, then decide on evidence.", "Process before verdict is what XAT rewards."] });

  add("Business & strategy", { area: "DM", key: "dm-biz",
    what: "A company or institution has to choose a course of action — pricing, a new policy, handling a customer, a bonus scheme. Usually 3 questions per case.",
    know: ["Good answers protect long-term trust and the core purpose of the organisation (its ethos), not just this quarter's numbers.",
      "Check each option for: does it solve the stated problem, is it within the decision-maker's power, what's the side-effect?",
      "'MOST effective' = biggest impact on the actual problem; 'LEAST appropriate' = harms stakeholders or contradicts the ethos."],
    method: ["Underline the decision-maker's objective in the case text.", "Score each option on objective + feasibility + side-effects; pick the best overall, not the best on one."],
    traps: ["Options that sound modern (use AI, go online) but don't address the problem.", "Options that contradict a constraint stated earlier in the case."],
    ex: ["A free food centre's motto is 'no one sleeps hungry'; food is being wasted. Which suggestion is LEAST aligned?",
      "Asking diners to eat less conflicts with the motto; portion planning or donating leftovers doesn't.", "Pick 'ask people to eat less'."] });

  add("Rule-based & criteria sets", { area: "DM", key: "dm-rule",
    what: "A policy lists conditions (eligibility, admission, recruitment, loan rules); each question gives a person or change and asks what happens. Pure logic — the most scoring DM type.",
    know: ["Turn every rule into a checklist row before reading the questions.", "Watch for 'and' vs 'or', exceptions ('unless', 'except'), and the order rules apply in.",
      "If a candidate fails a must-have, stop — no other rule can rescue them unless an exception says so."],
    method: ["Build a small table: rules down the side, candidates across.", "For 'which change would…' questions, test each option against only the rule it touches."],
    traps: ["Assuming facts the case doesn't give (if it isn't stated, it isn't met).", "Missing a tie-break rule at the end of the case."],
    ex: ["Rule: hire if (MBA AND 2+ years) OR (any degree AND a referral). Asha: B.Com, 3 years, referred.",
      "First condition fails (no MBA), second holds (degree + referral).", "She is eligible."] });

  add("Numbers-based decisions", { area: "DM", key: "dm-num",
    what: "Cases with costs, schedules, allocations or scores: which plan is cheapest, how many days, who gets what. Quant-light but needs a table.",
    know: ["Write every number from the case into one table before solving.", "Scheduling: list each activity's predecessors; the longest chain decides the total time.",
      "Allocation: sort by the rule (cost per unit, priority score) and fill greedily, checking constraints."],
    method: ["Compute only what the question asks — options often let you stop early.", "Re-read the units (per day/per month, lakh/crore)."],
    traps: ["Doing every calculation when a comparison is enough.", "Ignoring a cap or minimum stated once in the case."],
    ex: ["Nine cooking activities, some parallel; minimum time to finish?", "Add times along each dependency chain; the longest chain is the answer.",
      "Parallel activities don't add — that's the usual trap."] });

  // ---------------- DI ----------------
  add("Tables", { area: "DI", key: "di-tab",
    what: "Data in a table (sales, timetables, marks); questions on ratios, growth, or 'which must be true'. XAT tables often have a missing value you must work out first.",
    know: ["Growth % = (new − old)/old × 100; compare growths by eye with fractions (25/80 vs 30/100).",
      "Approximate: 17/1710 ≈ 1%; 2/9 ≈ 22%; use 1/7 ≈ 14.3%, 1/8 = 12.5%, 1/9 ≈ 11.1%.",
      "When a total row exists, use it to fill blanks before answering."],
    method: ["Spend 1 minute on what each row/column means and the units.", "Do the easiest question of the set first; leave a set that isn't opening after 4 minutes."],
    traps: ["Percent of what? (share of row vs share of column).", "Time-zone or unit conversions hidden in the headings."],
    ex: ["Bonus 17.0 lakh, salary 1710 lakh: bonus as % of salary?", "17/1710 = 0.99%.", "≈ 1% — round only at the end."] });

  add("Charts & graphs", { area: "DI", key: "di-chart",
    what: "Line, bar, pie, sunburst or scatter charts. XAT often combines a chart with clues to identify which line is which company/university.",
    know: ["Read the axes and the scale first; check whether a bar is a value or a share.",
      "For 'which is which' sets, start with the clue that pins down one series uniquely.",
      "Slope on a line chart = change; the steepest segment = biggest change, not biggest % change (divide by the start value)."],
    method: ["Make a mini table from the chart for the 3–4 points you actually need.", "Use options to avoid exact reading — if two answers are close, read carefully; otherwise estimate."],
    traps: ["Absolute vs percentage change.", "Pie shares of different totals can't be compared directly."],
    ex: ["Which day had the biggest % rise from open to close? Open 200 → close 230 (15%) vs 400 → 450 (12.5%).",
      "The bigger absolute rise (50) is the smaller % rise.", "Answer: the first day."] });

  add("Caselets & reasoning sets", { area: "DI", key: "di-case",
    what: "Text-only data sets (tournaments, coupons, loans on plots, scores with smudged values). Half DI, half logical reasoning: build the grid from the clues.",
    know: ["Turn each sentence into an equation or a cell in a grid.", "Use bounds: min/max questions come from pushing one variable to its limit while others stay valid.",
      "Integer constraints cut options fast (people, matches, kilograms)."],
    method: ["Draw the grid first; fill certain values, then cases.", "If two cases remain, check which one the question needs — often both give the same answer."],
    traps: ["Reading 'at least'/'at most' wrongly.", "Forgetting a constraint from the first paragraph (e.g. areas between 1000 and 10,000 m²)."],
    ex: ["Perimeter 250 m, length:width = 4:1 → 2(4w + w) = 250 → w = 25, l = 100.", "Area = 2500 m²; at Rs 10/m² the loan is Rs 25,000.",
      "Interest at 10% = Rs 2,500."] });

  add("Data sufficiency", { area: "DI", key: "di-ds",
    what: "A question and two statements: decide whether each alone, both together, or neither is enough. XAT and SNAP both use it; the maths is light, the logic is the test.",
    know: ["Standard choices: (1) alone enough, (2) alone enough, either alone, both together needed, neither.",
      "'Enough' means ONE definite answer (a definite 'no' is also enough).", "Never solve fully — stop as soon as you know the answer is fixed."],
    method: ["Test statement 1 alone, then 2 alone (forget 1!), then together only if both fail."],
    traps: ["Carrying information from statement 1 into statement 2.", "Missing that variables are integers/positive, which can make a statement sufficient."],
    ex: ["Is x > 0? (1) x² = 9. (2) x³ = 27.", "(1) gives ±3 — not enough. (2) gives x = 3 — enough.", "Answer: statement 2 alone."] });

  // ---------------- SNAP General English ----------------
  add("Grammar & error spotting", { area: "SNAP English", key: "ge-gram",
    what: "Spot the part with an error, or the correct sentence. SNAP tests standard rules quickly — 30 seconds a question.",
    know: ["Collective nouns (team, committee, jury) take a singular verb when acting as one unit.",
      "Each/every/either/neither + singular verb; 'one of the + plural noun + singular verb' ('one of the boys IS').",
      "Fewer (countable) vs less (uncountable); between (two) vs among (more); since (point of time) vs for (duration)."],
    method: ["Read the sentence once for meaning, then check verb, pronoun, preposition, article in that order."],
    traps: ["Errors far from the verb (subject separated by a long phrase).", "'No error' is a real option — use it when nothing breaks a rule."],
    ex: ["'The team have been practicing hard.' Error?", "'Team' acting as one unit takes 'has'.", "Correct: 'The team has been practicing hard.'"] });

  add("Vocabulary & spelling", { area: "SNAP English", key: "ge-voc",
    what: "Synonyms, antonyms, one-word substitutes and correctly spelt words. Pure recall — the fastest marks in SNAP if you revise word lists.",
    know: ["Antonym of 'enormous' is 'tiny' (not 'small' if 'tiny' is offered — pick the exact opposite in degree).",
      "Spellings that recur: foreign, occurrence, accommodation, embarrass, millennium, conscientious, privilege.",
      "Roots help: bene (good), mal (bad), chron (time), philo (love), -cide (killing)."],
    method: ["Decide the meaning before looking at options.", "Eliminate options of the wrong part of speech."],
    traps: ["Options that are related but not synonyms (e.g., 'brave' vs 'reckless')."],
    ex: ["Opposite of ENORMOUS: soft, average, tiny, weak?", "Enormous = extremely large; its opposite in degree is extremely small.", "Answer: tiny."] });

  add("Idioms & phrases", { area: "SNAP English", key: "ge-idiom",
    what: "Meaning of an idiom or proverb. 1–2 per SNAP paper.",
    know: ["Make a clean breast of = confess fully; bite the bullet = face something unpleasant; a dark horse = an unexpected winner; at the eleventh hour = at the last moment; burn the midnight oil = work late; once in a blue moon = rarely."],
    method: ["If unsure, picture the literal image and ask what feeling it suggests."],
    traps: ["Options that explain the literal words, not the idiom."],
    ex: ["'To make a clean breast of'?", "Clearing everything out of one's chest = telling all.", "Meaning: to confess without reserve."] });

  add("Speech & voice", { area: "SNAP English", key: "ge-speech",
    what: "Convert between direct and indirect speech, or active and passive voice.",
    know: ["Reported speech in the past shifts tense back one step (is → was, will → would, has done → had done) and changes pronouns/time words (today → that day).",
      "Passive: object becomes subject + form of 'be' + past participle ('They built it' → 'It was built by them')."],
    method: ["Check 3 things in each option: tense, pronoun, time/place word."],
    traps: ["'Said to' becomes 'told' in indirect speech; questions become statements (no question mark)."],
    ex: ["Indirect: I told him that he was not working hard. Direct?", "Tense back-shift reverses: was → are; 'he' → 'you'; told → said to.",
      "I said to him, \"You are not working hard.\""] });

  add("Fill in the blanks", { area: "SNAP English", key: "ge-fill",
    what: "One or two blanks; tests vocabulary in context, prepositions and collocations.",
    know: ["Collocations: gazed avidly/intently, heavy rain, strong tea, make a decision, do a favour.", "Two-blank questions: the pair must fit grammar AND meaning."],
    method: ["Predict the word, check tone (positive/negative), then match."],
    traps: ["A word that fits the first blank but not the second."],
    ex: ["'The government's ____ to ban … has not ____ down well.'", "Noun + phrasal verb 'go down well' → 'gone'.", "Answer: decision, gone."] });

  add("Sentence order", { area: "SNAP English", key: "ge-order",
    what: "Rearrange 4–6 sentences into a paragraph (same skill as XAT para-jumbles, shorter texts).",
    know: ["Opener: general statement with a full noun (not 'he', 'this').", "Link pronouns to nouns and examples to claims."],
    method: ["Find one fixed pair, use options to eliminate."],
    traps: ["Two general sentences — the broader one opens."],
    ex: ["A introduces Cyrus the Great; B mentions 'his' territory.", "B needs A first.", "A–B is a fixed pair."] });

  add("Analogies & figures of speech", { area: "SNAP English", key: "ge-fig",
    what: "Word pairs with the same relationship, or naming a figure of speech (metaphor, simile, personification).",
    know: ["Make a sentence for the pair: 'a blade is part of grass' → find the pair with the same part–whole link.",
      "Simile uses like/as; metaphor says one thing IS another; personification gives human qualities to objects; hyperbole exaggerates."],
    method: ["Form the bridge sentence first, then test each option in the same sentence."],
    traps: ["Pairs in the reverse order (whole : part instead of part : whole)."],
    ex: ["'A child is a fire to be lit, not a vessel to be filled.'", "No 'like/as' — the child is said to BE a fire.", "Metaphor."] });

  add("Reading & verbal reasoning", { area: "SNAP English", key: "ge-read",
    what: "Short passages with an inference/assumption question, or a passage-based vocabulary question.",
    know: ["Same rules as XAT RC/CR at a smaller scale: answer from the text only."],
    method: ["Read the question first, then the passage."], traps: ["Outside knowledge."],
    ex: ["Passage on catalytic converters made mandatory to cut pollution. Which is NOT an assumption?",
      "The rule assumes converters reduce pollution and vehicles are a major source.", "An option about converters being cheap isn't needed — that's the non-assumption."] });

  // ---------------- SNAP Analytical & Logical Reasoning ----------------
  add("Number & letter series", { area: "SNAP Reasoning", key: "lr-series",
    what: "Find the next, missing or wrong term. The commonest SNAP reasoning type (3–5 per paper).",
    know: ["Check in order: differences → second differences → ratios → squares/cubes ± k → alternating series → letter positions (A=1 … Z=26).",
      "n² ± n, n³ ± n patterns: 2, 6, 12, 20 (n² + n); 0, 6, 24, 60 (n³ − n).", "Letters: reverse positions (A↔Z = 27), skip patterns (+2, +3)."],
    method: ["Write differences under the series immediately.", "For 'wrong term', find the pattern from most terms, then the one that breaks it."],
    traps: ["Two interleaved series (odd and even positions)."],
    ex: ["7, 10, 8, 11, 9, 12, ?", "Alternating +3, −2.", "12 − 2 = 10."] });

  add("Coding-decoding", { area: "SNAP Reasoning", key: "lr-code",
    what: "A word or sentence is coded; decode another. Letter shifts or word-to-word codes.",
    know: ["Letter-shift: compare positions of each letter and its code (+1, −2, reverse).", "Sentence codes: find the word common to two sentences and the code common to both."],
    method: ["Write positions above letters."], traps: ["Codes that reverse the word order as well as shift letters."],
    ex: ["CAT → DBU. DOG → ?", "Each letter +1.", "EPH."] });

  add("Blood relations", { area: "SNAP Reasoning", key: "lr-blood",
    what: "Family relationships from a statement or a coded chain (A + B means A is the son of B…).",
    know: ["Draw a family tree: generations in rows, + for male, − for female, = for married couples.",
      "'Only son of my mother' = the speaker himself (if the speaker is male)."],
    method: ["Start from the end of the sentence and work back to the speaker."],
    traps: ["Assuming a gender the question doesn't give."],
    ex: ["'He is the son of the only son of my mother.' How is the boy related to Ram?", "The only son of Ram's mother is Ram.", "The boy is Ram's son."] });

  add("Directions", { area: "SNAP Reasoning", key: "lr-dir",
    what: "Walks with turns; find final direction or distance (often with Pythagoras).",
    know: ["Right turn from North → East; left from North → West.", "Net displacement: add all N–S moves and all E–W moves, then √(a² + b²)."],
    method: ["Draw it on paper with N at the top every time."], traps: ["'Turns right' depends on the CURRENT facing direction."],
    ex: ["10 km north, left 5 km, right 8 km, left 4 km.", "North total 18, West total 9.", "Distance = √(18² + 9²) ≈ 20.1 km, towards north-west."] });

  add("Clocks & calendars", { area: "SNAP Reasoning", key: "lr-clock",
    what: "Angle between hands, or the day of the week for a date.",
    know: ["Angle = |30H − 5.5M| degrees (take 360 − angle if > 180).", "Odd days: a normal year shifts the day by 1, a leap year by 2; century leap year only if divisible by 400."],
    method: ["Use the formula directly; check whether the reflex angle is asked."], traps: ["Forgetting the hour hand moves 0.5° per minute."],
    ex: ["Angle at 3:40?", "|30×3 − 5.5×40| = |90 − 220| = 130°.", "130°."] });

  add("Input-output", { area: "SNAP Reasoning", key: "lr-io",
    what: "A machine rearranges words and numbers step by step; find a step or the number of steps.",
    know: ["Find the rule from the first two steps: usually one word and one number move per step (by alphabet/size)."],
    method: ["Track only the elements that move each step."], traps: ["Rules that alternate between words and numbers."],
    ex: ["Each step moves the smallest remaining number to the left end.", "Count how many numbers are out of order.", "That count is the number of steps."] });

  add("Statements, syllogisms & arguments", { area: "SNAP Reasoning", key: "lr-stmt",
    what: "Syllogisms (All/Some/No), statement–assumption, statement–conclusion, course of action, cause–effect, strong/weak arguments.",
    know: ["Syllogisms: draw Venn circles; a conclusion follows only if it's true in EVERY possible diagram.",
      "'Some A are B' + 'Some B are C' → nothing definite about A and C.",
      "Course of action: must be practical and directly address the problem; strong argument: relevant and significant, not just emotional."],
    method: ["Draw the minimum-overlap diagram first; if the conclusion fails there, it doesn't follow."],
    traps: ["Treating 'some' as 'some but not all'.", "Possibility questions ('can be true') vs definite ones."],
    ex: ["Some As are Bs; some Bs are Cs. Does 'some As are Cs' follow?", "Draw A and C touching B in different parts.", "No — neither conclusion follows for sure."] });

  add("Figures, cubes & dice", { area: "SNAP Reasoning", key: "lr-fig",
    what: "Non-verbal: complete the figure, mirror images, dice faces, counting shapes.",
    know: ["Dice: faces adjacent to one face can't be opposite it; standard die opposite faces sum to 7.", "Mirror image flips left–right; water image flips top–bottom."],
    method: ["Track one element at a time (rotation, number of lines, shading)."], traps: ["Rotations that look like reflections."],
    ex: ["A figure rotates 45° clockwise each step and adds one dot.", "Apply both changes to the last figure.", "Pick the option with both."] });

  add("Arrangements, ranking & puzzles", { area: "SNAP Reasoning", key: "lr-arr",
    what: "Seating in a row/circle, floors, ranking, scheduling puzzles.",
    know: ["Start with the most definite clue (fixed position), then clues linking two people.", "In a row facing north, 'right' is your right; facing south, it flips."],
    method: ["Draw slots, place definite people, branch into at most 2 cases."], traps: ["Facing direction in circles (centre vs outside)."],
    ex: ["Eight people in a row facing north; V is second to the right of U.", "Write U _ V.", "Then place the next clue relative to them."] });

  add("Analogies & odd one out", { area: "SNAP Reasoning", key: "lr-anal",
    what: "Number/letter/word analogies and classification.",
    know: ["Look for the same operation on both pairs (×, ², letter shift).", "Odd one out: three share a property (primes, vowels, category)."],
    method: ["Test the simplest relation first."], traps: ["More than one relation fits — choose the one that fits ALL options except one."],
    ex: ["3 : 27 :: 4 : ?", "Cube.", "64."] });

  add("Puzzles & miscellaneous", { area: "SNAP Reasoning", key: "lr-misc",
    what: "Mixed reasoning: Venn diagrams, alphabetical order, counting, small puzzles.",
    know: ["Dictionary order compares letter by letter (Praise < Preach < Precept < Precinct).", "Venn counts: total = A + B − both + neither."],
    method: ["Write the data down; most of these take under a minute once organised."], traps: ["Reading the question's 'not' or 'except'."],
    ex: ["Arrange Preach, Praise, Precinct, Precept alphabetically.", "Pra- comes before Pre-; then Prea < Prece; Precep < Precin.", "Praise, Preach, Precept, Precinct."] });

  window.XPRIMERS = P;
})();
