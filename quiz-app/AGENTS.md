# Chemingo development requirements

## Teacher statistics are required for every new level and chapter

The user requires all future Chemingo levels and chapters to appear in `stats.html`.

- A new level in an existing unit must flow through that unit's exported `levels` and saved student progress. Do not hard-code a separate statistics level list.
- A new chapter must be registered in the authenticated teacher aggregation in `supabase/functions/formula-game/index.ts` (`units`), including its profile table, question bank and progress restoration function. Deploy the aggregation with the new chapter.
- Preserve student identity, stable level/question IDs, per-question history (answer, correctness, timestamp), and completed-level records. Remap history by question ID when question order changes; namespace level IDs by unit.
- The statistics page must show all registered questions, including unanswered questions, student details, latest-answer question summaries, and completed / total levels. Preserve historical completion when question counts change. Do not add a class column to the Chemingo student table.
- Add coverage to `tests/stats-chemingo.test.mjs` for new chapters and migrations. Verify that the new chapter's answers and completions appear under the same student as existing chapters before considering the work complete.
- Keep `stats.html` and `site/stats.html` synchronized and publish the required frontend and backend updates together.

## Publication approval

The user has explicitly approved publication of Radius & Ionisation Energy, including its current six-level bank, periodic-table reference, one-tap comparisons and automatic word-bank marking. Publish the frontend, student endpoint and teacher statistics together. The user has also explicitly approved publication of States of Matter: three levels, 60 questions, the blank numerator/denominator fraction calculator and unified statistics. Publish its authenticated endpoint, database migration and teacher aggregation with the frontend; keep local preview state isolated. Future new question banks still require the user's review and explicit publication approval.

## Combined Radius & Ionisation Energy

One continuous topic: three radius levels (70 questions: 24/24/22), then three IE levels (72 questions: 24 each). Teach each subtopic before its guided questions. Explanations use word-bank cloze questions with distractors, with automatic per-blank marking. Preserve the local preview as a separate development-only server; never copy simulated progress, local configuration or preview actions into the public site.

Two-particle radius comparisons and two-element IE comparisons use exactly two particle/element choices and submit on one tap (including guided comparison questions). Other MCQs retain select-then-check. Keep a collapsible/openable periodic-table reference accessible during questions.

## Chemical Energetics preview status

Question bank approved: four levels, 81 questions (20/21/20/20), including the independent ethanol calorimetry calculation. The user has explicitly authorised publication with an ordinary calculator, one-information-item-per-line layout and unified statistics. ce-012 now asks FORWARD activation energy. ce-047/048 use combustion data; ce-049 begins a separate formation-data lesson with an explicit ΔfH° prompt. Latest user preference for this chapter: use ONLY an ordinary expression calculator, with no numerator/denominator fields or fraction mode. Do not change the calculator in States of Matter. Preserve all four completion records and per-blank statistics. Local preview is at port 8878; its state must never enter site/.

## Equilibria publication status

The user has explicitly authorised publication of the approved Equilibria game, student endpoint, profile table and unified teacher statistics. Five levels, 104 answer steps (20/20/24/20/20): keep eq-001 through eq-100, with eq-101/102 (Kc ICE table + calculation) and eq-103/104 (Kp ICE table + calculation) inserted in level 3. Kc tables include equilibrium concentration; Kp tables include equilibrium partial pressure. Record each editable cell using labelled blankResults, alongside word-bank per-gap results and all five completions in unified statistics. Use an ordinary calculator (including square, brackets and EXP); Use result targets the selected table cell without submitting. Pressure units are kPa, Pa or atm. Prompts keep one information item per line. Preview: `local-previews/equilibria/serve.mjs`, port 8879; state is local only. Publish the endpoint, profile-table migration, teacher aggregation and frontend together; preserve all five completion records and per-gap/cell history.

For Equilibria ICE-table marking, the user accepts either sign or no sign in the Change row: grade magnitudes only for rows explicitly tagged `kind: "change"`. Keep Equilibrium, concentration and partial pressure signed-value checks unchanged. Preserve original submitted text in per-cell statistics; show ± expected values for Change cells. Keep local preview state isolated from production.

Latest Equilibria calculator preference: Kc/Kp calculation and ICE sections offer blank numerator/denominator fraction mode plus ordinary-mode switching. Both fields start empty. Screen keys, square and EXP edit the selected fraction field; Use result fills the selected ICE cell or numeric answer without submitting. Other sections keep the ordinary calculator. Keep local preview state isolated from production.
