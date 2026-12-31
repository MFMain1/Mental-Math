# Subject brief: mental math

What this app teaches and what has been decided, so any new work starts from the same place.

This repository is public. Leave out names, employers and anything personal.

## Goal

Run numbers in your head when you need them: everyday arithmetic, percentages and rates, and sizing up a problem from scratch. It assumes the learner once learned arithmetic and has not used it much since, so daily practice carries the weight and lessons teach the methods behind it. Planned for 5 to 10 minutes a day.

## Look

Purple on deep plum, changed 31Dec2026 because the first scheme (coral on charcoal) looked too much like Philosophy. The Home Screen icon is an abacus with white beads on bright purple. Physics is cyan on navy, AI is neon green on near-black and Philosophy is red ink on brown with a parchment icon. Purple sits furthest from all three, so keep the accent there. The accent is never amber or gold, because the engine marks a missed answer in amber.

Place value keeps one color in every picture: ones are teal (`lime` in the drawing helpers), tens are purple (`pink`), hundreds are yellow (`violet`). The helper names come from the engine and do not match the colors. Always label them too, so nothing depends on color alone.

## Teaching voices

1. Hook card, "The Moment": a real moment when someone needs a number now, with a little history.
2. Picture card, "See the Shape": Euclid's Elements, Book II. Numbers are lengths, and products are rectangles the learner can cut.
3. Explain card, "Say It From the Left": Arthur Benjamin's left to right method, spoken in the order you work.
4. Sanity checks, "Right Size?": Enrico Fermi's habit of guessing the size of an answer before working it out.

## Decisions

- Storage id: mental-math (never change it).
- Ids: modules are mm01 to mm14, lessons mm01-l1 and so on, module exams mm01-x1, questions start with their lesson id, and phase exams are mm-phase1-exam to mm-phase5-exam. Never use module01, m01-, p1- or phase1-exam: the template's sample lesson used them while this app was already live, so a save can hold them.
- Fresh numbers: a drill draws new numbers each time it is asked (the `fresh` block), so a repeat tests the skill and not memory.
- Timed practice: a 2-minute sprint every day, a skill check of about 20 problems before Lesson 1 and after each phase, and a speed record by skill. On since Module 1. Skill ids in `practice.json` are the key of the speed record, so never rename one.
- Skill check: 10 skills from across the plan, each asked twice, in a fixed order. It measures the same thing every time, so do not change the list once it has shipped. Skills whose lesson is not written yet are in the check and stay out of the sprint until that lesson exists. A new module adds the skill's lesson, and can add new skills to the sprint without touching the check.
- Open from the start in the sprint: adding two digits and subtracting two digits.
- Target times (`par`) are first guesses. Revisit them once there is a real speed record to look at.
- Accuracy first: a skill shows a target time only after 9 of 10 right.
- Choosing the method: practice mixes skills and asks which method fits before asking for the answer.
- Reference sheet: called Methods, one entry per method with its picture and the reason it works.
- The second reference tab (`labels.skills`) is off, because the method sheet already holds every move.
- Every module can be open from the start (`"prerequisites": []`), so the learner can go past what is already easy.
- Phase exams: a mixed set of real moments (a bill, a budget, a schedule) that never says which method to use.
- Difficulty: no derivation quota. It rises with the size of the numbers and the target times.
- Simulations: five cover the plan. A number line, a rectangle to cut, a percent bar, a ruler of powers of ten and a balance.
- Text: "$" starts math, so write "48 dollars".
- Sources: every reading pointer names a specific book and chapter, checked before its lesson ships.

## Curriculum status

5 phases, 14 modules, 48 lessons, agreed 31Dec2026. All 14 show on the Path tab, with planned lesson titles in `src/subject/data/curriculum.json`.

Written: Module 1 (4 lessons, module exam, first 5 questions of the Phase 1 exam). Module 2 is next.

The number line simulation (`sims/numberLine.js`) has five modes: hop, round, split, gap and change. Module 5 can reuse hop for running totals.

1. Numbers you can see: 1 Add and subtract from the left, 2 Multiply by cutting rectangles, 3 Divide by finding the missing side.
2. Bigger numbers: 4 Two digits times two digits, 5 Long sums without paper.
3. Fractions, percentages and rates: 6 One number, three names, 7 Percentages, 8 Ratios and rates.
4. Estimating: 9 Rounding on purpose, 10 Powers of ten, 11 Fermi estimates.
5. Growth, roots and chance: 12 Doubling and halving, 13 Roots and logarithms, 14 Averages and odds.

Sources used in Module 1: Secrets of Mental Math, chapter 1; Prealgebra 2e (OpenStax), sections 1.2 and 1.3; Adding It Up (National Research Council), chapter 6; Knowing and Teaching Elementary Mathematics (Ma), chapter 1; the United States Mint lesson on counting up change; Wikipedia on the Pascaline.

Checked for later modules: Secrets of Mental Math (Benjamin and Shermer), chapters 2 to 5, for Modules 2 to 4 and 9. Street-Fighting Mathematics (Mahajan), chapters 3 and 5, for Modules 9 and 10. Guesstimation (Weinstein and Adam), chapters 1 and 2, for Modules 10 and 11. Modules 5 to 8 and 12 to 14 still need sources.
