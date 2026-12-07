import type { LabTh } from "../seeders/types";
import { part1 } from "./node-js-mastery.part1";
import { part2 } from "./node-js-mastery.part2";
import { part3 } from "./node-js-mastery.part3";

// Thai lab text for the Node.js Mastery course, keyed by lab id.
const th: Record<string, LabTh> = { ...part1, ...part2, ...part3 };

export default th;
