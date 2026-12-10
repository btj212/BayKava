<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:research-integrity -->
## Research and web search

Applies to any task that gathers facts or data from the web (rates, prices, market sizes, competitors, stats, regulations).

- Never put a guessed answer in a search query: no expected prices, rates, percentages, counts, or names. Search for where the data lives (surveys, datasets, reports, directories, filings, official sources), not for confirmation of a number you already have in mind.
- Before searching, list the queries you plan to run and check each one: does it assume the answer? If yes, rewrite it.
- For any statistic (percentile, median, average, range, market size), collect the raw data points with a source for each, then compute. State the sample size and the method.
- If the data isn't findable, say so plainly. Do not present an estimate as a finding.
- When the task is done, list every search query you ran, word for word.

A `PreToolUse` hook in `.claude/hooks/block-search-smuggling.py` blocks WebSearch queries that contain a currency amount, percentage, or rate. If it blocks you, rewrite the query to target the data source instead of retrying with the number.
<!-- END:research-integrity -->
