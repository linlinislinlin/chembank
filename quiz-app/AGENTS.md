# Chemingo development requirements

## Teacher statistics are required for every new level and chapter

The user requires all future Chemingo levels and chapters to appear in `stats.html`.

- A new level in an existing unit must flow through that unit's exported `levels` and saved student progress. Do not hard-code a separate statistics level list.
- A new chapter must be registered in the authenticated teacher aggregation in `supabase/functions/formula-game/index.ts` (`units`), including its profile table, question bank and progress restoration function. Deploy the aggregation with the new chapter.
- Preserve student identity, stable level/question IDs, per-question history (answer, correctness, timestamp), and completed-level records. Remap history by question ID when question order changes; namespace level IDs by unit.
- The statistics page must show all registered questions, including unanswered questions, student details, latest-answer question summaries, and completed / total levels. Preserve historical completion when question counts change. Do not add a class column to the Chemingo student table.
- Add coverage to `tests/stats-chemingo.test.mjs` for new chapters and migrations. Verify that the new chapter's answers and completions appear under the same student as existing chapters before considering the work complete.
- Keep `stats.html` and `site/stats.html` synchronized and publish the required frontend and backend updates together.

## Question-bank approval before publishing

The user requires reviewing and confirming a new question bank before it goes online. Keep new chapters and question banks as local drafts until the user explicitly approves publication. A request to build a game later is not permission to publish it now. Ionisation Energy is awaiting approval: keep its public pages, navigation entry and teacher aggregation disabled. Do not enable `ENABLE_IONISATION_GAME` before explicit user approval.
