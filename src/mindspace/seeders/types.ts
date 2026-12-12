export interface SeedLesson {
  slug: string;
  titleEn: string;
  /** Thai translation. Optional — lessons without one fall back to English (see Lesson model). */
  titleTh?: string;
  order: number;
  contentEn: string;
  /** Thai translation. Optional — lessons without one fall back to English (see Lesson model). */
  contentTh?: string;
  /**
   * Code Lab exercises (see mindspace-web's CodeLab.vue) — a lesson can
   * carry several. Each `testCode` runs after the learner's `starterCode`
   * in a sandboxed Web Worker; it calls the injected `check(actual,
   * expected, label)` for each assertion. `hint`, if set, costs real
   * points to reveal (see mindspace-web's progress store) — not shown for
   * free. Most lessons have no labs at all.
   */
  labs?: SeedLab[];
  /**
   * Optional sidebar group label (e.g. "The Layer Chain") — only set on
   * courses with a long, undifferentiated lesson list; everything else
   * stays flat in the sidebar, same as before this existed.
   */
  sectionEn?: string;
  sectionTh?: string;
}

/** Thai text for the learner-facing fields of a lab. Every field is optional:
 *  a missing one falls back to the English original in the UI. Code, SQL, test
 *  code and expected values are never translated. Kept in
 *  ../translations/<course-slug>.ts, keyed by lab id, and merged in by seed.ts. */
export interface LabTh {
  title?: string;
  instructions?: string;
  hint?: string;
  explanation?: string;
  /** Same length and order as the lab's English `options`. */
  options?: string[];
}

export interface SeedLab {
  id: string;
  title: string;
  instructions: string;
  starterCode: string;
  /** Code labs only — SQL labs are graded by comparing result tables (see `expected`). */
  testCode?: string;
  hint?: string;
  /** 'sql' labs run in the browser via sql.js against `setupSql`; omitted = TypeScript code lab. */
  kind?: "code" | "sql" | "quiz" | "predict";
  setupSql?: string;
  /** The result table the learner's query must reproduce. */
  expected?: { columns: string[]; rows: unknown[][] };
  /** When false the row order is ignored while grading (no ORDER BY in the target query). */
  orderMatters?: boolean;
  solution?: string;
  /** quiz: multiple-choice — `options`, the index of the right one, and why. */
  options?: string[];
  answerIndex?: number;
  explanation?: string;
  /** predict: code shown to the learner; `expectedOutput` is what real Node printed, one entry per line. */
  snippet?: string;
  expectedOutput?: string[];
  /** Concept difficulty, used to mix a daily practice set (beginner | intermediate | advanced). */
  level?: "beginner" | "intermediate" | "advanced";
  /** Filled in by seed.ts from ../translations/<course-slug>.ts, not written in the seeder. */
  th?: LabTh;
}

export interface SeedCourse {
  slug: string;
  title: string;
  descriptionEn: string;
  /** Thai translation. Optional — courses without one fall back to English (see Course model). */
  descriptionTh?: string;
  /**
   * Defaults to true (published) when omitted — every course seeded here is
   * normally finished catalog content. Set false for a draft only meant for
   * an admin's own reference, not the public catalog (see Course model's
   * `published` column).
   */
  published?: boolean;
  lessons: SeedLesson[];
}
