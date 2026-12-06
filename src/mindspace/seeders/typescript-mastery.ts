import type { SeedCourse } from "./types";

// Generated from authored concept files: every predict-the-output answer is what real Node printed,
// and every code lab was checked (reference solution passes, starter fails) before being written here.
const course: SeedCourse = {
  "slug": "typescript-mastery",
  "title": "TypeScript Mastery",
  "descriptionEn": "From type inference to real-world design: generics, narrowing, type-level programming, classes, modules and strict mode. Beginners can read it front to back; working engineers can drill it with predict-the-output puzzles run on real Node, build-it-yourself labs, and quizzes that feed the daily spaced-repetition practice set.",
  "descriptionTh": "ตั้งแต่ type inference ไปจนถึงการออกแบบใช้งานจริง: generics, narrowing, type-level programming, class, module และ strict mode มือใหม่อ่านตามลำดับได้ คนทำงานจริงใช้ฝึกซ้ำได้ มีโจทย์ทายผลลัพธ์ที่รันบน Node จริง แล็บให้เขียนเอง และควิซที่เข้าตารางฝึกประจำวัน",
  "lessons": [
    {
      "slug": "ts-01-type-inference",
      "titleEn": "Type Inference",
      "order": 1,
      "contentEn": "TypeScript can work out most types by itself. You write less, and the types stay accurate.\n\n```ts\nlet count = 3;               // number\nconst label = 'total';       // 'total'  (a literal type, because const cannot change)\nconst nums = [1, 2, 3];      // number[]\nfunction double(n: number) { return n * 2; }   // return type inferred: number\nconst point = { x: 1, y: 2 };                  // { x: number; y: number }\n```\n\nTwo ideas to remember:\n- **Widening**: a `let` or object property gets the general type (`string`), while a `const` primitive keeps the exact literal type (`'total'`). Use `as const` to keep literals inside objects and arrays.\n- **Contextual typing**: where a value's type is known from its position, parameters are inferred: `[1, 2].map((n) => n * 2)` knows `n` is a `number`.\n\nWhen to write types anyway: **function parameters** (they are never inferred from the body), **public API boundaries and exported return types** (so a refactor cannot silently change them), and **empty collections** (`const items: string[] = []`).\n",
      "labs": [
        {
          "id": "ts-01-type-inference-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Type Inference",
          "instructions": "What type does TypeScript infer for `o.k` in `const o = { k: 'a' };`?",
          "starterCode": "",
          "options": [
            "`'a'`",
            "`string`",
            "`any`",
            "`unknown`"
          ],
          "answerIndex": 1,
          "explanation": "Object properties are mutable, so the literal `'a'` is widened to `string`. Use `{ k: 'a' } as const` to keep the literal type and make the property `readonly`."
        }
      ],
      "sectionEn": "The Basics"
    },
    {
      "slug": "ts-02-type-annotations",
      "titleEn": "Type Annotations",
      "order": 2,
      "contentEn": "An annotation is a type you write yourself after a colon.\n\n```ts\nconst name: string = 'Ann';\nfunction greet(user: string, times = 1): string { /* ... */ }\nconst ids: number[] = [];\nconst pair: [string, number] = ['age', 30];     // tuple\nlet value: string | undefined;                  // may be missing\nfunction fail(msg: string): never { throw new Error(msg); }\n```\n\nSpecial types:\n- **`any`** switches type checking off for that value. It spreads, so avoid it.\n- **`unknown`** is the safe \"I don't know yet\": you must **narrow it** (check it) before using it. Use it for JSON, `catch` variables and anything coming from outside.\n- **`void`** means a function returns nothing useful; **`never`** means it never returns (it throws or loops forever).\n\nStyle rules that scale: annotate **parameters** and **exported return types**, let inference handle locals, mark optional things with `?` or `| undefined`, and turn on `\"strict\": true` so missing annotations are errors instead of silent `any`.\n",
      "labs": [
        {
          "id": "ts-02-type-annotations-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Type Annotations",
          "instructions": "You parse JSON from a request and do not yet know its shape. Which type is the safest to give the result?",
          "starterCode": "",
          "options": [
            "`any`",
            "`unknown`, then narrow or validate it before use",
            "`object`",
            "`never`"
          ],
          "answerIndex": 1,
          "explanation": "`unknown` accepts any value but forbids using it until you have checked it, so mistakes become compile errors. `any` lets you do anything and hides the bugs."
        }
      ],
      "sectionEn": "The Basics"
    },
    {
      "slug": "ts-03-primitive-non-primitive-types",
      "titleEn": "Primitive & Non-Primitive Types",
      "order": 3,
      "contentEn": "**Primitives** are single immutable values, copied when assigned: `string`, `number`, `boolean`, `bigint`, `symbol`, `null`, `undefined`.\n\n**Non-primitives** are objects, **shared by reference**: plain objects, arrays, functions, class instances, `Map`, `Set`, `Date`.\n\n```ts\nlet a = 'x'; let b = a; b += 'y';          // a is still 'x': strings are copied\nconst o1 = { n: 1 }; const o2 = o1; o2.n = 2;   // o1.n is now 2: same object\n```\n\nTyping objects:\n- `object` means \"any non-primitive\". `{}` and `Object` accept almost everything (even `5`), so avoid them.\n- Arrays: `number[]` or `Array<number>`; read-only: `readonly number[]`.\n- **Tuples** fix length and per-position types: `[string, number]`.\n- `null` and `undefined` are real types. With `strictNullChecks` (part of `strict`) they are **not** assignable to `string` unless you say so (`string | null`).\n- `const` stops *reassignment*, not mutation. For immutable data use `readonly` and `Readonly<T>`.\n",
      "labs": [
        {
          "id": "ts-03-primitive-non-primitive-types-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Primitive & Non-Primitive Types",
          "instructions": "`const user = { name: 'Ann' }; const copy = user; copy.name = 'Bo';` What is `user.name`?",
          "starterCode": "",
          "options": [
            "`'Ann'`, because `const` makes it immutable",
            "`'Bo'`, because both variables reference the same object",
            "`undefined`",
            "A TypeScript error"
          ],
          "answerIndex": 1,
          "explanation": "Objects are assigned by reference, and `const` only prevents rebinding the variable. Copy with `{ ...user }` when you need an independent object."
        },
        {
          "id": "ts-03-primitive-non-primitive-types-predict",
          "kind": "predict",
          "level": "beginner",
          "title": "Predict: Primitive & Non-Primitive Types",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "let s1 = 'a';\nlet s2 = s1;\ns2 += 'b';\nconst o1 = { n: 1 };\nconst o2 = o1;\no2.n = 2;\nconsole.log(s1, s2, o1.n);\nconsole.log(typeof 1n, typeof Symbol(), typeof undefined, typeof {});",
          "expectedOutput": [
            "a ab 2",
            "bigint symbol undefined object"
          ],
          "explanation": "Strings are primitives, so s2 is an independent copy. Objects are references, so changing o2 changes o1. typeof reports bigint, symbol, undefined and object."
        }
      ],
      "sectionEn": "The Basics"
    },
    {
      "slug": "ts-04-interfaces-type-aliases",
      "titleEn": "Interfaces & Type Aliases",
      "order": 4,
      "contentEn": "Both name an object shape.\n\n```ts\ninterface User { id: number; name: string; email?: string }\ntype Point = { x: number; y: number };\n```\n\n| | `interface` | `type` |\n|---|---|---|\n| Object shapes | yes | yes |\n| Unions, tuples, primitives, mapped/conditional types | no | **yes** |\n| Extending | `interface B extends A` | intersection `A & { ... }` |\n| Redeclare the same name | **merges** (declaration merging) | error |\n| `implements` in a class | yes | yes (object types) |\n\nPractical rules:\n- Use `interface` for **object shapes that other code extends or implements** (public APIs, classes). Error messages and merging work nicely.\n- Use `type` for **unions, intersections, tuples, mapped and conditional types**.\n- Pick one convention per codebase and stay consistent.\n- Declaration merging lets libraries be augmented: add a property to an existing interface such as `Express.Request` in your own `.d.ts` file.\n",
      "labs": [
        {
          "id": "ts-04-interfaces-type-aliases-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Interfaces & Type Aliases",
          "instructions": "Which statement is true?",
          "starterCode": "",
          "options": [
            "A `type` alias can be declared twice and the declarations merge",
            "Two `interface` declarations with the same name merge into one",
            "An `interface` can describe a union type",
            "`interface` and `type` are identical in every way"
          ],
          "answerIndex": 1,
          "explanation": "Declaration merging is unique to interfaces. Type aliases cannot be redeclared, but they can express unions and other forms that interfaces cannot."
        }
      ],
      "sectionEn": "Shaping Types"
    },
    {
      "slug": "ts-05-union-intersection-types",
      "titleEn": "Union & Intersection Types",
      "order": 5,
      "contentEn": "A **union** `A | B` is \"one of these\". An **intersection** `A & B` is \"all of these at once\".\n\n```ts\ntype Id = string | number;\ntype Admin = User & { permissions: string[] };      // has everything from both\n```\n\nRules that surprise people:\n- On a union you can only use members **common to all** options until you narrow. `string | number` has `.toString()`, but not `.toUpperCase()`.\n- Intersecting incompatible primitives gives `never`: `string & number` is `never`.\n- A distribution rule: `(A | B) & C` equals `(A & C) | (B & C)`, so `(string | number) & string` simplifies to `string`.\n- Unions of object types are best combined with a **tag property** (a discriminated union) so narrowing is easy.\n- Intersecting two object types with the same property but different types makes that property `never`, a common source of confusing errors.\n\nPrefer small unions of literals over `string`: `'asc' | 'desc'` rejects typos at compile time.\n",
      "labs": [
        {
          "id": "ts-05-union-intersection-types-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: Union & Intersection Types",
          "instructions": "What is `(string | number) & string`?",
          "starterCode": "",
          "options": [
            "`string | number`",
            "`string`",
            "`number`",
            "`never`"
          ],
          "answerIndex": 1,
          "explanation": "The intersection distributes: `(string & string) | (number & string)`. The first part is `string`, the second is `never` (and disappears), so the result is `string`."
        }
      ],
      "sectionEn": "Shaping Types"
    },
    {
      "slug": "ts-06-type-narrowing",
      "titleEn": "Type Narrowing",
      "order": 6,
      "contentEn": "Narrowing is how TypeScript turns a wide type (`string | number | null`) into a precise one inside a branch, using **control flow analysis**.\n\n```ts\nfunction describe(x: string | number | null) {\n  if (x === null) return 'null';                 // equality\n  if (typeof x === 'string') return x.length;    // typeof\n  return x.toFixed(1);                           // here x is number\n}\n```\n\nWays to narrow:\n- `typeof x === 'string'` (primitives), `instanceof` (classes), `Array.isArray(x)`\n- Equality and truthiness: `x === null`, `if (x)` (careful: `0` and `''` are falsy)\n- The `in` operator: `'swim' in animal`\n- A **discriminant** property: `if (shape.kind === 'circle')`\n- **Custom type guards**: `x is User` (next lesson)\n\nPitfalls:\n- `typeof null` is `'object'`, so check `null` first.\n- Narrowing is lost across callbacks and after reassignment if TypeScript cannot prove the value is unchanged.\n- Early returns narrow the rest of the function: `if (!user) return;` then `user` is defined below.\n",
      "labs": [
        {
          "id": "ts-06-type-narrowing-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Type Narrowing",
          "instructions": "Why does `if (typeof value === 'object') value.length` still error when `value` is `string[] | null`?",
          "starterCode": "",
          "options": [
            "`typeof` does not work with arrays",
            "`typeof null` is `'object'`, so the branch still includes `null`",
            "Arrays have no `length` property",
            "Narrowing never works on unions"
          ],
          "answerIndex": 1,
          "explanation": "The branch type is `string[] | null`. Check `value !== null` (or use `Array.isArray(value)`) to rule out `null`."
        },
        {
          "id": "ts-06-type-narrowing-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Type Narrowing",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "function describe(x: string | number | null) {\n  if (x === null) return 'null';\n  if (typeof x === 'string') return 'string:' + x.length;\n  return 'number:' + x.toFixed(1);\n}\nconsole.log(describe(null), describe('abc'), describe(2));\nconsole.log(typeof null, typeof [], Array.isArray([]));",
          "expectedOutput": [
            "null string:3 number:2.0",
            "object object true"
          ],
          "explanation": "Narrowing runs as ordinary JavaScript. The notable detail is that typeof null and typeof [] are both 'object', which is why Array.isArray and explicit null checks exist."
        }
      ],
      "sectionEn": "Shaping Types"
    },
    {
      "slug": "ts-07-type-guards",
      "titleEn": "Type Guards",
      "order": 7,
      "contentEn": "A **type guard** is a function that tells the compiler how to narrow.\n\n```ts\ninterface User { id: number; name: string }\n\nfunction isUser(x: unknown): x is User {          // \"x is User\" is the type predicate\n  return typeof x === 'object' && x !== null\n      && typeof (x as any).id === 'number' && typeof (x as any).name === 'string';\n}\n\nfunction assertUser(x: unknown): asserts x is User {   // throws instead of returning false\n  if (!isUser(x)) throw new Error('Not a user');\n}\n```\n\nImportant truth: **the compiler trusts your predicate**. If the check is wrong, the types lie and nothing warns you. Test your guards, and for real input use a schema validator (Zod, Valibot) that derives guard and type together.\n\nBuilt-in guards: `typeof`, `instanceof`, `in`, `Array.isArray`. Use `unknown` for data from the outside, then narrow with guards at the boundary and pass typed values inward.\n",
      "labs": [
        {
          "id": "ts-07-type-guards-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Type Guards",
          "instructions": "A guard `function isUser(x: unknown): x is User { return true; }` is used on API data. What is the consequence?",
          "starterCode": "",
          "options": [
            "A compile error, because it always returns true",
            "TypeScript treats every value as a `User`, so wrong data flows through with no warning",
            "A runtime error is thrown automatically",
            "The value becomes `never`"
          ],
          "answerIndex": 1,
          "explanation": "A type predicate is an assertion by the author. The compiler cannot verify the body matches the claim, so an incorrect guard silently breaks type safety."
        },
        {
          "id": "ts-07-type-guards-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Write a type guard",
          "instructions": "Write `isUser(x: unknown): x is User` for `interface User { id: number; name: string }`. It must return `true` only for non-null objects whose `id` is a number and whose `name` is a string. It must never throw, whatever it receives.",
          "starterCode": "interface User { id: number; name: string }\nfunction isUser(x: unknown): x is User {\n  return true;\n}\n",
          "testCode": "check(isUser({ id: 1, name: 'Ann' }), true, 'accepts a valid user');\ncheck(isUser({ id: '1', name: 'Ann' }), false, 'rejects a string id');\ncheck(isUser({ id: 1 }), false, 'rejects a missing name');\ncheck(isUser(null), false, 'rejects null without throwing');\ncheck(isUser('Ann'), false, 'rejects primitives');\ncheck(isUser({ id: 1, name: 'Ann', extra: true }), true, 'extra properties are fine');\n",
          "hint": "Check `typeof x === 'object' && x !== null` first, then read `id` and `name` through a cast to `{ id?: unknown; name?: unknown }` and test their `typeof`.",
          "solution": "interface User { id: number; name: string }\nfunction isUser(x: unknown): x is User {\n  return (\n    typeof x === 'object' &&\n    x !== null &&\n    typeof (x as { id?: unknown }).id === 'number' &&\n    typeof (x as { name?: unknown }).name === 'string'\n  );\n}"
        }
      ],
      "sectionEn": "Shaping Types"
    },
    {
      "slug": "ts-08-type-assertions",
      "titleEn": "Type Assertions",
      "order": 8,
      "contentEn": "An assertion tells the compiler \"trust me, I know the type\". It changes **nothing at runtime**.\n\n```ts\nconst input = document.getElementById('email') as HTMLInputElement;   // as\nconst n = maybeNumber!;                                               // non-null assertion\nconst config = { retries: 3 } satisfies Config;                       // checks, keeps the exact type\nconst dirs = ['up', 'down'] as const;                                 // const assertion → readonly tuple of literals\n```\n\nHazards:\n- `JSON.parse(text) as User` compiles, yet the data may be anything. The assertion does not validate or convert.\n- `x as unknown as T` bypasses all checking. Treat it as a code smell.\n- `!` removes `null | undefined` from the type without checking. If you are wrong you get a runtime `TypeError`.\n\nPrefer, in order: **let inference work**, **narrow with a guard or check**, **`satisfies`** (verify without widening), and only then `as`. Assertions belong at boundaries you truly control, such as DOM lookups after you know the markup.\n",
      "labs": [
        {
          "id": "ts-08-type-assertions-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Type Assertions",
          "instructions": "`const user = JSON.parse(body) as User;` What does the `as User` do at runtime?",
          "starterCode": "",
          "options": [
            "Validates that `body` matches `User`",
            "Converts missing fields to defaults",
            "Nothing: it only changes the compile-time type",
            "Throws if a property is missing"
          ],
          "answerIndex": 2,
          "explanation": "Type assertions are erased during compilation. Validate untrusted data with a runtime check or schema instead."
        },
        {
          "id": "ts-08-type-assertions-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Type Assertions",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "const v = JSON.parse('{\"n\":\"5\"}') as { n: number };\nconsole.log(typeof v.n, v.n + 1);",
          "expectedOutput": [
            "string 51"
          ],
          "explanation": "The assertion claims n is a number, but at runtime it is still the string '5', so adding 1 concatenates. The compiler was told something the data does not guarantee."
        }
      ],
      "sectionEn": "Shaping Types"
    },
    {
      "slug": "ts-09-generics",
      "titleEn": "Generics",
      "order": 9,
      "contentEn": "Generics let one function or type work for many types **while keeping the connection between them**. Think of a type parameter as a variable for a type.\n\n```ts\nfunction first<T>(items: T[]): T | undefined { return items[0]; }\nfirst([1, 2, 3]);        // T inferred as number  → number | undefined\nfirst(['a', 'b']);       // T inferred as string\n\ninterface Box<T> { value: T }\ntype Pair<A, B> = [A, B];\nclass Stack<T> { private items: T[] = []; push(x: T) { this.items.push(x); } }\n```\n\nWhy not `any`? `function first(items: any[]): any` loses the relationship: the result type no longer follows the input. Generics keep it.\n\nTips:\n- Let TypeScript **infer** the argument; pass it explicitly only when it cannot (`new Map<string, number>()`).\n- Use a type parameter only when it appears **at least twice** (input and output, or two inputs). If it appears once, you may not need a generic.\n- Give defaults when helpful: `interface Result<T = unknown> {}`.\n- Name them `T`, `K`, `V`, or something descriptive such as `TItem` in complex signatures.\n",
      "labs": [
        {
          "id": "ts-09-generics-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Generics",
          "instructions": "Why is `function wrap<T>(x: T): T[]` better than `function wrap(x: any): any[]`?",
          "starterCode": "",
          "options": [
            "It runs faster",
            "The result type follows the input: `wrap('a')` is `string[]`, not `any[]`",
            "It prevents the function from being called with numbers",
            "Generics are required for arrays"
          ],
          "answerIndex": 1,
          "explanation": "A type parameter links input and output, so callers keep full type information. `any` severs that link."
        },
        {
          "id": "ts-09-generics-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Write a generic groupBy",
          "instructions": "Write `groupBy<T, K extends PropertyKey>(items: T[], key: (item: T) => K): Record<K, T[]>`. It returns an object that maps each key (the result of `key(item)`) to the array of items having that key, in their original order. Keys appear in order of first use.",
          "starterCode": "function groupBy<T, K extends PropertyKey>(items: T[], key: (item: T) => K): Record<K, T[]> {\n  return {} as Record<K, T[]>;\n}\n",
          "testCode": "check(groupBy([1, 2, 3, 4, 5], (n) => (n % 2 ? 'odd' : 'even')), { odd: [1, 3, 5], even: [2, 4] }, 'groups numbers by parity');\ncheck(groupBy(['a', 'bb', 'cc', 'd'], (s) => s.length), { 1: ['a', 'd'], 2: ['bb', 'cc'] }, 'groups strings by length');\ncheck(groupBy([], (x) => String(x)), {}, 'empty input gives an empty object');\n",
          "hint": "Start with an empty object. For each item compute `k = key(item)`, create the array if missing (`out[k] ??= []`), and push the item.",
          "solution": "function groupBy<T, K extends PropertyKey>(items: T[], key: (item: T) => K): Record<K, T[]> {\n  const out = {} as Record<K, T[]>;\n  for (const item of items) {\n    const k = key(item);\n    (out[k] ??= []).push(item);\n  }\n  return out;\n}"
        }
      ],
      "sectionEn": "Generics"
    },
    {
      "slug": "ts-10-generic-constraints",
      "titleEn": "Generic Constraints",
      "order": 10,
      "contentEn": "`T extends Something` limits what a type parameter may be, so you can safely use its members.\n\n```ts\nfunction longest<T extends { length: number }>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;          // OK: T is guaranteed to have .length\n}\nlongest('ab', 'abc');       // works on strings\nlongest([1], [1, 2, 3]);    // and arrays\n// longest(1, 2);           // error: number has no length\n```\n\nThe most useful constraint is **`K extends keyof T`**: a key that really exists on the object, with the exact value type.\n\n```ts\nfunction getProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }\nconst user = { id: 1, name: 'Ann' };\ngetProp(user, 'name');     // string\n// getProp(user, 'nme');   // error: not a key of user\n```\n\nYou can also constrain one parameter by another (`U extends T`), give a constrained default (`T extends object = {}`), and use `extends` with a union to restrict to a set of literals.\n",
      "labs": [
        {
          "id": "ts-10-generic-constraints-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Generic Constraints",
          "instructions": "What does `K extends keyof T` guarantee in `getProp<T, K extends keyof T>(obj: T, key: K): T[K]`?",
          "starterCode": "",
          "options": [
            "`key` can be any string",
            "`key` must be an existing property name of `obj`, and the return type is that property's exact type",
            "`T` must be an array",
            "The function can only be called with literals"
          ],
          "answerIndex": 1,
          "explanation": "`keyof T` is the union of T's property names. Constraining K to it rejects typos, and `T[K]` gives the precise result type."
        },
        {
          "id": "ts-10-generic-constraints-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Typed pluck and sortBy",
          "instructions": "Write two generic helpers:\n\n- `pluck<T, K extends keyof T>(items: T[], key: K): T[K][]` returns the value of `key` from each item.\n- `sortBy<T, K extends keyof T>(items: T[], key: K): T[]` returns a **new** array sorted ascending by `items[i][key]` (compare with `<` and `>`); it must not modify the input.",
          "starterCode": "function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {\n  return [];\n}\nfunction sortBy<T, K extends keyof T>(items: T[], key: K): T[] {\n  return items;\n}\n",
          "testCode": "const people = [{ name: 'Cy', age: 40 }, { name: 'Ann', age: 25 }, { name: 'Bo', age: 31 }];\ncheck(pluck(people, 'name'), ['Cy', 'Ann', 'Bo'], 'pluck returns the property values');\ncheck(sortBy(people, 'age').map((p) => p.name), ['Ann', 'Bo', 'Cy'], 'sortBy orders by the key');\ncheck(sortBy(people, 'name').map((p) => p.age), [25, 31, 40], 'works for string keys too');\ncheck(people.map((p) => p.name), ['Cy', 'Ann', 'Bo'], 'the input array is not modified');\n",
          "hint": "`pluck` is a `map` returning `item[key]`. For `sortBy` copy the array first (`[...items]`), then `sort` with a comparator that returns -1, 1 or 0.",
          "solution": "function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {\n  return items.map((item) => item[key]);\n}\nfunction sortBy<T, K extends keyof T>(items: T[], key: K): T[] {\n  return [...items].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));\n}"
        }
      ],
      "sectionEn": "Generics"
    },
    {
      "slug": "ts-11-conditional-types",
      "titleEn": "Conditional Types",
      "order": 11,
      "contentEn": "A conditional type chooses a type with the form `T extends U ? X : Y`, like a ternary for types.\n\n```ts\ntype IsString<T> = T extends string ? true : false;\ntype A = IsString<'x'>;     // true\ntype B = IsString<42>;      // false\n\ntype NonNullable<T> = T extends null | undefined ? never : T;   // built-in, simplified\ntype ElementType<T> = T extends readonly (infer E)[] ? E : T;   // see the infer lesson\n```\n\n**Distribution**: when `T` is a *naked type parameter* and you pass a **union**, the condition is applied to each member separately and the results are unioned.\n\n```ts\ntype ToArray<T> = T extends unknown ? T[] : never;\ntype R = ToArray<string | number>;      // string[] | number[]   (not (string | number)[])\n```\n\nTo stop distribution, wrap both sides in a tuple: `[T] extends [unknown] ? T[] : never` gives `(string | number)[]`.\n\n`never` is the empty union, so a distributive conditional over `never` returns `never`. That is why `Exclude<T, U>` and `Extract<T, U>` work: they filter union members by mapping unwanted ones to `never`.\n",
      "labs": [
        {
          "id": "ts-11-conditional-types-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Conditional Types",
          "instructions": "Given `type ToArray<T> = T extends unknown ? T[] : never;`, what is `ToArray<string | number>`?",
          "starterCode": "",
          "options": [
            "`(string | number)[]`",
            "`string[] | number[]`",
            "`never`",
            "`unknown[]`"
          ],
          "answerIndex": 1,
          "explanation": "`T` is a naked type parameter, so the conditional distributes over each union member: `string[]` for string and `number[]` for number, then unions the results."
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-12-mapped-types",
      "titleEn": "Mapped Types",
      "order": 12,
      "contentEn": "A mapped type builds a new object type by looping over keys: `{ [K in Keys]: ValueType }`.\n\n```ts\ntype Flags<T> = { [K in keyof T]: boolean };                 // same keys, all boolean\ntype Mutable<T> = { -readonly [K in keyof T]: T[K] };        // remove readonly\ntype Required2<T> = { [K in keyof T]-?: T[K] };              // remove optional (this is Required<T>)\ntype Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };   // rename keys with `as`\n```\n\nKey facts:\n- `keyof T` is the usual source of keys, and mapping over it is called a **homomorphic** mapped type: it **preserves** `readonly` and `?` modifiers from `T`.\n- The modifiers `+`/`-` before `readonly` or `?` add or remove them.\n- **Key remapping** with `as` can rename keys, or drop them by remapping to `never`: `[K in keyof T as K extends 'password' ? never : K]`.\n- Many built-ins are mapped types: `Partial`, `Required`, `Readonly`, `Pick`, `Record`.\n\nMapped types shine for deriving related shapes from one source of truth: form state from a model, an event map from a list of names, a DTO without sensitive fields.\n",
      "labs": [
        {
          "id": "ts-12-mapped-types-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Mapped Types",
          "instructions": "What does the `-?` modifier do in `{ [K in keyof T]-?: T[K] }`?",
          "starterCode": "",
          "options": [
            "Makes every property optional",
            "Removes the optional modifier so every property becomes required",
            "Deletes the keys from the type",
            "Makes every property read-only"
          ],
          "answerIndex": 1,
          "explanation": "`-?` strips optionality (and the `undefined` it implies). It is how `Required<T>` is defined."
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-13-utility-types",
      "titleEn": "Utility Types",
      "order": 13,
      "contentEn": "TypeScript ships generic helpers for the most common transformations:\n\n| Utility | Result |\n|---|---|\n| `Partial<T>` / `Required<T>` | all properties optional / required |\n| `Readonly<T>` | all properties `readonly` |\n| `Pick<T, K>` / `Omit<T, K>` | keep only / drop the keys `K` |\n| `Record<K, V>` | object with keys `K` and values `V` |\n| `Exclude<U, X>` / `Extract<U, X>` | remove / keep union members assignable to `X` |\n| `NonNullable<T>` | remove `null` and `undefined` |\n| `ReturnType<F>` / `Parameters<F>` | a function's return type / tuple of parameter types |\n| `Awaited<T>` | the type after `await` (unwraps nested promises) |\n| `InstanceType<C>` | the instance type of a class constructor |\n\n```ts\ntype UserPatch  = Partial<Omit<User, 'id'>>;          // update payload: anything except id, all optional\ntype PublicUser = Omit<User, 'passwordHash'>;\ntype Role       = 'admin' | 'user' | 'guest';\ntype Perms      = Record<Role, string[]>;             // must list every role\ntype Fn = typeof createUser;                          // value → type\ntype Created = Awaited<ReturnType<Fn>>;               // if createUser is async\n```\n\nCompose them instead of writing the same shape twice, but stop when the type becomes harder to read than the object.\n",
      "labs": [
        {
          "id": "ts-13-utility-types-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Utility Types",
          "instructions": "You need the type of an update payload: all fields of `User` except `id`, each optional. Which is right?",
          "starterCode": "",
          "options": [
            "`Omit<Partial<User>, 'id'>` only, because order is important",
            "`Partial<Omit<User, 'id'>>`",
            "`Pick<User, 'id'>`",
            "`Required<User>`"
          ],
          "answerIndex": 1,
          "explanation": "Drop `id` first with `Omit`, then make the remaining properties optional with `Partial`. (`Omit<Partial<User>, 'id'>` gives the same result here, but the explicit order reads as the intent.)"
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-14-keyof-typeof-in",
      "titleEn": "keyof, typeof & in",
      "order": 14,
      "contentEn": "Three small operators that appear everywhere in advanced types:\n\n- **`keyof T`**: the union of T's property names. `keyof { a: 1; b: 2 }` is `'a' | 'b'`.\n- **`typeof value`** in a *type position*: take the type of an existing value. (In an expression, `typeof` is the runtime operator.)\n- **`in`**: in a *mapped type* it loops over keys (`[K in keyof T]`); in an *expression* it checks whether a property exists and narrows.\n\n```ts\nconst ROLES = { admin: 1, user: 2 } as const;\ntype Role = keyof typeof ROLES;                 // 'admin' | 'user'   (note the order: typeof first, then keyof)\ntype RoleValue = (typeof ROLES)[Role];          // 1 | 2             (indexed access: T[K])\n\nfunction area(s: Circle | Square) {\n  if ('radius' in s) return Math.PI * s.radius ** 2;   // narrows to Circle\n  return s.side ** 2;\n}\n```\n\nA single `as const` object can be the source of truth for both the runtime values and the types, so they cannot drift apart.\n",
      "labs": [
        {
          "id": "ts-14-keyof-typeof-in-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: keyof, typeof & in",
          "instructions": "Given `const ROLES = { admin: 1, user: 2 } as const;`, how do you get the union `'admin' | 'user'`?",
          "starterCode": "",
          "options": [
            "`typeof keyof ROLES`",
            "`keyof typeof ROLES`",
            "`ROLES[keyof]`",
            "`in ROLES`"
          ],
          "answerIndex": 1,
          "explanation": "`typeof ROLES` first turns the value into its type, then `keyof` extracts the property names of that type."
        },
        {
          "id": "ts-14-keyof-typeof-in-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Write a typed pick",
          "instructions": "Write `pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>`. It returns a **new** object that contains only the listed keys that exist on `obj` (own or inherited, use the `in` operator). Keys that are not present are skipped. The input object must not be changed.",
          "starterCode": "function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {\n  return obj as Pick<T, K>;\n}\n",
          "testCode": "const src = { a: 1, b: 2, c: 3 };\ncheck(pick(src, ['a', 'c']), { a: 1, c: 3 }, 'keeps only the requested keys');\ncheck(pick(src, ['b', 'zzz' as any]), { b: 2 }, 'skips keys that are not present');\ncheck(pick(src, []), {}, 'no keys gives an empty object');\ncheck(src, { a: 1, b: 2, c: 3 }, 'does not modify the input');\ncheck(pick(src, ['a']) !== src, true, 'returns a new object');\n",
          "hint": "Create an empty object, loop over `keys`, and copy `obj[key]` when `key in obj`.",
          "solution": "function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {\n  const out = {} as Pick<T, K>;\n  for (const key of keys) {\n    if (key in obj) out[key] = obj[key];\n  }\n  return out;\n}"
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-15-the-infer-keyword",
      "titleEn": "The infer Keyword",
      "order": 15,
      "contentEn": "`infer` lets a conditional type **capture** a piece of a type and name it, so you can pull types out of other types.\n\n```ts\ntype ReturnOf<F> = F extends (...args: any[]) => infer R ? R : never;\ntype A = ReturnOf<() => string>;                       // string\n\ntype ElementOf<T> = T extends (infer U)[] ? U : never;\ntype B = ElementOf<number[]>;                          // number\n\ntype Unwrap<T> = T extends Promise<infer U> ? Unwrap<U> : T;     // recursive\ntype C = Unwrap<Promise<Promise<boolean>>>;            // boolean\n\ntype FirstArg<F> = F extends (first: infer A, ...rest: any[]) => any ? A : never;\n```\n\nHow to read it: \"if `T` matches this pattern, give me what sat in the `infer` slot, otherwise `never`\".\n\nDetails:\n- `infer` only works in the `extends` clause of a conditional type.\n- If a variable is inferred in several positions: covariant positions produce a **union**, contravariant ones an **intersection**.\n- `ReturnType`, `Parameters`, `Awaited` and `InstanceType` are all built with `infer`.\n- Combine with template literals to parse strings: ``T extends `${infer Head}/${infer Rest}` ``.\n",
      "labs": [
        {
          "id": "ts-15-the-infer-keyword-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: The infer Keyword",
          "instructions": "Given `type Elem<T> = T extends (infer U)[] ? U : never;`, what is `Elem<number[][]>`?",
          "starterCode": "",
          "options": [
            "`number`",
            "`number[]`",
            "`never`",
            "`number[][]`"
          ],
          "answerIndex": 1,
          "explanation": "Matching `number[][]` against `U[]` captures one level, so `U` is `number[]`. Apply `Elem` again to get `number`."
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-16-template-literal-types",
      "titleEn": "Template Literal Types",
      "order": 16,
      "contentEn": "Template literal types build **string types** from other string types, using the same backtick syntax as template strings.\n\n```ts\ntype Event = 'click' | 'focus';\ntype Handler = `on${Capitalize<Event>}`;          // 'onClick' | 'onFocus'\n\ntype Size = 'sm' | 'lg';\ntype Color = 'red' | 'blue';\ntype ClassName = `${Size}-${Color}`;              // 'sm-red' | 'sm-blue' | 'lg-red' | 'lg-blue'   (cross product)\n\ntype Route = `/users/${number}`;                  // '/users/42' is OK, '/users/abc' is an error\n```\n\nBuilt-in helpers: `Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, `Uncapitalize<S>`.\n\nWith `infer` you can **parse** strings at the type level:\n\n```ts\ntype Params<P> = P extends `${string}:${infer Name}/${infer Rest}` ? Name | Params<`/${Rest}`>\n               : P extends `${string}:${infer Name}` ? Name : never;\ntype P = Params<'/users/:id/posts/:postId'>;      // 'id' | 'postId'\n```\n\nGreat uses: typed event names (`on${Capitalize<K>}`), CSS class and route builders, key remapping in mapped types. Keep the unions small: the cross product grows quickly.\n",
      "labs": [
        {
          "id": "ts-16-template-literal-types-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Template Literal Types",
          "instructions": "What is the type `on${Capitalize<'click' | 'focus'>}` (a template literal type)?",
          "starterCode": "",
          "options": [
            "`'onclick' | 'onfocus'`",
            "`'onClick' | 'onFocus'`",
            "`string`",
            "`'on' | 'Click' | 'Focus'`"
          ],
          "answerIndex": 1,
          "explanation": "`Capitalize` upper-cases the first letter of each union member, and the template literal distributes over the union, producing one string type per member."
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-17-recursive-types",
      "titleEn": "Recursive Types",
      "order": 17,
      "contentEn": "A type can refer to itself. That is how you describe trees, nested JSON and deeply nested transformations.\n\n```ts\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };\n\ntype DeepReadonly<T> =\n  T extends (infer U)[] ? ReadonlyArray<DeepReadonly<U>>\n  : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> }\n  : T;\n\ninterface TreeNode<T> { value: T; children: TreeNode<T>[] }\n```\n\nThings to know:\n- Recursion needs a **base case** (here: primitives fall through to `T`).\n- The compiler limits recursion depth (around 50 levels for most recursive conditional types, up to about 1000 for tail-recursive forms). Very deep type-level computation slows the editor and can fail with \"excessively deep\".\n- Functions and class instances are objects too: `DeepReadonly` would map over their properties, so special-case functions if that matters.\n- Recursive types describe the type only. At runtime you still need a recursive function (for example `deepFreeze`) to actually freeze the data.\n",
      "labs": [
        {
          "id": "ts-17-recursive-types-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Recursive Types",
          "instructions": "What is the most common reason a recursive conditional type reports \"Type instantiation is excessively deep\"?",
          "starterCode": "",
          "options": [
            "The type uses `infer`",
            "The recursion has no base case or goes deeper than the compiler's recursion limit",
            "Recursive types are not allowed in interfaces",
            "The type was declared with `type` instead of `interface`"
          ],
          "answerIndex": 1,
          "explanation": "Each recursive step costs the compiler an instantiation, and the depth is capped. A missing base case, or a very large input, hits the cap."
        },
        {
          "id": "ts-17-recursive-types-lab",
          "kind": "code",
          "level": "advanced",
          "title": "Write deepFreeze",
          "instructions": "Write `deepFreeze<T>(value: T): DeepReadonly<T>` (the `DeepReadonly` type is given). It freezes `value` and every nested object and array with `Object.freeze`, and returns the same reference. Primitives are returned as they are. It must not loop forever on circular references.",
          "starterCode": "type DeepReadonly<T> = T extends (infer U)[]\n  ? ReadonlyArray<DeepReadonly<U>>\n  : T extends object\n    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }\n    : T;\n\nfunction deepFreeze<T>(value: T): DeepReadonly<T> {\n  return value as DeepReadonly<T>;\n}\n",
          "testCode": "const data = { name: 'x', inner: { n: 1 }, list: [{ id: 1 }] };\nconst frozen = deepFreeze(data);\ncheck(frozen === data, true, 'returns the same reference');\ncheck([Object.isFrozen(data), Object.isFrozen(data.inner), Object.isFrozen(data.list), Object.isFrozen(data.list[0])], [true, true, true, true], 'freezes every nested level');\ncheck(deepFreeze(5), 5, 'primitives are returned unchanged');\nconst loop: any = { name: 'loop' };\nloop.self = loop;\ndeepFreeze(loop);\ncheck(Object.isFrozen(loop), true, 'handles circular references');\n",
          "hint": "Freeze the object first, then loop over `Object.values(...)` and recurse. Skipping already-frozen objects both avoids repeated work and stops infinite recursion on cycles.",
          "solution": "type DeepReadonly<T> = T extends (infer U)[]\n  ? ReadonlyArray<DeepReadonly<U>>\n  : T extends object\n    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }\n    : T;\n\nfunction deepFreeze<T>(value: T): DeepReadonly<T> {\n  if (value && typeof value === 'object' && !Object.isFrozen(value)) {\n    Object.freeze(value);\n    for (const inner of Object.values(value as object)) deepFreeze(inner);\n  }\n  return value as DeepReadonly<T>;\n}"
        }
      ],
      "sectionEn": "Type-Level Programming"
    },
    {
      "slug": "ts-18-discriminated-unions",
      "titleEn": "Discriminated Unions",
      "order": 18,
      "contentEn": "A discriminated union is a union of object types that share one **literal \"tag\" property**. Checking the tag narrows the whole object.\n\n```ts\ntype Shape =\n  | { kind: 'circle'; r: number }\n  | { kind: 'rect'; w: number; h: number };\n\nfunction area(s: Shape): number {\n  switch (s.kind) {\n    case 'circle': return Math.PI * s.r ** 2;     // s is the circle here\n    case 'rect':   return s.w * s.h;              // s is the rect here\n    default:       return assertNever(s);         // s is `never` if every case is handled\n  }\n}\nfunction assertNever(x: never): never { throw new Error('Unexpected: ' + JSON.stringify(x)); }\n```\n\nThe `never` trick makes the switch **exhaustive**: add `{ kind: 'triangle' }` to the union and every unhandled `switch` stops compiling, pointing at the code to update.\n\nTypical uses: UI/loading state (`idle | loading | success | error`), API results, events and commands, state machines. They model \"impossible states are unrepresentable\": a `loading` state simply has no `data` field to misuse.\n\nUse a string-literal tag (`kind`, `type`, `status`). Avoid optional flags such as `{ loading: boolean; data?: T; error?: E }`, which allow contradictory combinations.\n",
      "labs": [
        {
          "id": "ts-18-discriminated-unions-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Discriminated Unions",
          "instructions": "What is the purpose of `default: return assertNever(s)` in a switch over a discriminated union?",
          "starterCode": "",
          "options": [
            "It handles unknown runtime values by returning zero",
            "It makes the compiler error if a new union member is added but a case is missing",
            "It speeds up the switch",
            "It is required by the language"
          ],
          "answerIndex": 1,
          "explanation": "When every case is handled, `s` has type `never` in `default`. A forgotten member keeps a real type there, which is not assignable to `never`, so you get a compile error."
        },
        {
          "id": "ts-18-discriminated-unions-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Exhaustive area()",
          "instructions": "Implement `area(shape: Shape): number` (the `Shape` union and `assertNever` are provided). Circle: `Math.PI * r ** 2` rounded to 2 decimals (`Math.round(x * 100) / 100`). Rect: `w * h`. Square: `side ** 2`. Use an exhaustive `switch` whose `default` calls `assertNever`, so an unknown kind at runtime throws.",
          "starterCode": "type Shape =\n  | { kind: 'circle'; r: number }\n  | { kind: 'rect'; w: number; h: number }\n  | { kind: 'square'; side: number };\n\nfunction assertNever(x: never): never {\n  throw new Error('Unexpected: ' + JSON.stringify(x));\n}\n\nfunction area(shape: Shape): number {\n  return 0;\n}\n",
          "testCode": "check(area({ kind: 'circle', r: 1 }), 3.14, 'circle');\ncheck(area({ kind: 'rect', w: 2, h: 3 }), 6, 'rect');\ncheck(area({ kind: 'square', side: 4 }), 16, 'square');\nlet message = '';\ntry { area({ kind: 'triangle' } as any); } catch (e) { message = (e as Error).message; }\ncheck(message, 'Unexpected: {\"kind\":\"triangle\"}', 'unknown kinds throw through assertNever');\n",
          "hint": "`switch (shape.kind)` with one case per member. In the `default` branch call `return assertNever(shape)`.",
          "solution": "type Shape =\n  | { kind: 'circle'; r: number }\n  | { kind: 'rect'; w: number; h: number }\n  | { kind: 'square'; side: number };\n\nfunction assertNever(x: never): never {\n  throw new Error('Unexpected: ' + JSON.stringify(x));\n}\n\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case 'circle':\n      return Math.round(Math.PI * shape.r ** 2 * 100) / 100;\n    case 'rect':\n      return shape.w * shape.h;\n    case 'square':\n      return shape.side ** 2;\n    default:\n      return assertNever(shape);\n  }\n}"
        }
      ],
      "sectionEn": "Functions & Compatibility"
    },
    {
      "slug": "ts-19-function-overloading",
      "titleEn": "Function Overloading",
      "order": 19,
      "contentEn": "Overloads let one function accept different argument shapes and return a type that matches each.\n\n```ts\nfunction parse(input: string): number;          // overload signatures (what callers see)\nfunction parse(input: number): string;\nfunction parse(input: string | number): number | string {   // implementation signature (hidden from callers)\n  return typeof input === 'string' ? Number(input) : String(input);\n}\nparse('42');   // number\nparse(42);     // string\n```\n\nRules:\n- Callers see only the **overload signatures**. The implementation signature must be compatible with all of them but is **not callable** from outside.\n- TypeScript tries overloads **top to bottom** and uses the first match, so list **more specific** signatures first.\n- Overloads exist only in the type system. At runtime there is one function, and it must branch on its arguments itself.\n- Often there is a simpler alternative: a **union parameter** when the return type is the same, **generics** when the return follows the input, or a **conditional type** for return-type mapping. Reach for overloads when the *relationship between arguments and result* cannot be expressed another way.\n- Methods and constructors can be overloaded too.\n",
      "labs": [
        {
          "id": "ts-19-function-overloading-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Function Overloading",
          "instructions": "A function has overloads `(x: string): number` and `(x: number): string`, plus an implementation `(x: string | number)`. Can a caller call it with `string | number`?",
          "starterCode": "",
          "options": [
            "Yes, because the implementation accepts it",
            "No, only the overload signatures are visible, and none accepts the union",
            "Yes, but the result is `any`",
            "Only inside the same file"
          ],
          "answerIndex": 1,
          "explanation": "The implementation signature is not part of the public type. Add a third overload that accepts the union if callers need it."
        },
        {
          "id": "ts-19-function-overloading-predict",
          "kind": "predict",
          "level": "advanced",
          "title": "Predict: Function Overloading",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "function pad(x: string): string;\nfunction pad(x: number): string;\nfunction pad(x: string | number): string {\n  return typeof x === 'number' ? String(x).padStart(3, '0') : x.padEnd(3, '.');\n}\nconsole.log(pad(7), pad('a'));",
          "expectedOutput": [
            "007 a.."
          ],
          "explanation": "At runtime there is a single function that branches on the argument type. The overload lines vanish when TypeScript compiles to JavaScript."
        }
      ],
      "sectionEn": "Functions & Compatibility"
    },
    {
      "slug": "ts-20-function-types",
      "titleEn": "Function Types",
      "order": 20,
      "contentEn": "Functions are values with types, written as `(params) => returnType`.\n\n```ts\ntype Predicate<T> = (value: T) => boolean;\nconst isEven: Predicate<number> = (n) => n % 2 === 0;       // parameter types come from the context\n\ninterface Counter {\n  (start: number): string;           // call signature\n  reset(): void;                     // plus properties\n}\n\nfunction on(event: string, cb: (e: Event) => void, opts?: { once: boolean }, ...rest: string[]) {}\n\nfunction handle(this: HTMLElement, ev: Event) { this.classList.add('x'); }   // explicit `this`\n```\n\nThings worth knowing:\n- Parameters are **optional** with `?` or a default value; **rest** parameters collect the remainder: `...args: number[]`.\n- A callback declared as returning `void` **may return something**, and it is ignored: `[1, 2].forEach((n) => list.push(n))` is fine.\n- Avoid the bare `Function` type (no parameter or return checking) and `any[]` rest where you can use real types or generics: `<A extends unknown[], R>(fn: (...args: A) => R)`.\n- Arrow functions capture `this` lexically, while methods get it from the call site.\n- **Curry and compose** helpers are great generic-inference exercises.\n",
      "labs": [
        {
          "id": "ts-20-function-types-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Function Types",
          "instructions": "`[1, 2, 3].forEach((n) => results.push(n));` where `forEach` expects `(value: number) => void`. Why does this compile when `push` returns a number?",
          "starterCode": "",
          "options": [
            "It does not, you must use braces",
            "A callback typed as returning `void` may return any value, which the caller ignores",
            "`push` is special-cased by the compiler",
            "`forEach` is typed as returning `any`"
          ],
          "answerIndex": 1,
          "explanation": "For function *types* with a `void` return, TypeScript allows implementations that return a value, because the result is simply not used."
        },
        {
          "id": "ts-20-function-types-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Typed curry and compose",
          "instructions": "Write two generic helpers:\n\n- `curry2<A, B, C>(fn: (a: A, b: B) => C): (a: A) => (b: B) => C` turns a two-argument function into a chain of one-argument functions.\n- `compose<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C` returns a function that applies `g` first and then `f`.",
          "starterCode": "function curry2<A, B, C>(fn: (a: A, b: B) => C): (a: A) => (b: B) => C {\n  return (a: A) => (b: B) => undefined as unknown as C;\n}\nfunction compose<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C {\n  return (a: A) => undefined as unknown as C;\n}\n",
          "testCode": "const add = (a: number, b: number) => a + b;\ncheck(curry2(add)(2)(3), 5, 'curry2 applies the arguments one at a time');\nconst add10 = curry2(add)(10);\ncheck([add10(1), add10(5)], [11, 15], 'partial application can be reused');\nconst inc = (n: number) => n + 1;\nconst toText = (n: number) => `n=${n}`;\ncheck(compose(toText, inc)(4), 'n=5', 'compose runs g first, then f');\n",
          "hint": "`curry2` returns `(a) => (b) => fn(a, b)`. `compose` returns `(a) => f(g(a))`.",
          "solution": "function curry2<A, B, C>(fn: (a: A, b: B) => C): (a: A) => (b: B) => C {\n  return (a: A) => (b: B) => fn(a, b);\n}\nfunction compose<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C {\n  return (a: A) => f(g(a));\n}"
        }
      ],
      "sectionEn": "Functions & Compatibility"
    },
    {
      "slug": "ts-21-type-compatibility",
      "titleEn": "Type Compatibility",
      "order": 21,
      "contentEn": "TypeScript is **structurally typed**: two types are compatible if their *shapes* match, regardless of their names (unlike Java or C#).\n\n```ts\ninterface Point { x: number; y: number }\nconst p3 = { x: 1, y: 2, z: 3 };\nconst p: Point = p3;           // OK: p3 has everything Point needs, extra `z` is fine\n```\n\nRules and exceptions:\n- **Excess property checks** apply only to a **fresh object literal** assigned directly: `const p: Point = { x: 1, y: 2, z: 3 }` is an error, but going through the variable `p3` is not.\n- A type with *more* properties is assignable to one with *fewer* (more specific to less specific).\n- Optional vs required: `{ a?: number }` accepts `{}`, but `{}` is not assignable where `a` is required.\n- Functions: fewer parameters are assignable to more (`(a) => ...` fits `(a, b) => ...`), and the return type must be assignable.\n- Classes are compared structurally too, **except** that `private`/`protected` members make a type nominal-like (only subclasses match).\n- Enums with different declarations are incompatible with each other.\n- Use **branded types** when you need names to matter (UserId vs OrderId).\n",
      "labs": [
        {
          "id": "ts-21-type-compatibility-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Type Compatibility",
          "instructions": "`const o = { x: 1, y: 2 }; const p: { x: number } = o;` and `const q: { x: number } = { x: 1, y: 2 };` Which line errors?",
          "starterCode": "",
          "options": [
            "Neither",
            "Only the first",
            "Only the second, because a fresh object literal gets an excess property check",
            "Both"
          ],
          "answerIndex": 2,
          "explanation": "Structural typing allows extra properties in general, but a literal written directly in the assignment is checked for unknown properties to catch typos."
        }
      ],
      "sectionEn": "Functions & Compatibility"
    },
    {
      "slug": "ts-22-covariance-contravariance",
      "titleEn": "Covariance & Contravariance",
      "order": 22,
      "contentEn": "Variance describes how subtyping of a *type argument* carries over to the *generic type*. Say `Dog extends Animal`.\n\n- **Covariant** (same direction): a producer of `Dog` can stand in for a producer of `Animal`. `Dog[]` assignable to `Animal[]`; `() => Dog` assignable to `() => Animal`.\n- **Contravariant** (reverse direction): a **consumer** of `Animal` can stand in for a consumer of `Dog`, because it handles anything a Dog-consumer would receive. `(a: Animal) => void` is assignable to `(d: Dog) => void`.\n- **Invariant**: both read and write, so neither direction is safe.\n\n```ts\ntype Handler<T> = (x: T) => void;\nlet handleDog: Handler<Dog> = (a: Animal) => {};     // OK: an Animal handler can handle dogs\nlet handleAnimal: Handler<Animal> = (d: Dog) => {};  // error with strictFunctionTypes: it would receive a Cat\n```\n\nDetails:\n- `strictFunctionTypes` (in `strict`) enforces contravariant parameters for function **properties and types**. **Methods** declared with method syntax stay *bivariant* for historical reasons.\n- Arrays are treated as covariant even though that is unsound: you can push a `Cat` through an `Animal[]` alias of a `Dog[]`. Use `readonly` arrays for safe covariance.\n- TypeScript 4.7 lets you annotate type parameters with `in` (contravariant) and `out` (covariant) to document and speed up checks.\n",
      "labs": [
        {
          "id": "ts-22-covariance-contravariance-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Covariance & Contravariance",
          "instructions": "With `strictFunctionTypes`, which assignment is allowed (`Dog extends Animal`)?",
          "starterCode": "",
          "options": [
            "`const f: (d: Dog) => void = ...` assigned to a variable of type `(a: Animal) => void`",
            "`const f: (a: Animal) => void = ...` assigned to a variable of type `(d: Dog) => void`",
            "Both directions",
            "Neither direction"
          ],
          "answerIndex": 1,
          "explanation": "Parameters are contravariant. A function that accepts any Animal is safe wherever a function accepting only Dogs is expected; the reverse could receive a Cat."
        }
      ],
      "sectionEn": "Functions & Compatibility"
    },
    {
      "slug": "ts-23-enums-const-assertions",
      "titleEn": "Enums & Const Assertions",
      "order": 23,
      "contentEn": "Enums give names to a set of constants.\n\n```ts\nenum Direction { Up, Down }                  // numeric: Up = 0, Down = 1, with reverse mapping Direction[0] === 'Up'\nenum Role { Admin = 'admin', User = 'user' } // string enum: no reverse mapping, easier to debug\nconst enum Flag { A = 1, B = 2 }             // inlined at compile time, no runtime object (careful with isolatedModules)\n```\n\nEnums are **real runtime objects** (one of the few TypeScript features that emit code). Numeric enums also accept any number, which is a type-safety hole.\n\nA popular alternative is a **const object plus a derived union**:\n\n```ts\nconst Status = { Active: 'active', Archived: 'archived' } as const;\ntype Status = (typeof Status)[keyof typeof Status];     // 'active' | 'archived'\n```\n\nBenefits: no extra runtime machinery, values are plain strings (JSON-friendly), works with `erasableSyntaxOnly`, and plays well with type stripping in Node and Bun. Downsides: no reverse mapping, slightly more typing.\n\n`as const` makes literals `readonly` and keeps their exact types, so it is the natural partner of this pattern.\n",
      "labs": [
        {
          "id": "ts-23-enums-const-assertions-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Enums & Const Assertions",
          "instructions": "Why do many teams prefer `const Status = { ... } as const` plus a union type over a TypeScript `enum`?",
          "starterCode": "",
          "options": [
            "Enums cannot hold strings",
            "It emits no enum machinery, values are plain strings, and it works when types are simply stripped",
            "Enums are deprecated and removed",
            "`as const` creates a runtime object that is frozen"
          ],
          "answerIndex": 1,
          "explanation": "Const objects are ordinary JavaScript, while enums generate extra runtime code and (numeric ones) accept arbitrary numbers. (`as const` is compile-time only and does not freeze anything.)"
        },
        {
          "id": "ts-23-enums-const-assertions-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Enums & Const Assertions",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "enum Direction { Up, Down }\nconsole.log(Direction.Up, Direction[1], Direction['Down']);\nconsole.log(Object.keys(Direction).join(','));",
          "expectedOutput": [
            "0 Down 1",
            "0,1,Up,Down"
          ],
          "explanation": "A numeric enum compiles to an object that maps both ways: names to numbers and numbers back to names. That is why Object.keys lists the numeric keys first, then the names."
        },
        {
          "id": "ts-23-enums-const-assertions-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Status values and a guard",
          "instructions": "Using the const object `Status` (given), write `isStatus(x: unknown): x is Status` that returns true only for one of the three status strings, and `parseStatus(x: unknown): Status` which returns the value when valid or throws `Error('Invalid status: ' + String(x))` otherwise.",
          "starterCode": "const Status = { Draft: 'draft', Active: 'active', Archived: 'archived' } as const;\ntype Status = (typeof Status)[keyof typeof Status];\n\nfunction isStatus(x: unknown): x is Status {\n  return false;\n}\nfunction parseStatus(x: unknown): Status {\n  return 'draft';\n}\n",
          "testCode": "check(isStatus('active'), true, 'accepts a valid status');\ncheck(isStatus('ACTIVE'), false, 'is case-sensitive');\ncheck(isStatus(1), false, 'rejects non-strings');\ncheck(parseStatus('archived'), 'archived', 'parseStatus returns valid values');\nlet message = '';\ntry { parseStatus('gone'); } catch (e) { message = (e as Error).message; }\ncheck(message, 'Invalid status: gone', 'parseStatus throws with a helpful message');\n",
          "hint": "`Object.values(Status)` lists the allowed strings. Use `.includes(x)` for the guard, and throw when the guard is false.",
          "solution": "const Status = { Draft: 'draft', Active: 'active', Archived: 'archived' } as const;\ntype Status = (typeof Status)[keyof typeof Status];\n\nfunction isStatus(x: unknown): x is Status {\n  return (Object.values(Status) as unknown[]).includes(x);\n}\nfunction parseStatus(x: unknown): Status {\n  if (isStatus(x)) return x;\n  throw new Error('Invalid status: ' + String(x));\n}"
        }
      ],
      "sectionEn": "Enums & Classes"
    },
    {
      "slug": "ts-24-abstract-classes",
      "titleEn": "Abstract Classes",
      "order": 24,
      "contentEn": "An **abstract class** is a base class that cannot be instantiated. It declares members that subclasses must implement and may include shared, concrete code.\n\n```ts\nabstract class Shape {\n  abstract area(): number;                       // subclasses must implement it\n  describe(): string {                           // shared behaviour that uses the abstract part\n    return `${this.constructor.name} with area ${this.area().toFixed(2)}`;\n  }\n}\nclass Rect extends Shape {\n  constructor(private w: number, private h: number) { super(); }\n  area() { return this.w * this.h; }\n}\n// new Shape();            // error: cannot create an instance of an abstract class\nconsole.log(new Rect(2, 3).describe());\n```\n\nThis is the **template method** pattern: the base class defines the algorithm, subclasses fill in the steps.\n\nFacts: abstract classes exist at **runtime** (they are real classes, so `instanceof` works), `abstract` itself is compile-time only, and a subclass that forgets an abstract member is a compile error. Prefer **composition** or interfaces when you only need a contract, and use abstract classes when you also want to share implementation.\n",
      "labs": [
        {
          "id": "ts-24-abstract-classes-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Abstract Classes",
          "instructions": "What happens if a concrete subclass of an abstract class does not implement an abstract method?",
          "starterCode": "",
          "options": [
            "It inherits an empty implementation",
            "TypeScript reports a compile error on the subclass",
            "It throws only when the method is called",
            "The abstract class becomes concrete"
          ],
          "answerIndex": 1,
          "explanation": "Abstract members are obligations. The compiler enforces them for every non-abstract subclass."
        },
        {
          "id": "ts-24-abstract-classes-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "Template method with Shape",
          "instructions": "Write an `abstract class Shape` with an abstract method `area(): number` and a concrete `describe(): string` that returns `` `${this.constructor.name} with area ${this.area().toFixed(2)}` ``. Then write `class Circle extends Shape` (constructor takes `radius`) and `class Rect extends Shape` (constructor takes `width` and `height`).",
          "starterCode": "abstract class Shape {}\nclass Circle extends Shape {}\nclass Rect extends Shape {}\n",
          "testCode": "check(new Rect(2, 3).describe(), 'Rect with area 6.00', 'Rect uses the shared describe()');\ncheck(new Circle(1).describe(), 'Circle with area 3.14', 'Circle uses the shared describe()');\ncheck(new Circle(2) instanceof Shape, true, 'subclasses are instances of the abstract base');\ncheck(new Rect(1, 1).area(), 1, 'area() is implemented by the subclass');\n",
          "hint": "Declare `abstract area(): number;` in `Shape`. In each subclass call `super()` in the constructor, and implement `area()`.",
          "solution": "abstract class Shape {\n  abstract area(): number;\n  describe(): string {\n    return `${this.constructor.name} with area ${this.area().toFixed(2)}`;\n  }\n}\nclass Circle extends Shape {\n  constructor(private radius: number) {\n    super();\n  }\n  area(): number {\n    return Math.PI * this.radius ** 2;\n  }\n}\nclass Rect extends Shape {\n  constructor(private width: number, private height: number) {\n    super();\n  }\n  area(): number {\n    return this.width * this.height;\n  }\n}"
        }
      ],
      "sectionEn": "Enums & Classes"
    },
    {
      "slug": "ts-25-interface-vs-abstract-class",
      "titleEn": "Interface vs Abstract Class",
      "order": 25,
      "contentEn": "Both describe what an object must offer, but they live in different worlds.\n\n| | `interface` | `abstract class` |\n|---|---|---|\n| Exists at runtime | **no** (erased) | **yes** (a real class) |\n| `instanceof` check | not possible | possible |\n| Implementation code | none | can share concrete methods and fields |\n| Constructors, state | none | yes |\n| Combine | a class can `implements` **many** | a class can `extends` only **one** |\n\n```ts\ninterface Logger { log(msg: string): void }                 // a contract\nabstract class Repository<T> {                              // a contract + shared behaviour\n  abstract findById(id: string): Promise<T | undefined>;\n  async mustFind(id: string) { const x = await this.findById(id); if (!x) throw new Error('not found'); return x; }\n}\n```\n\nGuidance:\n- Default to an **interface** (or a `type`) for contracts. It is lighter and makes testing with fakes easy (dependency injection).\n- Choose an **abstract class** when subclasses really share code or state, or when you need `instanceof`.\n- Do not build deep inheritance trees. Prefer composition: a class that *has* a `Logger` rather than *is* one.\n",
      "labs": [
        {
          "id": "ts-25-interface-vs-abstract-class-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Interface vs Abstract Class",
          "instructions": "You need `if (value instanceof Contract)` at runtime. Which can you use for `Contract`?",
          "starterCode": "",
          "options": [
            "An `interface`, since interfaces are real objects",
            "An abstract class, because it exists at runtime",
            "Either one",
            "Neither, `instanceof` only works on built-ins"
          ],
          "answerIndex": 1,
          "explanation": "Interfaces are erased during compilation, so there is nothing to compare against. A class (abstract or not) is a runtime value."
        },
        {
          "id": "ts-25-interface-vs-abstract-class-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Interface vs Abstract Class",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "abstract class Base {\n  hello() { return 'hi'; }\n}\nclass Impl extends Base {}\ninterface Greeter { hello(): string }\nconst g = new Impl();\nconsole.log(g instanceof Base, typeof (globalThis as any).Greeter, g.hello());",
          "expectedOutput": [
            "true undefined hi"
          ],
          "explanation": "Base is a real class, so instanceof works. The interface leaves no trace after compilation, so there is nothing named Greeter at runtime."
        }
      ],
      "sectionEn": "Enums & Classes"
    },
    {
      "slug": "ts-26-access-modifiers",
      "titleEn": "Access Modifiers",
      "order": 26,
      "contentEn": "TypeScript has three modifiers, plus a JavaScript-native private syntax.\n\n```ts\nclass Account {\n  public owner: string;              // default: accessible everywhere\n  protected balance = 0;             // this class and subclasses\n  private pin = 1234;                // this class only (compile-time check!)\n  #secret = 'x';                     // truly private at runtime (JavaScript #)\n  readonly id: string;               // assignable only in the constructor\n  constructor(owner: string, id: string) { this.owner = owner; this.id = id; }\n}\n\nclass Short { constructor(public name: string, private age: number) {} }   // parameter properties\n```\n\nThe crucial difference:\n- `private` and `protected` are enforced **only by the compiler**. The compiled JavaScript has ordinary properties, so `(obj as any).pin` still works and the value shows up in `Object.keys`, `JSON.stringify` and debuggers.\n- `#field` is **real runtime privacy**: it cannot be reached from outside the class at all and is not enumerable.\n\nUse `#` (or closures) when the value is genuinely sensitive or invariants depend on it. Use `private` for ordinary encapsulation and API design. Make fields `readonly` when they must not change after construction.\n",
      "labs": [
        {
          "id": "ts-26-access-modifiers-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Access Modifiers",
          "instructions": "Which statement about `private` and `#` is correct?",
          "starterCode": "",
          "options": [
            "Both are enforced at runtime",
            "Only `#` is checked by TypeScript",
            "`private` is a compile-time check only, while `#name` is enforced by the JavaScript runtime",
            "`private` hides the field from `JSON.stringify`"
          ],
          "answerIndex": 2,
          "explanation": "After compilation a TypeScript `private` property is a normal property. JavaScript's `#` fields are inaccessible outside the class even with casts."
        },
        {
          "id": "ts-26-access-modifiers-predict",
          "kind": "predict",
          "level": "intermediate",
          "title": "Predict: Access Modifiers",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "class A {\n  private a = 1;\n  #b = 2;\n}\nconst x = new A();\nconsole.log((x as any).a);\nconsole.log((x as any).b);\nconsole.log(Object.keys(x).join(','));",
          "expectedOutput": [
            "1",
            "undefined",
            "a"
          ],
          "explanation": "The TypeScript private field is just a normal property, so it can be read and is listed by Object.keys. The # field is hidden by the runtime itself and is not a property at all."
        },
        {
          "id": "ts-26-access-modifiers-lab",
          "kind": "code",
          "level": "intermediate",
          "title": "A truly private counter",
          "instructions": "Write `class Counter` that keeps its count in a **`#count` private field** (starting at 0) with: `increment(by = 1)` which adds and returns `this` (so calls can be chained), a getter `value`, and `reset()`. The count must not appear as an own property of the instance.",
          "starterCode": "class Counter {\n  increment(by = 1) {\n    return this;\n  }\n  get value() {\n    return 0;\n  }\n  reset() {}\n}\n",
          "testCode": "const c = new Counter();\ncheck(c.increment().increment(2).value, 3, 'increment chains and accumulates');\ncheck(Object.keys(c), [], 'the count is not an own property');\ncheck(JSON.stringify(c), '{}', 'private state is not serialised');\nc.reset();\ncheck(c.value, 0, 'reset sets the count back to zero');\n",
          "hint": "Declare `#count = 0;` in the class body, use `this.#count` inside the methods, and return `this` from `increment`.",
          "solution": "class Counter {\n  #count = 0;\n  increment(by = 1) {\n    this.#count += by;\n    return this;\n  }\n  get value() {\n    return this.#count;\n  }\n  reset() {\n    this.#count = 0;\n  }\n}"
        }
      ],
      "sectionEn": "Enums & Classes"
    },
    {
      "slug": "ts-27-decorators",
      "titleEn": "Decorators",
      "order": 27,
      "contentEn": "A **decorator** is a function that wraps or annotates a class, method, accessor or field, applied with `@name` syntax. It is metaprogramming: behaviour is added without editing the target's body.\n\n```ts\n// Standard decorators (TypeScript 5+, the ECMAScript proposal)\nfunction logged(target: any, context: ClassMethodDecoratorContext) {\n  return function (this: any, ...args: any[]) {\n    console.log('calling', String(context.name));\n    return target.apply(this, args);\n  };\n}\nclass Service {\n  @logged\n  load(id: string) { return 'item ' + id; }\n}\n```\n\nTwo flavours exist:\n- **Standard decorators** (TS 5.0+, no flag needed): a decorator receives the target and a `context` object.\n- **Legacy `experimentalDecorators`**: an older, different signature used by Angular, NestJS and TypeORM, often paired with `emitDecoratorMetadata` for dependency injection. Check which one your framework expects. They are **not** interchangeable.\n\nCommon uses: dependency injection (`@Injectable`), routing (`@Get('/users')`), validation (`@IsEmail`), caching, logging, authorization checks.\n\nCautions: decorators run at **class definition time**, can hide control flow, and make code harder to follow and to type. Everything a method decorator does can also be written as an ordinary higher-order function, which is a good first step and works anywhere.\n",
      "labs": [
        {
          "id": "ts-27-decorators-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Decorators",
          "instructions": "When does a method decorator's code run for the first time?",
          "starterCode": "",
          "options": [
            "Each time the method is called",
            "When the class is defined, to wrap or replace the method, after which the wrapper runs on each call",
            "When the first instance is created",
            "Only at compile time"
          ],
          "answerIndex": 1,
          "explanation": "Decorators are applied when the class declaration is evaluated. They usually return a replacement function, and that replacement is what runs on every call."
        },
        {
          "id": "ts-27-decorators-predict",
          "kind": "predict",
          "level": "advanced",
          "title": "Predict: Decorators",
          "instructions": "What does this program print? Write each printed line on its own line, then check against what real Node printed.",
          "starterCode": "",
          "snippet": "function logged(target: any, context: ClassMethodDecoratorContext) {\n  return function (this: any, ...args: any[]) {\n    console.log('calling', String(context.name));\n    return target.apply(this, args);\n  };\n}\nclass S {\n  @logged\n  hi(n: string) { return 'hi ' + n; }\n}\nconsole.log(new S().hi('x'));",
          "expectedOutput": [
            "calling hi",
            "hi x"
          ],
          "explanation": "The decorator replaced `hi` with a wrapper. Calling it first prints the log line, then forwards to the original method, whose return value is printed."
        },
        {
          "id": "ts-27-decorators-lab",
          "kind": "code",
          "level": "advanced",
          "title": "A decorator-style wrapper: once",
          "instructions": "Decorators are higher-order functions in disguise. Write `once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R` that returns a wrapper which calls `fn` only the **first** time, and afterwards returns the **same result** without calling `fn` again (even if the arguments differ).",
          "starterCode": "function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {\n  return fn;\n}\n",
          "testCode": "let calls = 0;\nconst init = once((name: string) => { calls++; return 'ready ' + name; });\ncheck(init('a'), 'ready a', 'first call runs the function');\ncheck(init('b'), 'ready a', 'later calls return the first result');\ncheck(calls, 1, 'the wrapped function ran exactly once');\n",
          "hint": "Keep `called` and `result` in the closure. On the first call store `fn(...args)` in `result`; always return `result`.",
          "solution": "function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {\n  let called = false;\n  let result: R;\n  return (...args: A) => {\n    if (!called) {\n      called = true;\n      result = fn(...args);\n    }\n    return result;\n  };\n}"
        }
      ],
      "sectionEn": "Enums & Classes"
    },
    {
      "slug": "ts-28-declaration-files-d-ts",
      "titleEn": "Declaration Files (.d.ts)",
      "order": 28,
      "contentEn": "A **declaration file** (`.d.ts`) contains **only types**, no runtime code. It tells TypeScript the shape of JavaScript that exists elsewhere.\n\n```ts\n// math-lib.d.ts   describes a plain JS library\ndeclare module 'math-lib' {\n  export function add(a: number, b: number): number;\n  export const version: string;\n}\n\n// globals.d.ts   something added to window by a script tag\ndeclare global {\n  interface Window { analytics: { track(event: string): void } }\n}\nexport {};        // makes this file a module so `declare global` is allowed\n\n// untyped.d.ts   shortcut: everything from this package is `any`\ndeclare module 'legacy-widget';\n```\n\nWhere they come from:\n- Libraries ship their own (`\"types\": \"dist/index.d.ts\"` in `package.json`).\n- **DefinitelyTyped**: install `@types/express`, `@types/node`, etc.\n- `tsc --declaration` generates them from your `.ts` files when you publish a library.\n- You write them for untyped JS or to augment existing types (add a field to Express's `Request`).\n\nNotes: put project-local `.d.ts` files where `tsconfig.json`'s `include` covers them, `skipLibCheck: true` skips checking all `.d.ts` files (faster, can hide conflicts), and `import type` brings in only types.\n",
      "labs": [
        {
          "id": "ts-28-declaration-files-d-ts-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Declaration Files (.d.ts)",
          "instructions": "Which statement about a `.d.ts` file is true?",
          "starterCode": "",
          "options": [
            "It is compiled to JavaScript and runs at startup",
            "It contains only type declarations and produces no JavaScript",
            "It must be imported at runtime",
            "It can contain function bodies"
          ],
          "answerIndex": 1,
          "explanation": "Declaration files describe types for code that exists somewhere else. They are erased and never executed."
        }
      ],
      "sectionEn": "Modules & Declarations"
    },
    {
      "slug": "ts-29-module-resolution",
      "titleEn": "Module Resolution",
      "order": 29,
      "contentEn": "**Module resolution** is how TypeScript turns `import x from 'something'` into a file. The `moduleResolution` option chooses the algorithm:\n\n| Setting | Use it for |\n|---|---|\n| `node10` (old `node`) | legacy CommonJS projects |\n| `node16` / `nodenext` | Node.js with real ESM/CJS rules: relative imports need **file extensions** (`./a.js`) and `package.json` `\"exports\"` is honoured |\n| `bundler` | code processed by Vite, esbuild, webpack, Bun: extensions optional, `exports` honoured |\n\nRelated options:\n- **`paths` / `baseUrl`** define aliases such as `@/utils`. They affect **type checking only**; the emitted import is unchanged, so a bundler, runtime flag or tool (`tsc-alias`, `tsx`) must resolve the same alias at runtime.\n- **`esModuleInterop`** makes `import fs from 'fs'` work for CommonJS modules.\n- **`verbatimModuleSyntax`** and `import type { X }` keep type-only imports from becoming runtime imports.\n- **`module`** says what to *emit* (`esnext`, `nodenext`), separate from how to *resolve*.\n- **`package.json` `\"type\": \"module\"`** makes `.js` files ES modules.\n\nDebug tip: `tsc --traceResolution` prints exactly where TypeScript looked for a module.\n",
      "labs": [
        {
          "id": "ts-29-module-resolution-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Module Resolution",
          "instructions": "You add `\"paths\": { \"@/*\": [\"src/*\"] }` and imports like `@/db` type-check, but the app crashes at runtime with \"cannot find module '@/db'\". Why?",
          "starterCode": "",
          "options": [
            "`paths` is only for `.d.ts` files",
            "`paths` only affects type checking; the emitted code still says `@/db`, so the runtime or bundler needs the same alias configured",
            "`baseUrl` must be set to `/`",
            "Aliases are not supported by TypeScript"
          ],
          "answerIndex": 1,
          "explanation": "TypeScript does not rewrite import specifiers. Configure the bundler, a runtime loader, or a post-build rewriter to resolve the alias."
        }
      ],
      "sectionEn": "Modules & Declarations"
    },
    {
      "slug": "ts-30-namespaces-modules",
      "titleEn": "Namespaces & Modules",
      "order": 30,
      "contentEn": "Today **ES modules** (`import` / `export`, one file = one module) are the standard way to organise code. TypeScript's older **namespaces** (once called \"internal modules\") group code under one name:\n\n```ts\nnamespace Validation {\n  export interface Rule { test(s: string): boolean }\n  export const email: Rule = { test: (s) => s.includes('@') };\n}\nValidation.email.test('a@b.co');\n```\n\nWhere each belongs:\n- **New code: use ES modules.** They work with bundlers, tree shaking and Node natively.\n- **Namespaces still appear** in: `.d.ts` files for libraries that expose a global object (`declare namespace $ { ... }`), merging with a class, function or enum, and old script-style projects with no module system.\n- `export =` and `import x = require('x')` are CommonJS-era forms. Prefer `export default` or named exports unless a library requires them.\n- Under `isolatedModules` / `verbatimModuleSyntax` (needed by esbuild, SWC, Babel, and Node's type stripping), namespaces that contain **runtime code** and `const enum` are restricted or unsupported.\n- A file with a top-level `import` or `export` is a **module**; without one it is a **script** and its declarations are global.\n",
      "labs": [
        {
          "id": "ts-30-namespaces-modules-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Namespaces & Modules",
          "instructions": "For new application code, which should you generally use to organise and share code?",
          "starterCode": "",
          "options": [
            "`namespace` blocks inside one big file",
            "ES modules with `import` and `export`",
            "Triple-slash `/// <reference>` directives",
            "Global variables declared in `.d.ts` files"
          ],
          "answerIndex": 1,
          "explanation": "ES modules are the language standard, supported by every runtime and bundler, and are friendly to tree shaking and tooling."
        }
      ],
      "sectionEn": "Modules & Declarations"
    },
    {
      "slug": "ts-31-strict-type-checking",
      "titleEn": "Strict Type Checking",
      "order": 31,
      "contentEn": "`\"strict\": true` in `tsconfig.json` turns on a family of checks. Start new projects with it; adopt it gradually in old ones.\n\nThe important flags it enables:\n- **`strictNullChecks`**: `null` and `undefined` are separate types, so \"cannot read properties of undefined\" becomes a compile error. This one flag prevents the most bugs.\n- **`noImplicitAny`**: untyped parameters are errors instead of silent `any`.\n- **`strictFunctionTypes`**: function parameters are checked contravariantly.\n- **`strictPropertyInitialization`**: class fields must be assigned in the constructor or declared optional.\n- **`useUnknownInCatchVariables`**: `catch (e)` gives `unknown`, forcing you to narrow before using it.\n- `strictBindCallApply`, `noImplicitThis`, `alwaysStrict`.\n\nWorth adding on top (not part of `strict`):\n- **`noUncheckedIndexedAccess`**: `arr[0]` and `record[key]` are typed `T | undefined`.\n- **`exactOptionalPropertyTypes`**: `{ a?: number }` no longer accepts an explicit `undefined`.\n- `noImplicitOverride`, `noFallthroughCasesInSwitch`, `noUnusedLocals`.\n\nStrictness is a cost-benefit decision per project, but turning checks off to silence an error usually hides a real bug.\n",
      "labs": [
        {
          "id": "ts-31-strict-type-checking-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: Strict Type Checking",
          "instructions": "With `noUncheckedIndexedAccess` enabled, what is the type of `items[0]` when `items: string[]`?",
          "starterCode": "",
          "options": [
            "`string`",
            "`string | undefined`",
            "`string | null`",
            "`never`"
          ],
          "answerIndex": 1,
          "explanation": "An index can be out of range, so the checker adds `undefined`. You must handle that case before treating the value as a string."
        }
      ],
      "sectionEn": "Real-World TypeScript"
    },
    {
      "slug": "ts-32-type-safe-apis",
      "titleEn": "Type-safe APIs",
      "order": 32,
      "contentEn": "Types disappear at runtime, so an API is only type-safe if you **validate at the boundary** and keep one source of truth.\n\nPatterns:\n1. **Validate untrusted input** (request bodies, query strings, third-party responses) with a runtime schema, then use its derived type. With Zod: `const User = z.object({ id: z.number(), name: z.string() }); type User = z.infer<typeof User>;`. One schema gives both the runtime check and the static type.\n2. **Share contracts** between client and server: a shared types package, generated clients from OpenAPI, or end-to-end typed RPC (tRPC, Hono RPC).\n3. **Type your routes and errors**: return discriminated unions (`{ ok: true; data } | { ok: false; error }`) instead of throwing everywhere.\n4. **Branded types** keep ids apart: `type UserId = string & { readonly __brand: 'UserId' }`.\n5. **`satisfies`** checks an object against a type without widening it, ideal for route tables and config.\n6. Never `as` your way across the boundary: `await res.json() as User[]` is a lie waiting to happen.\n\nFail early and loudly at the edge, and pass trusted, typed values inward so the core of the program needs no defensive checks.\n",
      "labs": [
        {
          "id": "ts-32-type-safe-apis-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Type-safe APIs",
          "instructions": "What gives the best type safety for `const user = await response.json()`?",
          "starterCode": "",
          "options": [
            "`as User` so the compiler is happy",
            "Declaring `any`",
            "Typing it `unknown`, then validating with a schema or guard that also derives the `User` type",
            "Disabling `strict`"
          ],
          "answerIndex": 2,
          "explanation": "Compile-time types cannot verify data that arrives at runtime. A validation step turns `unknown` into a trusted `User` or fails with a clear error."
        },
        {
          "id": "ts-32-type-safe-apis-lab",
          "kind": "code",
          "level": "advanced",
          "title": "Parse JSON safely",
          "instructions": "Write `parseJson<T>(text: string, guard: (x: unknown) => x is T): T`. It parses `text` as JSON and returns the value when `guard` accepts it. If the text is not valid JSON throw `Error('Invalid JSON')`. If it is valid but `guard` rejects it throw `Error('Unexpected shape')`.",
          "starterCode": "function parseJson<T>(text: string, guard: (x: unknown) => x is T): T {\n  return JSON.parse(text);\n}\n",
          "testCode": "interface Point { x: number; y: number }\nconst isPoint = (v: unknown): v is Point => typeof v === 'object' && v !== null && typeof (v as any).x === 'number' && typeof (v as any).y === 'number';\ncheck(parseJson('{\"x\":1,\"y\":2}', isPoint), { x: 1, y: 2 }, 'returns data that passes the guard');\nconst message = (fn: () => unknown) => { try { fn(); return 'no error'; } catch (e) { return (e as Error).message; } };\ncheck(message(() => parseJson('{oops', isPoint)), 'Invalid JSON', 'malformed JSON is reported');\ncheck(message(() => parseJson('{\"x\":\"1\"}', isPoint)), 'Unexpected shape', 'valid JSON with the wrong shape is rejected');\n",
          "hint": "Wrap `JSON.parse` in try/catch and throw your own message. After parsing, call `guard(data)` and throw if it is false.",
          "solution": "function parseJson<T>(text: string, guard: (x: unknown) => x is T): T {\n  let data: unknown;\n  try {\n    data = JSON.parse(text);\n  } catch {\n    throw new Error('Invalid JSON');\n  }\n  if (!guard(data)) throw new Error('Unexpected shape');\n  return data;\n}"
        }
      ],
      "sectionEn": "Real-World TypeScript"
    },
    {
      "slug": "ts-33-advanced-type-manipulation",
      "titleEn": "Advanced Type Manipulation",
      "order": 33,
      "contentEn": "Real libraries combine the building blocks you have seen: mapped types, conditional types, `infer`, template literals, recursion.\n\nUseful recipes:\n\n```ts\n// Make intersections readable in tooltips\ntype Prettify<T> = { [K in keyof T]: T[K] } & {};\n\n// Union to intersection (uses contravariance)\ntype UnionToIntersection<U> = (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void ? I : never;\n\n// Branded (nominal) types\ntype UserId = string & { readonly __brand: 'UserId' };\nconst asUserId = (s: string) => s as UserId;\n\n// Tuples and variadics\ntype Concat<A extends unknown[], B extends unknown[]> = [...A, ...B];\ntype Head<T extends unknown[]> = T extends [infer H, ...unknown[]] ? H : never;\n\n// Make some keys optional\ntype SetOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;\n```\n\nHabits that keep this manageable:\n- Write the **usage first** (what should callers see?), then the type that supports it.\n- Test types with small `type Test = Expect<Equal<A, B>>` assertions or a library such as `tsd` / `expect-type`.\n- Keep **error messages** in mind: deeply clever types give users unreadable errors.\n- If a type needs a comment longer than the code, reconsider whether runtime code or a simpler API would serve better.\n",
      "labs": [
        {
          "id": "ts-33-advanced-type-manipulation-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: Advanced Type Manipulation",
          "instructions": "What is the purpose of a branded type such as `type UserId = string & { readonly __brand: 'UserId' }`?",
          "starterCode": "",
          "options": [
            "To make strings faster",
            "To stop a plain `string` or an `OrderId` being passed where a `UserId` is required, even though both are strings at runtime",
            "To add a real `__brand` property to the value",
            "To encrypt ids"
          ],
          "answerIndex": 1,
          "explanation": "Structural typing treats all strings alike. The phantom brand makes the types incompatible at compile time with zero runtime cost, because the property never exists on the actual value."
        }
      ],
      "sectionEn": "Real-World TypeScript"
    },
    {
      "slug": "ts-34-typescript-design-patterns",
      "titleEn": "TypeScript Design Patterns",
      "order": 34,
      "contentEn": "TypeScript's type system makes several classic patterns safer and smaller.\n\n- **Result type instead of exceptions** for expected failures: `type Result<T, E> = { ok: true; value: T } | { ok: false; error: E }`. Callers must check `ok` before reading `value`.\n- **State machines with discriminated unions**: each state has exactly its own data, so invalid combinations cannot be written.\n- **Builder** with a generic that accumulates what has been set, so `build()` is only callable once required fields exist.\n- **Factory** returning a union or generic by key: `create<K extends keyof Registry>(kind: K): Registry[K]`.\n- **Dependency injection through interfaces**: depend on `interface Clock { now(): Date }`, pass `SystemClock` in production and a fake in tests.\n- **Branded ids** and **exhaustive handlers** (`assertNever`) from earlier lessons.\n- **Repository / service layers**: a typed boundary between business rules and I/O.\n- **Immutable updates** with `readonly` and `Readonly<T>`, `as const`, and spread copies.\n\nPatterns are tools, not goals. In TypeScript the simplest option is often plain functions plus well-chosen union types, not class hierarchies.\n",
      "labs": [
        {
          "id": "ts-34-typescript-design-patterns-quiz",
          "kind": "quiz",
          "level": "advanced",
          "title": "Check: TypeScript Design Patterns",
          "instructions": "Why return a `Result<T, E>` instead of throwing for an expected failure such as \"user not found\"?",
          "starterCode": "",
          "options": [
            "Exceptions are not available in TypeScript",
            "The failure becomes part of the function's type, so callers are forced by the compiler to handle it",
            "Results run faster than exceptions in every case",
            "`try/catch` cannot catch errors from async functions"
          ],
          "answerIndex": 1,
          "explanation": "A thrown error is invisible in a function's signature. A Result puts the failure case in the return type, and narrowing on `ok` makes ignoring it impossible."
        },
        {
          "id": "ts-34-typescript-design-patterns-lab",
          "kind": "code",
          "level": "advanced",
          "title": "Build a Result type",
          "instructions": "Using the `Result<T, E>` type (given), write `ok(value)` returning `{ ok: true, value }`, `err(error)` returning `{ ok: false, error }`, `map(result, fn)` which applies `fn` to the value of a successful result and returns an unchanged failure otherwise, and `unwrapOr(result, fallback)` which returns the value or the fallback.",
          "starterCode": "type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\n\nfunction ok<T>(value: T): Result<T, never> {\n  return { ok: false, error: undefined as never };\n}\nfunction err<E>(error: E): Result<never, E> {\n  return { ok: true, value: undefined as never };\n}\nfunction map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {\n  return result as unknown as Result<U, E>;\n}\nfunction unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {\n  return fallback;\n}\n",
          "testCode": "check(ok(2), { ok: true, value: 2 }, 'ok wraps a value');\ncheck(err('bad'), { ok: false, error: 'bad' }, 'err wraps an error');\ncheck(map(ok(2), (n: number) => n * 10), { ok: true, value: 20 }, 'map transforms a success');\ncheck(map(err('bad') as Result<number, string>, (n: number) => n * 10), { ok: false, error: 'bad' }, 'map leaves a failure untouched');\ncheck([unwrapOr(ok(1), 9), unwrapOr(err('x') as Result<number, string>, 9)], [1, 9], 'unwrapOr returns the value or the fallback');\n",
          "hint": "Check `result.ok` to narrow. On success call `ok(fn(result.value))`; on failure return the same `result`. `unwrapOr` returns `result.value` or the fallback.",
          "solution": "type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\n\nfunction ok<T>(value: T): Result<T, never> {\n  return { ok: true, value };\n}\nfunction err<E>(error: E): Result<never, E> {\n  return { ok: false, error };\n}\nfunction map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {\n  return result.ok ? ok(fn(result.value)) : result;\n}\nfunction unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {\n  return result.ok ? result.value : fallback;\n}"
        }
      ],
      "sectionEn": "Real-World TypeScript"
    }
  ]
};

export default course;
