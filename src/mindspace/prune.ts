/**
 * Removes lessons that were deleted from the seeders. seed.ts only adds and updates, so a lesson
 * dropped from a seeder stays in the database until it is pruned here.
 *
 *   bun run prune            # dry run: lists what would be deleted
 *   bun run prune -- --apply # deletes, in one transaction
 *
 * Each entry is scoped to its course slug, and the embeddings, progress and notes that point at
 * the lesson go with it. Add an entry whenever a seeder drops a lesson. Run it after deploying
 * and before or after `bun run seed`; it is safe to run repeatedly.
 */
import sequelize from "../config/database";

const STALE: Array<{ course: string; slugs: string[] }> = [
  {
    course: "secinsight-api-layers",
    slugs: [
      "naming-rules-files-folders-tables",
      "src-folder-map",
      "daily-commands-and-commit-gate",
      "rules-documented-not-yet-verified",
    ],
  },
  { course: "inno-harness-factory", slugs: ["the-hub-and-the-loop"] },
];

const apply = process.argv.includes("--apply");

await sequelize.transaction(async (transaction) => {
  for (const { course, slugs } of STALE) {
    const replacements = { course, slugs };
    const where = `slug IN (:slugs) AND course_id = (SELECT id FROM courses WHERE slug = :course)`;
    const [rows] = await sequelize.query(`SELECT id, slug FROM lessons WHERE ${where}`, { replacements, transaction });
    const found = rows as Array<{ id: number; slug: string }>;
    console.log(`${course}: ${found.length} stale lesson(s)${found.length ? ` -> ${found.map((r) => r.slug).join(", ")}` : ""}`);
    if (!apply || !found.length) continue;
    const ids = `(SELECT id FROM lessons WHERE ${where})`;
    for (const table of ["lesson_embeddings", "user_progress", "notes"]) {
      await sequelize.query(`DELETE FROM ${table} WHERE lesson_id IN ${ids}`, { replacements, transaction });
    }
    await sequelize.query(`DELETE FROM lessons WHERE ${where}`, { replacements, transaction });
  }
  console.log(apply ? "Applied." : "Dry run only. Re-run with --apply to delete.");
});
await sequelize.close();
