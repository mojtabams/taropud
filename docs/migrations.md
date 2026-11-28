# Migration playbook

One model change = one plan = apply it right away.

1. Edit `.prisma` files
2. `npm run contract:emit`
3. `npm run migration:plan -- --name <description>`
4. `npm run migrate -- --advance-ref db`
5. `npm run db:verify`

Rules

- Never run `migration plan` twice in a row without applying. The second plan repeats the first one and forks the migration graph.
- A planned migration that has NOT been applied can be discarded by deleting its folder in `migrations/app/`, then plan again.
- If the graph is forked: delete the folder of the repeated migration, run `npm run migrate -- --to <folder-of-the-original> --advance-ref db`, then plan again.
- `MIGRATION.PLAN_ORIGIN_UNKNOWN` means the database reference is unknown: run `npm run db:update` (development database only), then plan again.
- Never edit a migration that was already applied.
- Commit the new folder in `migrations/` together with the regenerated files in `src/prisma/`.
