import type { LabTh } from "../seeders/types";
import { part1 } from "./typescript-mastery.part1";
import { part2 } from "./typescript-mastery.part2";

// Thai lab text for the TypeScript Mastery course, keyed by lab id.
const th: Record<string, LabTh> = { ...part1, ...part2 };

export default th;
