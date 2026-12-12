import fs from "node:fs";
import path from "node:path";
import { connectDB } from "../config/database";
import { env } from "../config/env";
import { syncModels, Course, Lesson } from "../models";
import { embedAndStoreLesson } from "../services/embedding.service";
import * as tagService from "../services/tag.service";
import sequelize from "../config/database";
import type { LabTh, SeedCourse, SeedLab } from "./seeders/types";

// Each course is its own file under ./seeders/ (one `export default SeedCourse`
// per file, named after the course slug) -- adding a course means creating a
// new seeder file there, not appending to a shared one. This mirrors how
// ./migrations/ works: this loader just reads the directory, same as
// migrate.ts does for migrations.
const SEEDERS_DIR = path.join(import.meta.dir, "seeders");

const TRANSLATIONS_DIR = path.join(import.meta.dir, "translations");

/** Thai lab text for one course (translations/<slug>.ts), keyed by lab id. */
async function loadLabTranslations(slug: string): Promise<Record<string, LabTh>> {
  const file = path.join(TRANSLATIONS_DIR, `${slug}.ts`);
  if (!fs.existsSync(file)) return {};
  return (await import(file)).default as Record<string, LabTh>;
}

interface LessonTh { titleTh?: string; sectionTh?: string; contentTh?: string }

/** Thai lesson text for one course (translations/<slug>.lessons.json), keyed by lesson slug. */
function loadLessonTranslations(slug: string): Record<string, LessonTh> {
  const file = path.join(TRANSLATIONS_DIR, `${slug}.lessons.json`);
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, LessonTh>;
}

function withThai(labs: SeedLab[] | undefined, th: Record<string, LabTh>): SeedLab[] | undefined {
  return labs?.map((lab) => (th[lab.id] ? { ...lab, th: th[lab.id] } : lab));
}

async function loadSeedCourses(): Promise<SeedCourse[]> {
  const files = fs
    .readdirSync(SEEDERS_DIR)
    .filter((f) => f.endsWith(".ts") && f !== "types.ts")
    .sort();

  const courses: SeedCourse[] = [];
  for (const file of files) {
    const mod = await import(path.join(SEEDERS_DIR, file));
    courses.push(mod.default as SeedCourse);
  }
  return courses;
}

// Curated, not guessed — real tags per course, by slug. Distinct from the
// title-regex tech-detection heuristic in GetDashboardUseCase.ts's
// getCourseTech(), which exists only for that endpoint's display purposes;
// this is the actual queryable Tag data (see src/models/Tag.ts).
const COURSE_TAGS: Record<string, string[]> = {
  "node-js-mastery": ["Node.js", "JavaScript", "Backend"],
  "typescript-mastery": ["TypeScript", "JavaScript"],
  "typescript-oop": ["TypeScript"],
  "docker-for-beginners": ["Docker"],
  "react-ui-patterns": ["React", "JavaScript"],
  "go-microservices": ["Go"],
  "claude-agent-skills": ["Claude", "AI Agents"],
  "nuxt-for-vue-developers": ["Nuxt", "Vue"],
  "claude-code-agent-harness": ["Claude", "AI Agents"],
  "inno-harness-factory": ["Claude", "AI Agents"],
  "sql-foundations": ["SQL", "Databases"],
  "sql-advanced-querying": ["SQL", "Databases"],
  "sql-performance-and-design": ["SQL", "Databases"],
  "master-ai": ["AI", "LLM"],
  "master-linux": ["Linux", "Shell"],
};

// Courses that used to be seeded and were deliberately removed. Seeding only
// ever adds/updates, so without this a removed seeder file would leave its
// course (and its lessons) in every database that already had it. Deleted by
// slug, children first, inside one transaction; notes keep existing but lose
// their lesson link (lesson_id is nullable).
const RETIRED_COURSE_SLUGS = ["typescript-tooling", "typescript-for-js-programmers"];

async function retireCourses() {
  for (const slug of RETIRED_COURSE_SLUGS) {
    await sequelize.transaction(async (transaction) => {
      const lessonIds = "(SELECT l.id FROM lessons l JOIN courses c ON c.id = l.course_id WHERE c.slug = :slug)";
      const run = (sql: string) => sequelize.query(sql, { replacements: { slug }, transaction });
      await run(`DELETE FROM lesson_embeddings WHERE lesson_id IN ${lessonIds}`);
      await run(`DELETE FROM user_progress WHERE lesson_id IN ${lessonIds}`);
      await run(`UPDATE notes SET lesson_id = NULL WHERE lesson_id IN ${lessonIds}`);
      await run(`DELETE FROM lessons WHERE course_id IN (SELECT id FROM courses WHERE slug = :slug)`);
      await run(`DELETE FROM course_tags WHERE course_id IN (SELECT id FROM courses WHERE slug = :slug)`);
      await run(`DELETE FROM courses WHERE slug = :slug`);
    });
    console.log(`[seed] Retired course (if present): ${slug}`);
  }
}

async function main() {
  await connectDB();
  await syncModels();
  await retireCourses();

  const canEmbed = !!env.openaiApiKey;
  if (!canEmbed) {
    console.warn(
      "[seed] OPENAI_API_KEY not set — will seed courses/lessons but SKIP embedding generation."
    );
  }

  const seedCourses = await loadSeedCourses();

  for (const courseSeed of seedCourses) {
    // Most seeders are finished catalog content and default published; a
    // course can opt into staying a draft via `published: false` (e.g. an
    // admin's own private reference material).
    const published = courseSeed.published ?? true;
    const [course] = await Course.findOrCreate({
      where: { slug: courseSeed.slug },
      defaults: {
        title: courseSeed.title,
        descriptionEn: courseSeed.descriptionEn,
        descriptionTh: courseSeed.descriptionTh ?? null,
        published,
      },
    });
    // Keep title/description in sync on re-runs.
    await course.update({
      title: courseSeed.title,
      descriptionEn: courseSeed.descriptionEn,
      descriptionTh: courseSeed.descriptionTh ?? null,
      published,
    });

    console.log(`[seed] Course: ${course.title}`);

    for (const tagName of COURSE_TAGS[courseSeed.slug] ?? []) {
      const tag = await tagService.findOrCreateByName(tagName);
      await tagService.attachToCourse(course.id, tag.id);
    }

    const labTh = await loadLabTranslations(courseSeed.slug);
    const lessonTh = loadLessonTranslations(courseSeed.slug);

    for (const lessonSeed of courseSeed.lessons) {
      const labs = withThai(lessonSeed.labs, labTh) ?? null;
      const tr = lessonTh[lessonSeed.slug];
      const titleTh = lessonSeed.titleTh ?? tr?.titleTh ?? null;
      const contentTh = lessonSeed.contentTh ?? tr?.contentTh ?? null;
      const sectionTh = lessonSeed.sectionTh ?? tr?.sectionTh ?? null;
      const [lesson] = await Lesson.findOrCreate({
        where: { courseId: course.id, slug: lessonSeed.slug },
        defaults: {
          courseId: course.id,
          titleEn: lessonSeed.titleEn,
          titleTh,
          contentEn: lessonSeed.contentEn,
          contentTh,
          labs,
          sectionEn: lessonSeed.sectionEn ?? null,
          sectionTh,
          order: lessonSeed.order,
        },
      });
      await lesson.update({
        titleEn: lessonSeed.titleEn,
        titleTh,
        contentEn: lessonSeed.contentEn,
        contentTh,
        labs,
        sectionEn: lessonSeed.sectionEn ?? null,
        sectionTh,
        order: lessonSeed.order,
      });

      console.log(`  [seed] Lesson: ${lesson.titleEn}`);

      if (canEmbed) {
        // Re-embed from scratch so re-running the seed doesn't duplicate chunks.
        await sequelize.query("DELETE FROM lesson_embeddings WHERE lesson_id = :id", {
          replacements: { id: lesson.id },
        });
        const count = await embedAndStoreLesson(lesson);
        console.log(`    [seed] Embedded ${count} chunk(s).`);
      }
    }
  }

  console.log("[seed] Done.");
  await sequelize.close();
}

main().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});
