import type { SeedCourse } from "./types";

// Generated from the Well-Structured Queries lesson set; every result table below was produced by running the SQL on the shown rows.
const course: SeedCourse = {
  "slug": "sql-performance-and-design",
  "title": "SQL Performance & Database Design",
  "descriptionEn": "Indexes and query plans, how real applications talk to databases (injection, N+1, pagination, concurrency), and designing tables that stay correct as they grow.",
  "descriptionTh": "Indexes และ query plans วิธีที่แอปจริงคุยกับฐานข้อมูล (injection, N+1, pagination, concurrency) และการออกแบบตารางให้ถูกต้องเมื่อข้อมูลโตขึ้น",
  "lessons": [
    {
      "slug": "sql-index-basics",
      "titleEn": "How an index works",
      "order": 1,
      "contentEn": "Module 07 · Indexes & Performance. This lesson works with `customers`, `customers_email_idx`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | email |\n| --- | --- | --- |\n| 1 | Mia | mia@mail.com |\n| 2 | Kai | kai@mail.com |\n| 3 | Zoe | zoe@mail.com |\n| 4 | Ben | ben@mail.com |\n| 5 | Lia | lia@mail.com |\n| 6 | Oli | oli@mail.com |\n| 7 | Ava | ava@mail.com |\n| 8 | Rex | rex@mail.com |\n| 9 | Dan | dan@mail.com |\n| 10 | Pia | pia@mail.com |\n\n**`customers_email_idx`**\n\n| email | row |\n| --- | --- |\n\n\n## Find one customer\n\n**Concept**\n\nSupport types an email into the admin search. Without any help, the database has one way to answer: start at the first row and read every row, checking each email. That’s a **sequential scan**.\n\nRex is row 8, but the scan can’t stop there: as far as Postgres knows, another row might have the same email. Ten rows is nothing. With a million customers it’s a million rows read for every search.\n\n```sql\nSELECT * FROM customers\nWHERE email = 'rex@mail.com';\n```\n\nResult (1 row):\n\n| id | name | email |\n| --- | --- | --- |\n| 8 | Rex | rex@mail.com |\n\n## A miss costs just as much\n\n**Watch out**\n\nSearch for someone who isn’t there and the scan still reads every row, all the way to the end, to be sure.\n\nMost searches in a real app are like these: one row wanted out of many. Reading all of them is the slowest possible way to find one.\n\n```sql\nSELECT * FROM customers\nWHERE email = 'sam@mail.com';\n```\n\nResult: no rows.\n\n## CREATE INDEX: a sorted copy\n\n**Database change**\n\n`CREATE INDEX` builds a second structure next to the table: every email, **sorted**, each with a pointer to the row it came from. The table itself doesn’t change.\n\nSorted is the whole trick. In a sorted list you never have to read everything: you can jump to the middle and tell at once which half your email is in.\n\n```sql\nCREATE INDEX customers_email_idx\n  ON customers (email);\n```\n\n## Jump straight to the row\n\n**Query**\n\nThe same search again. Now Postgres looks in the index: the middle entry is `lia@`, too early, so it jumps into the second half; then `pia@`, still early; then `rex@`. Three looks.\n\nThe entry’s pointer leads straight to row 8. The other nine rows are never touched.\n\n```sql\nSELECT * FROM customers\nWHERE email = 'rex@mail.com';\n-- uses customers_email_idx\n```\n\nResult (1 row):\n\n| id | name | email |\n| --- | --- | --- |\n| 8 | Rex | rex@mail.com |\n\n## Why it stays fast\n\n**Concept**\n\nEvery look halves what’s left. Ten entries take at most four looks; a thousand take ten; a million take twenty. Doubling the table adds just one more step.\n\nThat’s why an index turns a search that reads a million rows into one that reads about twenty entries and one row. Real indexes are trees rather than one long list, which is the next lesson, but the halving is the same idea.\n\n```sql\nSELECT * FROM customers\nWHERE email = 'ava@mail.com';\n-- uses customers_email_idx\n```\n\nResult (1 row):\n\n| id | name | email |\n| --- | --- | --- |\n| 7 | Ava | ava@mail.com |\n",
      "labs": [
        {
          "id": "index-basics-lab",
          "title": "Try it: How an index works",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Why it stays fast” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, email); customers_email_idx(email, row)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, email TEXT);\nINSERT INTO customers (id, name, email) VALUES (1, 'Mia', 'mia@mail.com');\nINSERT INTO customers (id, name, email) VALUES (2, 'Kai', 'kai@mail.com');\nINSERT INTO customers (id, name, email) VALUES (3, 'Zoe', 'zoe@mail.com');\nINSERT INTO customers (id, name, email) VALUES (4, 'Ben', 'ben@mail.com');\nINSERT INTO customers (id, name, email) VALUES (5, 'Lia', 'lia@mail.com');\nINSERT INTO customers (id, name, email) VALUES (6, 'Oli', 'oli@mail.com');\nINSERT INTO customers (id, name, email) VALUES (7, 'Ava', 'ava@mail.com');\nINSERT INTO customers (id, name, email) VALUES (8, 'Rex', 'rex@mail.com');\nINSERT INTO customers (id, name, email) VALUES (9, 'Dan', 'dan@mail.com');\nINSERT INTO customers (id, name, email) VALUES (10, 'Pia', 'pia@mail.com');",
          "expected": {
            "columns": [
              "id",
              "name",
              "email"
            ],
            "rows": [
              [
                7,
                "Ava",
                "ava@mail.com"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT * FROM customers\nWHERE email = 'ava@mail.com';\n-- uses customers_email_idx",
          "hint": "The query reads from `customers`, `customers_email_idx`. Compare the “Why it stays fast” step above with the expected columns."
        }
      ],
      "sectionEn": "07 Indexes & Performance"
    },
    {
      "slug": "sql-btrees",
      "titleEn": "B-trees",
      "order": 2,
      "contentEn": "Module 07 · Indexes & Performance. This lesson works with `orders`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`orders`**\n\n| id | customer | total |\n| --- | --- | --- |\n| 101 | Ava | 40 |\n| 102 | Ben | 120 |\n| 103 | Cleo | 75 |\n| 104 | Dan | 45 |\n| 105 | Ava | 60 |\n| 106 | Ben | 35 |\n| 107 | Cleo | 90 |\n| 108 | Dan | 25 |\n| 109 | Ava | 110 |\n| 110 | Ben | 55 |\n| 111 | Cleo | 70 |\n| 112 | Dan | 30 |\n\n*… 6 more rows*\n\n## An index is a tree\n\n**Concept**\n\nLast lesson’s index was one sorted list. Real indexes are **B-trees**: the sorted keys sit at the bottom, in small blocks called **leaves**, and a few levels of signposts above them say which way to go.\n\nThe root says “below 110, go left”. The next level splits again, and each leaf holds a handful of order numbers with pointers to their rows. The leaves are also chained left to right, in key order.\n\n```sql\n-- created with the table:\n-- id int PRIMARY KEY  →  index orders_pkey\n```\n\n## Three hops to one key\n\n**Query**\n\nLooking up order 114 starts at the root: 114 is past 110, so go right. At the next node it’s between 113 and 116, so take the middle branch. That leaf holds 113, 114 and 115, and 114 is there.\n\nOne node per level, top to bottom: three reads, whatever the table’s size. A real node holds hundreds of keys, not two, so three or four levels are enough for millions of rows.\n\n```sql\nSELECT * FROM orders\nWHERE id = 114;\n```\n\nResult (1 row):\n\n| id | customer | total |\n| --- | --- | --- |\n| 114 | Ben | 65 |\n\n## A range walks along the leaves\n\n**Query**\n\nFor a range, the tree is used once: descend to where 108 would be, then stop descending and walk right along the chained leaves, reading keys until one passes 113.\n\nTwo short hops sideways pick up the rest of the range. The leaves being sorted and linked is what makes `BETWEEN`, `<` and `>` cheap.\n\n```sql\nSELECT * FROM orders\nWHERE id BETWEEN 108 AND 113;\n```\n\nResult (6 rows):\n\n| id | customer | total |\n| --- | --- | --- |\n| 108 | Dan | 25 |\n| 109 | Ava | 110 |\n| 110 | Ben | 55 |\n| 111 | Cleo | 70 |\n| 112 | Dan | 30 |\n| 113 | Ava | 85 |\n\n## Sorted for free\n\n**Pattern**\n\nThe latest three orders: `ORDER BY id DESC LIMIT 3`. Without an index, Postgres would read every row and sort them all to keep three.\n\nWith one, the keys are already in order: go down the right edge of the tree to the last leaf and read backwards. Three rows read, no sort at all.\n\n```sql\nSELECT * FROM orders\nORDER BY id DESC\nLIMIT 3;\n```\n\nResult (3 rows):\n\n| id | customer | total |\n| --- | --- | --- |\n| 118 | Ben | 80 |\n| 117 | Ava | 50 |\n| 116 | Dan | 95 |\n",
      "labs": [
        {
          "id": "btrees-lab",
          "title": "Try it: B-trees",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Sorted for free” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: orders(id, customer, total)\n\n",
          "setupSql": "CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, total INTEGER);\nINSERT INTO orders (id, customer, total) VALUES (101, 'Ava', 40);\nINSERT INTO orders (id, customer, total) VALUES (102, 'Ben', 120);\nINSERT INTO orders (id, customer, total) VALUES (103, 'Cleo', 75);\nINSERT INTO orders (id, customer, total) VALUES (104, 'Dan', 45);\nINSERT INTO orders (id, customer, total) VALUES (105, 'Ava', 60);\nINSERT INTO orders (id, customer, total) VALUES (106, 'Ben', 35);\nINSERT INTO orders (id, customer, total) VALUES (107, 'Cleo', 90);\nINSERT INTO orders (id, customer, total) VALUES (108, 'Dan', 25);\nINSERT INTO orders (id, customer, total) VALUES (109, 'Ava', 110);\nINSERT INTO orders (id, customer, total) VALUES (110, 'Ben', 55);\nINSERT INTO orders (id, customer, total) VALUES (111, 'Cleo', 70);\nINSERT INTO orders (id, customer, total) VALUES (112, 'Dan', 30);\nINSERT INTO orders (id, customer, total) VALUES (113, 'Ava', 85);\nINSERT INTO orders (id, customer, total) VALUES (114, 'Ben', 65);\nINSERT INTO orders (id, customer, total) VALUES (115, 'Cleo', 20);\nINSERT INTO orders (id, customer, total) VALUES (116, 'Dan', 95);\nINSERT INTO orders (id, customer, total) VALUES (117, 'Ava', 50);\nINSERT INTO orders (id, customer, total) VALUES (118, 'Ben', 80);",
          "expected": {
            "columns": [
              "id",
              "customer",
              "total"
            ],
            "rows": [
              [
                118,
                "Ben",
                80
              ],
              [
                117,
                "Ava",
                50
              ],
              [
                116,
                "Dan",
                95
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT * FROM orders\nORDER BY id DESC\nLIMIT 3;",
          "hint": "The query reads from `orders`. Compare the “Sorted for free” step above with the expected columns."
        }
      ],
      "sectionEn": "07 Indexes & Performance"
    },
    {
      "slug": "sql-composite-index",
      "titleEn": "Composite indexes",
      "order": 3,
      "contentEn": "Module 07 · Indexes & Performance. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price |\n| --- | --- | --- | --- |\n| 1 | Print | Art | 25 |\n| 2 | Frame | Art | 40 |\n| 3 | Canvas | Art | 90 |\n| 4 | Easel | Art | 120 |\n| 5 | Pillow | Bed | 30 |\n| 6 | Sheet | Bed | 55 |\n| 7 | Duvet | Bed | 85 |\n| 8 | Quilt | Bed | 110 |\n| 9 | Pen | Desk | 5 |\n| 10 | Tray | Desk | 20 |\n| 11 | Light | Desk | 45 |\n| 12 | Chair | Desk | 150 |\n\n## One index, two columns\n\n**Concept**\n\nThe product page filters by category, and often by price within it. One index can cover both: `(category, price)`. Its keys are pairs, sorted by category first and by price only within the same category.\n\nIt’s a phone book: sorted by last name, then by first name. Read along the leaves and all the Art is together, cheapest first, then all the Bed, then all the Desk.\n\n```sql\nCREATE INDEX products_category_price_idx\n  ON products (category, price);\n```\n\n## The first column: a short walk\n\n**Query**\n\nEverything in Bed sits in one stretch of leaves. Postgres descends to where Bed begins and walks right until the category changes.\n\nThis works for exactly the same reason a single-column index would: the first column alone is perfectly sorted.\n\n```sql\nSELECT name, category, price\nFROM products\nWHERE category = 'Bed';\n```\n\nResult (4 rows):\n\n| name | category | price |\n| --- | --- | --- |\n| Pillow | Bed | 30 |\n| Sheet | Bed | 55 |\n| Duvet | Bed | 85 |\n| Quilt | Bed | 110 |\n\n## Both columns: even shorter\n\n**Query**\n\nAdd a price limit and the range gets narrower. Within Bed the prices are sorted too, so the walk stops at the first one that’s $60 or more.\n\nAn equality on the first column, then a range on the second: that’s the shape a composite index serves best.\n\n```sql\nSELECT name, category, price\nFROM products\nWHERE category = 'Bed'\n  AND price < 60;\n```\n\nResult (2 rows):\n\n| name | category | price |\n| --- | --- | --- |\n| Pillow | Bed | 30 |\n| Sheet | Bed | 55 |\n\n## The second column alone can’t use it\n\n**Watch out**\n\nNow filter on price alone. Cheap things are scattered: a few at the start of Art, one in Bed, three at the start of Desk. The tree’s signposts are about categories, so there is nothing to descend by.\n\nThe only way to use the index is to read every leaf, which is no better than scanning the table. This is the **leftmost-prefix rule**: an index on `(a, b)` helps with `a`, or `a` and `b`, but not `b` on its own. A price search needs its own index on `(price)`.\n\n```sql\nSELECT name, category, price\nFROM products\nWHERE price < 50;\n```\n\nResult (6 rows):\n\n| name | category | price |\n| --- | --- | --- |\n| Print | Art | 25 |\n| Frame | Art | 40 |\n| Pillow | Bed | 30 |\n| Pen | Desk | 5 |\n| Tray | Desk | 20 |\n| Light | Desk | 45 |\n",
      "labs": [
        {
          "id": "composite-index-lab",
          "title": "Try it: Composite indexes",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “The second column alone can’t use it” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER);\nINSERT INTO products (id, name, category, price) VALUES (1, 'Print', 'Art', 25);\nINSERT INTO products (id, name, category, price) VALUES (2, 'Frame', 'Art', 40);\nINSERT INTO products (id, name, category, price) VALUES (3, 'Canvas', 'Art', 90);\nINSERT INTO products (id, name, category, price) VALUES (4, 'Easel', 'Art', 120);\nINSERT INTO products (id, name, category, price) VALUES (5, 'Pillow', 'Bed', 30);\nINSERT INTO products (id, name, category, price) VALUES (6, 'Sheet', 'Bed', 55);\nINSERT INTO products (id, name, category, price) VALUES (7, 'Duvet', 'Bed', 85);\nINSERT INTO products (id, name, category, price) VALUES (8, 'Quilt', 'Bed', 110);\nINSERT INTO products (id, name, category, price) VALUES (9, 'Pen', 'Desk', 5);\nINSERT INTO products (id, name, category, price) VALUES (10, 'Tray', 'Desk', 20);\nINSERT INTO products (id, name, category, price) VALUES (11, 'Light', 'Desk', 45);\nINSERT INTO products (id, name, category, price) VALUES (12, 'Chair', 'Desk', 150);",
          "expected": {
            "columns": [
              "name",
              "category",
              "price"
            ],
            "rows": [
              [
                "Print",
                "Art",
                25
              ],
              [
                "Frame",
                "Art",
                40
              ],
              [
                "Pillow",
                "Bed",
                30
              ],
              [
                "Pen",
                "Desk",
                5
              ],
              [
                "Tray",
                "Desk",
                20
              ],
              [
                "Light",
                "Desk",
                45
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT name, category, price\nFROM products\nWHERE price < 50;",
          "hint": "The query reads from `products`. Compare the “The second column alone can’t use it” step above with the expected columns."
        }
      ],
      "sectionEn": "07 Indexes & Performance"
    },
    {
      "slug": "sql-index-cost",
      "titleEn": "The cost of indexes",
      "order": 4,
      "contentEn": "Module 07 · Indexes & Performance. This lesson works with `products_name_idx`, `products`, `products_price_idx`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products_name_idx`**\n\n| name | row |\n| --- | --- |\n\n\n**`products`**\n\n| id | name | price |\n| --- | --- | --- |\n| 1 | Lamp | 40 |\n| 2 | Desk | 120 |\n| 3 | Chair | 75 |\n| 4 | Mug | 12 |\n| 5 | Rug | 60 |\n| 6 | Shelf | 90 |\n| 7 | Vase | 35 |\n| 8 | Stool | 45 |\n\n**`products_price_idx`**\n\n| price | row |\n| --- | --- |\n\n\n## Every index is another copy\n\n**Concept**\n\nThe admin wants products searchable by name and filterable by price, so the table has two indexes. Each one is a sorted copy of a column, with a pointer back to the row.\n\nReads get faster. But every copy has to stay exactly in step with the table, on every change, forever. That’s the price.\n\n```sql\nCREATE INDEX products_name_idx ON products (name);\nCREATE INDEX products_price_idx ON products (price);\n```\n\n## One INSERT, three writes\n\n**Database change**\n\nAdding one product means writing the row, then slotting an entry into *each* index at its sorted place: Bowl goes first by name, and second by price.\n\nOne `INSERT`, three writes. A table with five indexes pays six. On a table that’s written much more than it’s read, like a log, every index slows down every write.\n\n```sql\nINSERT INTO products (id, name, price)\nVALUES (9, 'Bowl', 18);\n\n-- the admin list re-reads:\nSELECT * FROM products;\n```\n\nResult (9 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 1 | Lamp | 40 |\n| 2 | Desk | 120 |\n| 3 | Chair | 75 |\n| 4 | Mug | 12 |\n| 5 | Rug | 60 |\n| 6 | Shelf | 90 |\n| 7 | Vase | 35 |\n| 8 | Stool | 45 |\n| 9 | Bowl | 18 |\n\n## An UPDATE can move entries\n\n**Database change**\n\nThe lamp goes up to $95. The row changes, and its entry in the price index has to move from between $35 and $45 to after $90, to keep the index sorted.\n\nThe name index doesn’t care: the lamp’s name didn’t change. So this update costs two writes. Updating a column that many indexes include costs more.\n\n```sql\nUPDATE products SET price = 95\nWHERE name = 'Lamp';\n\n-- the admin list re-reads:\nSELECT * FROM products;\n```\n\nResult (9 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 1 | Lamp | 95 |\n| 2 | Desk | 120 |\n| 3 | Chair | 75 |\n| 4 | Mug | 12 |\n| 5 | Rug | 60 |\n| 6 | Shelf | 90 |\n| 7 | Vase | 35 |\n| 8 | Stool | 45 |\n| 9 | Bowl | 18 |\n\n## Most rows match: skip the index\n\n**Watch out**\n\nA filter for everything over $15 matches eight of the nine products. Using the price index would mean reading eight entries and then jumping to eight rows scattered around the table.\n\nReading the whole table in order is cheaper, so Postgres’s planner ignores the index and scans. An index helps when it narrows things down a lot; when most rows match, it’s just extra work.\n\n```sql\nSELECT * FROM products\nWHERE price > 15;\n-- planner: Seq Scan on products\n```\n\nResult (8 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 9 | Bowl | 18 |\n| 7 | Vase | 35 |\n| 8 | Stool | 45 |\n| 5 | Rug | 60 |\n| 3 | Chair | 75 |\n| 6 | Shelf | 90 |\n| 1 | Lamp | 95 |\n| 2 | Desk | 120 |\n\n## Few rows match: use it\n\n**Pattern**\n\nOver $100, only the desk matches. Now the index wins easily: go to the end of the price index, read one entry, follow one pointer.\n\nThe planner makes this choice for every query, from statistics about how values are spread. Same table, same index, different filters, different plans. The last lesson shows how to see which one it picked.\n\n```sql\nSELECT * FROM products\nWHERE price > 100;\n-- planner: Index Scan using products_price_idx\n```\n\nResult (1 row):\n\n| id | name | price |\n| --- | --- | --- |\n| 2 | Desk | 120 |\n",
      "labs": [
        {
          "id": "index-cost-lab",
          "title": "Try it: The cost of indexes",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Few rows match: use it” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products_name_idx(name, row); products(id, name, price); products_price_idx(price, row)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);\nINSERT INTO products (id, name, price) VALUES (1, 'Lamp', 40);\nINSERT INTO products (id, name, price) VALUES (2, 'Desk', 120);\nINSERT INTO products (id, name, price) VALUES (3, 'Chair', 75);\nINSERT INTO products (id, name, price) VALUES (4, 'Mug', 12);\nINSERT INTO products (id, name, price) VALUES (5, 'Rug', 60);\nINSERT INTO products (id, name, price) VALUES (6, 'Shelf', 90);\nINSERT INTO products (id, name, price) VALUES (7, 'Vase', 35);\nINSERT INTO products (id, name, price) VALUES (8, 'Stool', 45);",
          "expected": {
            "columns": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                2,
                "Desk",
                120
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT * FROM products\nWHERE price > 100;\n-- planner: Index Scan using products_price_idx",
          "hint": "The query reads from `products_name_idx`, `products`, `products_price_idx`. Compare the “Few rows match: use it” step above with the expected columns."
        }
      ],
      "sectionEn": "07 Indexes & Performance"
    },
    {
      "slug": "sql-query-plan",
      "titleEn": "Reading a query plan",
      "order": 5,
      "contentEn": "Module 07 · Indexes & Performance. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total | placed_at |\n| --- | --- | --- | --- |\n| 101 | 1 | 40 | 2026-03-02 10:15 |\n| 102 | 3 | 120 | 2026-03-02 16:40 |\n| 103 | 1 | 75 | 2026-03-03 09:05 |\n| 104 | 3 | 45 | 2026-03-04 04:30 |\n| 105 | 2 | 60 | 2026-03-04 13:20 |\n| 106 | 2 | 35 | 2026-04-01 11:00 |\n| 107 | 1 | 90 | 2026-04-02 18:45 |\n| 108 | 3 | 25 | 2026-04-03 08:10 |\n\n## A slow page\n\n**Concept**\n\nThe **Top customers** report takes almost two seconds to load. The tables here show a few sample rows, but the real ones hold 50,000 customers and two million orders.\n\nThe query looks reasonable. To find out where the time goes, don’t guess: ask Postgres how it runs the query.\n\n```sql\nSELECT customers.name, SUM(orders.total) AS spent\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.placed_at >= '2026-04-01'\nGROUP BY customers.name\nORDER BY spent DESC\nLIMIT 10;\n```\n\nResult (3 rows):\n\n| name | spent |\n| --- | --- |\n| Ava | 90 |\n| Ben | 35 |\n| Cleo | 25 |\n\n## EXPLAIN shows the plan\n\n**Query**\n\n`EXPLAIN` prints the **plan**: the steps Postgres will take, as a tree. Read it from the bottom up. Data starts at the leaves (scans of the two tables), flows up through the join and the grouping, and leaves through the `Limit` at the top.\n\nEach step shows how many rows the planner *expects*. These are estimates from table statistics; nothing has run yet.\n\n```sql\nEXPLAIN\nSELECT customers.name, SUM(orders.total) AS spent\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.placed_at >= '2026-04-01'\nGROUP BY customers.name\nORDER BY spent DESC\nLIMIT 10;\n```\n\n## EXPLAIN ANALYZE times each step\n\n**Query**\n\n`EXPLAIN ANALYZE` really runs the query and reports what happened at every step: actual rows and time. The steps light up in the order they run, bottom up.\n\nOne step dominates. The **Seq Scan on orders** reads all two million orders to keep the 38,500 from April: 1.7 seconds of the 1.9. Everything above it is quick. That’s the step to fix.\n\n```sql\nEXPLAIN ANALYZE\nSELECT customers.name, SUM(orders.total) AS spent\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.placed_at >= '2026-04-01'\nGROUP BY customers.name\nORDER BY spent DESC\nLIMIT 10;\n```\n\n## Fix the slow step, check again\n\n**Pattern**\n\nAn index on `placed_at` lets Postgres jump to April’s orders instead of reading them all. Run `EXPLAIN ANALYZE` again to confirm the planner uses it.\n\nIt does: the scan became an **Index Scan** taking 48 ms, and the page loads in a quarter of a second. That’s the loop: measure, find the expensive step, fix it, measure again.\n\n```sql\nCREATE INDEX orders_placed_at_idx\n  ON orders (placed_at);\n\nEXPLAIN ANALYZE\nSELECT customers.name, SUM(orders.total) AS spent\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.placed_at >= '2026-04-01'\nGROUP BY customers.name\nORDER BY spent DESC\nLIMIT 10;\n```\n",
      "labs": [
        {
          "id": "query-plan-lab",
          "title": "Try it: Reading a query plan",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “A slow page” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total, placed_at)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "spent"
            ],
            "rows": [
              [
                "Ava",
                90
              ],
              [
                "Ben",
                35
              ],
              [
                "Cleo",
                25
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT customers.name, SUM(orders.total) AS spent\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.placed_at >= '2026-04-01'\nGROUP BY customers.name\nORDER BY spent DESC\nLIMIT 10;",
          "hint": "The query reads from `customers`, `orders`. Compare the “A slow page” step above with the expected columns."
        }
      ],
      "sectionEn": "07 Indexes & Performance"
    },
    {
      "slug": "sql-sql-injection",
      "titleEn": "SQL injection & parameters",
      "order": 6,
      "contentEn": "Module 08 · Databases in Real Apps. This lesson works with `customers`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | email |\n| --- | --- | --- |\n| 1 | Ava | ava@mail.com |\n| 2 | Ben | ben@mail.com |\n| 3 | Cleo | cleo@mail.com |\n| 4 | Dan | dan@mail.com |\n| 5 | Eve | eve@mail.com |\n| 6 | Finn | finn@mail.com |\n\n## The app glues text into SQL\n\n**Concept**\n\nThe support tool has a lookup box. Its code builds the query by gluing strings together: the start of the query, then whatever was typed, then a closing quote.\n\nType `Ava` and the result is a perfectly normal query. The typed text lands between the quotes, Postgres compares names against it, and Ava comes back.\n\n```sql\n// in the app\nconst sql = \"SELECT name, email FROM customers \" +\n            \"WHERE name = '\" + input + \"'\";\ndb.query(sql);\n```\n\n## Input that rewrites the query\n\n**Watch out**\n\nNow someone types `' OR '1'='1`. Glued in, the first quote closes the string early, and the rest is no longer text: it’s SQL. The condition becomes `name = '' OR '1'='1'`, which is true for every row.\n\nThe `WHERE` gate swings open and every customer’s email floods onto the page. With a little more typing the same hole can read other tables, change data or drop them. This is **SQL injection**.\n\n## Parameters keep data as data\n\n**Pattern**\n\nThe fix is not to clean up the input, but to stop mixing it into the text. The query is sent with a placeholder, `$1`, and the value travels separately as a **parameter**.\n\nPostgres reads the query’s shape first, then fills `$1` in as a sealed value. However many quotes it contains, it can only ever be a name to compare against. Nobody is called `' OR '1'='1`, so nothing comes back.\n\n```sql\n// in the app\ndb.query(\n  \"SELECT name, email FROM customers WHERE name = $1\",\n  [input]\n);\n```\n\n## Same code for every search\n\n**Pattern**\n\nNormal searches work exactly as before: the sealed value `Ava` matches Ava.\n\nEvery database library has placeholders (`$1`, `?` or `:name`), and ORMs use them for you. The rule is simple: never build SQL by pasting in text a user could have typed. Parameters also let Postgres reuse the plan for repeated queries, so they’re faster too.\n",
      "sectionEn": "08 Databases in Real Apps"
    },
    {
      "slug": "sql-n-plus-one",
      "titleEn": "N+1 queries",
      "order": 7,
      "contentEn": "Module 08 · Databases in Real Apps. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## One query for the list\n\n**Concept**\n\nThe orders page shows each order with the customer’s name. The first query is fine: one round trip fetches the whole list.\n\nBut orders only store `customer_id`. To print names, the page still needs something from `customers`, and how it gets them is where pages quietly get slow.\n\n```sql\nSELECT id, customer_id, total\nFROM orders;\n```\n\nResult (8 rows):\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## One more query per card\n\n**Watch out**\n\nA typical loop: for each order, look up its customer. Each card sends its own small query, and the requests rain down on `customers` one after another.\n\nThat’s the **N+1** pattern: one query for the list, plus one per row. Each is fast, but every one is a round trip. With 100 orders it’s 101 queries, and ORMs do this behind your back when you touch `order.customer.name` in a loop.\n\n```sql\nSELECT id, customer_id, total FROM orders;\n-- then, for every card:\nSELECT name FROM customers WHERE id = $1;  -- × 8\n```\n\nResult: no rows.\n\n## One query with a JOIN\n\n**Pattern**\n\nAsk for the names in the same query. The join pairs every order with its customer inside the database, and the page gets everything it needs in one round trip.\n\nOne arrow instead of nine, and still one with 100 orders or 10,000. The cards look exactly the same.\n\n```sql\nSELECT orders.id, customers.name, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id;\n```\n\nResult (8 rows):\n\n| id | name | total |\n| --- | --- | --- |\n| 101 | Ava | 40 |\n| 102 | Cleo | 120 |\n| 103 | Ava | 75 |\n| 104 | Cleo | 45 |\n| 105 | Ben | 60 |\n| 106 | Ben | 35 |\n| 107 | Ava | 90 |\n| 108 | Cleo | 25 |\n\n## Or two queries with IN\n\n**Pattern**\n\nWhen a join is awkward (the names come from another service, or the ORM loads related rows separately), fetch them in one batch instead: collect the customer ids from the list, then one query with `IN`.\n\nTwo queries no matter how many cards. ORMs call this **eager loading** (`include`, `prefetch_related`, `joinedload`): turn it on for any list that shows related data.\n\n```sql\nSELECT id, customer_id, total FROM orders;\nSELECT id, name FROM customers\nWHERE id IN (1, 2, 3);\n```\n\nResult (3 rows):\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n",
      "labs": [
        {
          "id": "n-plus-one-lab",
          "title": "Try it: N+1 queries",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “One query with a JOIN” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "id",
              "name",
              "total"
            ],
            "rows": [
              [
                101,
                "Ava",
                40
              ],
              [
                102,
                "Cleo",
                120
              ],
              [
                103,
                "Ava",
                75
              ],
              [
                104,
                "Cleo",
                45
              ],
              [
                105,
                "Ben",
                60
              ],
              [
                106,
                "Ben",
                35
              ],
              [
                107,
                "Ava",
                90
              ],
              [
                108,
                "Cleo",
                25
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT orders.id, customers.name, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “One query with a JOIN” step above with the expected columns."
        }
      ],
      "sectionEn": "08 Databases in Real Apps"
    },
    {
      "slug": "sql-pagination",
      "titleEn": "Pagination that holds up",
      "order": 8,
      "contentEn": "Module 08 · Databases in Real Apps. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name |\n| --- | --- |\n| 1 | Lamp |\n| 2 | Desk |\n| 3 | Chair |\n| 4 | Mug |\n| 5 | Rug |\n| 6 | Shelf |\n| 7 | Vase |\n| 8 | Stool |\n| 9 | Bowl |\n| 10 | Clock |\n| 11 | Plant |\n| 12 | Frame |\n\n## Page 1: the newest four\n\n**Concept**\n\nThe **New arrivals** list shows products newest first, four at a time, loading the next page as you scroll. Page 1 is the top four rows: products 12 to 9.\n\nThe result card keeps every row and draws the page as a window between cut lines, so you can see which rows a page gets.\n\n```sql\nSELECT * FROM products\nORDER BY id DESC\nLIMIT 4;\n```\n\nResult (4 rows):\n\n| id | name |\n| --- | --- |\n| 12 | Frame |\n| 11 | Plant |\n| 10 | Clock |\n| 9 | Bowl |\n\n## Page 2: skip four with OFFSET\n\n**Query**\n\nThe usual way to get page 2 is `OFFSET 4`: sort the same way, skip the first four rows, take the next four. Products 8 to 5.\n\nThe window is defined by position: “rows 5 to 8 of whatever the list is right now”. That works as long as the list doesn’t change between pages.\n\n```sql\nSELECT * FROM products\nORDER BY id DESC\nLIMIT 4 OFFSET 4;\n```\n\nResult (4 rows):\n\n| id | name |\n| --- | --- |\n| 8 | Stool |\n| 7 | Vase |\n| 6 | Shelf |\n| 5 | Rug |\n\n## A new product shifts everything\n\n**Watch out**\n\nYou’ve read page 1 when a new product is added. Every row slides down one place, but the window stays where it was. When you scroll to page 2, its first row is product 9, which was the last thing on page 1.\n\nYou see Bowl twice, and product 5 has been pushed to page 3. On a busy feed this happens constantly.\n\n```sql\nINSERT INTO products (id, name) VALUES (13, 'Kettle');\n\n-- you scroll on, and the page asks:\nSELECT * FROM products\nORDER BY id DESC\nLIMIT 4 OFFSET 4;\n```\n\nResult (4 rows):\n\n| id | name |\n| --- | --- |\n| 9 | Bowl |\n| 8 | Stool |\n| 7 | Vase |\n| 6 | Shelf |\n\n## A removed product hides another\n\n**Watch out**\n\nThe opposite happens when something is removed. Start again from a fresh page 1 (13 to 10), then product 10 sells out and disappears. Every row below it slides *up* one place.\n\nPage 2 now starts at product 8. Product 9 moved up into page 1’s window after you’d already left it, so you never see it at all.\n\n```sql\n-- page 1 showed 13, 12, 11, 10; then:\nDELETE FROM products WHERE id = 10;\n\nSELECT * FROM products\nORDER BY id DESC\nLIMIT 4 OFFSET 4;\n```\n\nResult (4 rows):\n\n| id | name |\n| --- | --- |\n| 8 | Stool |\n| 7 | Vase |\n| 6 | Shelf |\n| 5 | Rug |\n\n## Keyset: carry on after the last row\n\n**Pattern**\n\nInstead of counting rows to skip, remember where you stopped: page 1 ended at product 9, so page 2 is “the newest four with an id below 9”. That’s **keyset pagination**.\n\nThe page is anchored to a row, not a position. Products can be added above or removed elsewhere and page 2 is still 8 to 5. It’s faster too: the primary-key index jumps straight to id 9, while `OFFSET 10000` has to read and throw away ten thousand rows.\n\n```sql\n-- page 1 (13, 12, 11, 9) ended at id 9\nSELECT * FROM products\nWHERE id < 9\nORDER BY id DESC\nLIMIT 4;\n```\n\nResult (4 rows):\n\n| id | name |\n| --- | --- |\n| 8 | Stool |\n| 7 | Vase |\n| 6 | Shelf |\n| 5 | Rug |\n",
      "labs": [
        {
          "id": "pagination-lab",
          "title": "Try it: Pagination that holds up",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Keyset: carry on after the last row” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO products (id, name) VALUES (1, 'Lamp');\nINSERT INTO products (id, name) VALUES (2, 'Desk');\nINSERT INTO products (id, name) VALUES (3, 'Chair');\nINSERT INTO products (id, name) VALUES (4, 'Mug');\nINSERT INTO products (id, name) VALUES (5, 'Rug');\nINSERT INTO products (id, name) VALUES (6, 'Shelf');\nINSERT INTO products (id, name) VALUES (7, 'Vase');\nINSERT INTO products (id, name) VALUES (8, 'Stool');\nINSERT INTO products (id, name) VALUES (9, 'Bowl');\nINSERT INTO products (id, name) VALUES (10, 'Clock');\nINSERT INTO products (id, name) VALUES (11, 'Plant');\nINSERT INTO products (id, name) VALUES (12, 'Frame');",
          "expected": {
            "columns": [
              "id",
              "name"
            ],
            "rows": [
              [
                8,
                "Stool"
              ],
              [
                7,
                "Vase"
              ],
              [
                6,
                "Shelf"
              ],
              [
                5,
                "Rug"
              ]
            ]
          },
          "orderMatters": true,
          "solution": "-- page 1 (13, 12, 11, 9) ended at id 9\nSELECT * FROM products\nWHERE id < 9\nORDER BY id DESC\nLIMIT 4;",
          "hint": "The query reads from `products`. Compare the “Keyset: carry on after the last row” step above with the expected columns."
        }
      ],
      "sectionEn": "08 Databases in Real Apps"
    },
    {
      "slug": "sql-two-users",
      "titleEn": "Two users at once",
      "order": 9,
      "contentEn": "Module 08 · Databases in Real Apps. This lesson works with `products`, `orders`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | stock |\n| --- | --- | --- |\n| 1 | Lamp | 1 |\n| 2 | Desk | 3 |\n\n**`orders`**\n\n| id | product | buyer |\n| --- | --- | --- |\n\n\n## Two shoppers, one lamp left\n\n**Concept**\n\nOne desk lamp is left. Ava and Ben open its page at the same moment, and each page asks the database for the stock. Both get the same answer: 1.\n\nEach window now holds its own copy of that number, and nothing tells either of them when it stops being true.\n\n```sql\n-- Ava's page and Ben's page, at the same moment:\nSELECT stock FROM products WHERE id = 1;  -- 1\nSELECT stock FROM products WHERE id = 1;  -- 1\n```\n\nResult (1 row):\n\n| stock |\n| --- |\n| 1 |\n\n## Both buy it\n\n**Watch out**\n\nBoth press **Buy**. Each page worked out the new stock itself, 1 − 1 = 0, and writes that number back. Both updates succeed, both orders are saved, and both shoppers see a confirmation.\n\nThe stock says 0, but two orders exist for one lamp. Ben’s update overwrote Ava’s with the same stale arithmetic. This is a **lost update**, and it only shows up when two people act at once.\n\n```sql\n-- each page: \"1 left, so set it to 1 - 1\"\nUPDATE products SET stock = 0 WHERE id = 1;  -- Ava\nINSERT INTO orders VALUES (1, 'Lamp', 'Ava');\nUPDATE products SET stock = 0 WHERE id = 1;  -- Ben\nINSERT INTO orders VALUES (2, 'Lamp', 'Ben');\n```\n\n## Let the database do the sum\n\n**Pattern**\n\nRewind, and change what the pages send. Instead of computing the stock themselves, they ask the database to do it: `SET stock = stock - 1`, and only `WHERE … stock > 0`.\n\nAva’s update gets there first and changes the row, still uncommitted. Ben’s update has to change the same row, so Postgres makes it wait until Ava’s transaction is done.\n\n```sql\n-- rewind: 1 lamp, no orders. Both pages now send:\nUPDATE products SET stock = stock - 1\nWHERE id = 1 AND stock > 0;\n-- Ava's runs first; Ben's has to wait for her row\n```\n\n## The second update finds nothing\n\n**Pattern**\n\nAva commits: the stock is 0 and her order is saved. Ben’s update wakes up, re-checks `stock > 0` against the new value, and matches no row: `UPDATE 0`.\n\nHis page sees that nothing changed and shows **Sold out** instead of taking his money. One lamp, one order. The rule of thumb: never read a value, change it in the app and write it back; let one statement check and change it together.\n\n```sql\n-- Ava commits: stock is 0, her order is saved.\n-- Ben's update wakes up and checks again:\nUPDATE products SET stock = stock - 1\nWHERE id = 1 AND stock > 0;   -- UPDATE 0\n-- 0 rows changed: Ben's page says \"Sold out\"\n```\n",
      "labs": [
        {
          "id": "two-users-lab",
          "title": "Try it: Two users at once",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Two shoppers, one lamp left” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, stock); orders(id, product, buyer)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, stock INTEGER);\nINSERT INTO products (id, name, stock) VALUES (1, 'Lamp', 1);\nINSERT INTO products (id, name, stock) VALUES (2, 'Desk', 3);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, product TEXT, buyer TEXT);",
          "expected": {
            "columns": [
              "stock"
            ],
            "rows": [
              [
                1
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- Ava's page and Ben's page, at the same moment:\nSELECT stock FROM products WHERE id = 1;  -- 1\nSELECT stock FROM products WHERE id = 1;  -- 1",
          "hint": "The query reads from `products`, `orders`. Compare the “Two shoppers, one lamp left” step above with the expected columns."
        }
      ],
      "sectionEn": "08 Databases in Real Apps"
    },
    {
      "slug": "sql-live-schema",
      "titleEn": "Changing a live schema",
      "order": 10,
      "contentEn": "Module 08 · Databases in Real Apps. This lesson works with `users`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`users`**\n\n| id | fullname | email |\n| --- | --- | --- |\n| 1 | Ava Stone | ava@mail.com |\n| 2 | Ben Ortiz | ben@mail.com |\n| 3 | Cleo Park | cleo@mail.com |\n\n## The live app reads fullname\n\n**Concept**\n\nThe account page greets people by `fullname`. The team wants to rename the column to `name`. The app is live: requests arrive every second, from code that says `fullname`.\n\nA migration and a new app version can’t go live at the same instant. Something always runs first, and whatever runs in between must still work.\n\n```sql\n-- app v1, on every page view:\nSELECT fullname FROM users WHERE id = $1;\n```\n\nResult: no rows.\n\n## Rename in one go: the page breaks\n\n**Watch out**\n\nThe quick way: rename the column, then deploy the app that uses the new name. The rename takes milliseconds, and from that moment every request from the old app fails: *column \"fullname\" does not exist*.\n\nThe site is down until the new version finishes rolling out, and any old server still running keeps failing. Doing it the other way round breaks the new app instead.\n\n```sql\nALTER TABLE users RENAME COLUMN fullname TO name;\n\n-- app v1 is still running:\nSELECT fullname FROM users WHERE id = $1;\n```\n\n```text\nError: no such column: fullname\n```\n\n## Expand: add the new column\n\n**Pattern**\n\nRewind and go in steps that each leave the live app working. First, **expand**: add `name` next to `fullname`. Adding a column with no default is instant and changes nothing for v1, which never asks for it.\n\nThe new column is empty for now. The old app keeps reading `fullname`, and the page stays up.\n\n```sql\n-- rewind, and go in small safe steps:\nALTER TABLE users ADD COLUMN name text;\n```\n\n## Copy the data across\n\n**Database change**\n\nNext, fill the new column from the old one. On a big table you’d do it in batches so no single statement locks too much at once.\n\nUntil the switch, writes must keep both columns in step, by having the app write both or with a trigger. The page still reads `fullname` and still works.\n\n```sql\nUPDATE users SET name = fullname;\n-- (and keep both in step for new sign-ups until v2 is out)\n```\n\n```text\nError: no such column: fullname\n```\n\n## Switch the app over\n\n**Database change**\n\nNow deploy the app version that reads `name`. Both columns hold the same values, so it doesn’t matter which servers have the new code yet: old and new versions both work while the rollout happens.\n\n```sql\n-- deploy app v2:\nSELECT name FROM users WHERE id = $1;\n```\n\nResult: no rows.\n\n## Contract: drop the old column\n\n**Pattern**\n\nFinally, **contract**: when no running code mentions `fullname`, drop it. The rename is complete, and at no point was the page broken.\n\nIt takes four deploys instead of one. This **expand, migrate, contract** pattern is how renames, type changes and splitting columns are done on databases that can’t go offline.\n\n```sql\n-- once nothing reads fullname any more:\nALTER TABLE users DROP COLUMN fullname;\n```\n\n```text\nError: no such column: \"fullname\"\n```\n",
      "sectionEn": "08 Databases in Real Apps"
    },
    {
      "slug": "sql-normalization",
      "titleEn": "Normalization",
      "order": 11,
      "contentEn": "Module 09 · Designing Tables. This lesson works with `orders_wide`, `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`orders_wide`**\n\n| id | customer | city | item | total |\n| --- | --- | --- | --- | --- |\n| 101 | Ava | Paris | Lamp | 40 |\n| 102 | Ben | Oslo | Desk | 120 |\n| 103 | Ava | Paris | Rug | 60 |\n| 104 | Cleo | Lima | Mug | 12 |\n| 105 | Ben | Oslo | Vase | 35 |\n| 106 | Ava | Paris | Chair | 75 |\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n\n\n## One table for everything\n\n**Concept**\n\nThe first version of the shop kept everything in one table: each order with the customer’s name and city written out in full. The customers page lists who we ship to with `DISTINCT`.\n\nLook at the table: Ava’s city is stored three times, Ben’s twice. Nothing is wrong yet. But one fact (where Ava lives) now lives in three places, and nothing makes them agree.\n\n```sql\nSELECT DISTINCT customer, city\nFROM orders_wide;\n```\n\nResult (3 rows):\n\n| customer | city |\n| --- | --- |\n| Ava | Paris |\n| Ben | Oslo |\n| Cleo | Lima |\n\n## Update one copy, and the copies disagree\n\n**Watch out**\n\nAva moves to Lyon, and support changes the city on her latest order. The other two rows still say Paris.\n\nNow the database holds two answers to one question, and the customers page shows Ava twice. Which address do we ship to? This is an **update anomaly**: changing a fact means finding and changing every copy of it.\n\n```sql\n-- Ava moves; support edits her latest order:\nUPDATE orders_wide SET city = 'Lyon' WHERE id = 106;\n\nSELECT DISTINCT customer, city FROM orders_wide;\n```\n\nResult (4 rows):\n\n| customer | city |\n| --- | --- |\n| Ava | Paris |\n| Ben | Oslo |\n| Cleo | Lima |\n| Ava | Lyon |\n\n## Delete an order, forget a customer\n\n**Watch out**\n\nCleo cancels her only order. Deleting that row deletes the only place her name and city were stored, so she vanishes from the customers page as well.\n\nThe reverse is just as bad: a new customer can’t be recorded until they’ve ordered something. Facts about customers are trapped inside rows about orders.\n\n```sql\n-- Cleo cancels her only order:\nDELETE FROM orders_wide WHERE id = 104;\n\nSELECT DISTINCT customer, city FROM orders_wide;\n```\n\nResult (3 rows):\n\n| customer | city |\n| --- | --- |\n| Ava | Paris |\n| Ben | Oslo |\n| Ava | Lyon |\n\n## Split it: one fact, one place\n\n**Pattern**\n\nStart again with two tables. Facts about a customer go in `customers`, once each. Facts about an order go in `orders`, which points at its customer by `customer_id` instead of copying their details.\n\nThe wide table splits in two: three customer rows, six order rows, and a line from each order to the one row that knows the customer’s city. Splitting tables so each fact is stored once is called **normalization**.\n\n```sql\nCREATE TABLE customers (id int PRIMARY KEY, name text, city text);\nCREATE TABLE orders (\n  id int PRIMARY KEY,\n  customer_id int REFERENCES customers (id),\n  item text, total int\n);\n```\n\n## Now one update is enough\n\n**Database change**\n\nAva moves again. This time there is exactly one place to change: her row in `customers`. All three of her orders read the city through their link, so every one of them shows Lyon at once.\n\nAnd Cleo can cancel her order without being forgotten: her customer row doesn’t depend on it. The price is a join whenever you want orders and cities together, which is what joins are for.\n\n```sql\nUPDATE customers SET city = 'Lyon' WHERE id = 1;\n\n-- every order reads the city through the join:\nSELECT orders.id, customers.name, customers.city, orders.item\nFROM orders JOIN customers ON customers.id = orders.customer_id;\n```\n\nResult: no rows.\n",
      "labs": [
        {
          "id": "normalization-lab",
          "title": "Try it: Normalization",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “One table for everything” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: orders_wide(id, customer, city, item, total); customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE orders_wide (id INTEGER PRIMARY KEY, customer TEXT, city TEXT, item TEXT, total INTEGER);\nINSERT INTO orders_wide (id, customer, city, item, total) VALUES (101, 'Ava', 'Paris', 'Lamp', 40);\nINSERT INTO orders_wide (id, customer, city, item, total) VALUES (102, 'Ben', 'Oslo', 'Desk', 120);\nINSERT INTO orders_wide (id, customer, city, item, total) VALUES (103, 'Ava', 'Paris', 'Rug', 60);\nINSERT INTO orders_wide (id, customer, city, item, total) VALUES (104, 'Cleo', 'Lima', 'Mug', 12);\nINSERT INTO orders_wide (id, customer, city, item, total) VALUES (105, 'Ben', 'Oslo', 'Vase', 35);\nINSERT INTO orders_wide (id, customer, city, item, total) VALUES (106, 'Ava', 'Paris', 'Chair', 75);\nCREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id TEXT, item TEXT, total TEXT);",
          "expected": {
            "columns": [
              "customer",
              "city"
            ],
            "rows": [
              [
                "Ava",
                "Paris"
              ],
              [
                "Ben",
                "Oslo"
              ],
              [
                "Cleo",
                "Lima"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT DISTINCT customer, city\nFROM orders_wide;",
          "hint": "The query reads from `orders_wide`, `customers`, `orders`. Compare the “One table for everything” step above with the expected columns."
        }
      ],
      "sectionEn": "09 Designing Tables"
    },
    {
      "slug": "sql-many-to-many",
      "titleEn": "One-to-many & many-to-many",
      "order": 12,
      "contentEn": "Module 09 · Designing Tables. This lesson works with `students`, `enrolments`, `courses`, linked by `undefined` → `undefined`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`students`**\n\n| id | name | course_id |\n| --- | --- | --- |\n| 1 | Ava | 1 |\n| 2 | Ben | 1 |\n| 3 | Cleo | 3 |\n| 4 | Dan | 1 |\n\n**`enrolments`**\n\n| id | student_id | course_id |\n| --- | --- | --- |\n\n\n**`courses`**\n\n| id | title | room |\n| --- | --- | --- |\n| 1 | Math | A1 |\n| 2 | Art | B2 |\n| 3 | Music | C3 |\n\n## One-to-many: a key on the many side\n\n**Concept**\n\nA school app starts simple: each student takes one course. That’s **one-to-many**: one course has many students, each student has one course. The key goes on the “many” side: `students.course_id` points at the course.\n\nThree students point at Math, one at Music. It’s the same shape as orders pointing at customers.\n\n```sql\n-- students: course_id int REFERENCES courses (id)\nSELECT students.name, courses.title, courses.room\nFROM students\nJOIN courses ON courses.id = students.course_id;\n```\n\nResult (4 rows):\n\n| name | title | room |\n| --- | --- | --- |\n| Ava | Math | A1 |\n| Ben | Math | A1 |\n| Cleo | Music | C3 |\n| Dan | Math | A1 |\n\n## A student takes two courses\n\n**Watch out**\n\nThen Ava signs up for Art as well. Her row has one `course_id` cell, and it can only hold one course. Writing 2 there would drop her from Math.\n\nThe tempting fixes are both traps. A text list like `'1,2'` can’t be joined, checked by a foreign key or indexed. Extra columns (`course_id_2`, `_3`…) cap the number of courses and make every query check them all. Students and courses are **many-to-many**: neither side can hold the key.\n\n```sql\n-- Ava also signs up for Art. Where does it go?\nUPDATE students SET course_id = 2 WHERE id = 1;  -- replaces Math\n-- course_id = '1,2'?  course_id_2?  Neither works.\n```\n\n## A table of pairs\n\n**Pattern**\n\nGive the relationship its own table. Each row of `enrolments` is one pair: this student takes this course. It holds two foreign keys, one pointing each way, and `UNIQUE` stops the same pair being entered twice.\n\nAva has two rows, so she takes two courses. Math appears in three rows, so it has three students. Any number on either side, and the student and course tables stay exactly as they were. This is a **junction table**.\n\n```sql\nCREATE TABLE enrolments (\n  id int PRIMARY KEY,\n  student_id int REFERENCES students (id),\n  course_id  int REFERENCES courses (id),\n  UNIQUE (student_id, course_id)\n);\n```\n\n## Ava’s timetable\n\n**Query**\n\nTo read across, join twice: from the student to their enrolments, and from each enrolment to its course. Ava’s two pairs lead to Math and Art.\n\nThe junction table sits in the middle of every question about the relationship. It costs one extra join, and it can hold any number of links.\n\n```sql\nSELECT students.name, courses.title, courses.room\nFROM students\nJOIN enrolments ON enrolments.student_id = students.id\nJOIN courses    ON courses.id = enrolments.course_id\nWHERE students.name = 'Ava';\n```\n\nResult: no rows.\n\n## Read it from the other side\n\n**Pattern**\n\nThe same table answers the question the other way round: who is in Math? Start from the course, through its enrolments, to the students: Ava, Ben and Dan.\n\nJunction tables are everywhere: products and orders (order lines), users and groups (memberships), posts and tags. They often grow columns of their own, like a grade or a joined-on date, because those facts belong to the pair, not to either side.\n\n```sql\nSELECT courses.title, students.name\nFROM courses\nJOIN enrolments ON enrolments.course_id = courses.id\nJOIN students   ON students.id = enrolments.student_id\nWHERE courses.title = 'Math';\n```\n\nResult: no rows.\n",
      "labs": [
        {
          "id": "many-to-many-lab",
          "title": "Try it: One-to-many & many-to-many",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “One-to-many: a key on the many side” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: students(id, name, course_id); enrolments(id, student_id, course_id); courses(id, title, room)\n\n",
          "setupSql": "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, course_id INTEGER);\nINSERT INTO students (id, name, course_id) VALUES (1, 'Ava', 1);\nINSERT INTO students (id, name, course_id) VALUES (2, 'Ben', 1);\nINSERT INTO students (id, name, course_id) VALUES (3, 'Cleo', 3);\nINSERT INTO students (id, name, course_id) VALUES (4, 'Dan', 1);\nCREATE TABLE enrolments (id INTEGER PRIMARY KEY, student_id TEXT, course_id TEXT);\nCREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT, room TEXT);\nINSERT INTO courses (id, title, room) VALUES (1, 'Math', 'A1');\nINSERT INTO courses (id, title, room) VALUES (2, 'Art', 'B2');\nINSERT INTO courses (id, title, room) VALUES (3, 'Music', 'C3');",
          "expected": {
            "columns": [
              "name",
              "title",
              "room"
            ],
            "rows": [
              [
                "Ava",
                "Math",
                "A1"
              ],
              [
                "Ben",
                "Math",
                "A1"
              ],
              [
                "Cleo",
                "Music",
                "C3"
              ],
              [
                "Dan",
                "Math",
                "A1"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- students: course_id int REFERENCES courses (id)\nSELECT students.name, courses.title, courses.room\nFROM students\nJOIN courses ON courses.id = students.course_id;",
          "hint": "The query reads from `students`, `enrolments`, `courses`. Compare the “One-to-many: a key on the many side” step above with the expected columns."
        }
      ],
      "sectionEn": "09 Designing Tables"
    },
    {
      "slug": "sql-choosing-keys",
      "titleEn": "Choosing keys",
      "order": 13,
      "contentEn": "Module 09 · Designing Tables. This lesson works with `customers`, `orders`, linked by `undefined` → `undefined`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| email | name |\n| --- | --- |\n| ava@old.com | Ava |\n| ben@mail.com | Ben |\n\n**`orders`**\n\n| id | customer_email | total |\n| --- | --- | --- |\n| 101 | ava@old.com | 40 |\n| 102 | ben@mail.com | 120 |\n| 103 | ava@old.com | 75 |\n| 104 | ava@old.com | 90 |\n\n## Customers keyed by email\n\n**Concept**\n\nAn email is unique per customer, so this shop made it the primary key, and each order stores the email of whoever placed it. Ava’s account page joins on it to list her three orders.\n\nThe keys are coloured by value: every order carrying `ava@old.com` matches Ava’s row in colour, and a line ties each one to her.\n\n```sql\n-- customers: email text PRIMARY KEY\n-- orders: customer_email text\nSELECT customers.name, orders.id, orders.total\nFROM customers\nLEFT JOIN orders ON orders.customer_email = customers.email\nWHERE customers.name = 'Ava';\n```\n\nResult (3 rows):\n\n| name | id | total |\n| --- | --- | --- |\n| Ava | 101 | 40 |\n| Ava | 103 | 75 |\n| Ava | 104 | 90 |\n\n## Ava changes her email\n\n**Watch out**\n\nAva gets a new email address and updates her profile. Her key changes, but her three orders still say `ava@old.com`, which now belongs to nobody. Their lines dangle: they point at the table and find no row.\n\nHer account page shows no orders. (With a foreign key declared, Postgres would have refused the update instead, leaving Ava stuck with her old email.)\n\n```sql\nUPDATE customers SET email = 'ava@new.com'\nWHERE email = 'ava@old.com';\n\n-- her account page asks again:\nSELECT customers.name, orders.id, orders.total\nFROM customers\nLEFT JOIN orders ON orders.customer_email = customers.email\nWHERE customers.name = 'Ava';\n```\n\nResult (1 row):\n\n| name | id | total |\n| --- | --- | --- |\n| Ava | NULL | NULL |\n\n## Cascading the change\n\n**Pattern**\n\n`ON UPDATE CASCADE` follows the change into every row that points at the old value. Her three orders are rewritten, and the lines reconnect.\n\nIt works, but one profile edit just rewrote four rows, and would rewrite every invoice, review and log line that stores her email. And a key that people can see and change, like an email, will change.\n\n```sql\n-- orders.customer_email REFERENCES customers (email)\n--   ON UPDATE CASCADE\nUPDATE customers SET email = 'ava@new.com'\nWHERE email = 'ava@old.com';   -- + 3 order rows\n```\n\n## A key that means nothing\n\n**Pattern**\n\nStart again with a plain number as the key. `id` is generated by the database, shown to nobody, and means nothing, so there is never a reason to change it. Orders point at the id.\n\nThe email is still unique (a `UNIQUE` constraint keeps that rule), but it’s just a column now, like the name.\n\n```sql\n-- customers: id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n--            email text UNIQUE\n-- orders: customer_id int REFERENCES customers (id)\n```\n\n## Change the email again\n\n**Database change**\n\nAva changes her email again. One cell in one row changes. Her orders point at id 1, which didn’t move, so every line stays connected and her account page still lists all three.\n\nThat’s why most tables use a generated id (or a UUID) as the primary key, and keep real-world identifiers like emails, usernames and product codes as unique columns that are free to change.\n\n```sql\nUPDATE customers SET email = 'ava@new.com'\nWHERE id = 1;\n```\n",
      "labs": [
        {
          "id": "choosing-keys-lab",
          "title": "Try it: Choosing keys",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Customers keyed by email” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(email, name); orders(id, customer_email, total)\n\n",
          "setupSql": "CREATE TABLE customers (email TEXT, name TEXT, id INTEGER PRIMARY KEY);\nINSERT INTO customers (email, name, id) VALUES ('ava@old.com', 'Ava', 1);\nINSERT INTO customers (email, name, id) VALUES ('ben@mail.com', 'Ben', 2);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_email TEXT, total INTEGER);\nINSERT INTO orders (id, customer_email, total) VALUES (101, 'ava@old.com', 40);\nINSERT INTO orders (id, customer_email, total) VALUES (102, 'ben@mail.com', 120);\nINSERT INTO orders (id, customer_email, total) VALUES (103, 'ava@old.com', 75);\nINSERT INTO orders (id, customer_email, total) VALUES (104, 'ava@old.com', 90);",
          "expected": {
            "columns": [
              "name",
              "id",
              "total"
            ],
            "rows": [
              [
                "Ava",
                101,
                40
              ],
              [
                "Ava",
                103,
                75
              ],
              [
                "Ava",
                104,
                90
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- customers: email text PRIMARY KEY\n-- orders: customer_email text\nSELECT customers.name, orders.id, orders.total\nFROM customers\nLEFT JOIN orders ON orders.customer_email = customers.email\nWHERE customers.name = 'Ava';",
          "hint": "The query reads from `customers`, `orders`. Compare the “Customers keyed by email” step above with the expected columns."
        }
      ],
      "sectionEn": "09 Designing Tables"
    },
    {
      "slug": "sql-data-types",
      "titleEn": "Data types",
      "order": 14,
      "contentEn": "Module 09 · Designing Tables. This lesson works with `orders`, `cart`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`orders`**\n\n| id | placed | total |\n| --- | --- | --- |\n| 101 | 1/5 | 40 |\n| 102 | 2/14 | 120 |\n| 103 | 9/1 | 75 |\n| 104 | 10/2 | 60 |\n| 105 | 11/20 | 90 |\n\n**`cart`**\n\n| id | item | price |\n| --- | --- | --- |\n| 1 | Sticker | 0.1 |\n| 2 | Pin | 0.2 |\n\n## Dates stored as text sort as text\n\n**Watch out**\n\nSomeone stored order dates as text, the way people write them: `9/1`, `10/2`. The admin page lists the latest orders first, and the top one is from September, though November’s order is right there.\n\nText sorts character by character. `'9'` comes after `'1'`, so `'9/1'` sorts above `'11/20'` and `'10/2'`. To Postgres these are strings; it has no idea they’re dates.\n\n```sql\n-- placed text  ('month/day')\nSELECT id, placed, total\nFROM orders\nORDER BY placed DESC;\n```\n\nResult (5 rows):\n\n| id | placed | total |\n| --- | --- | --- |\n| 103 | 9/1 | 75 |\n| 102 | 2/14 | 120 |\n| 105 | 11/20 | 90 |\n| 104 | 10/2 | 60 |\n| 101 | 1/5 | 40 |\n\n## Comparisons go wrong too\n\n**Watch out**\n\n“Orders since September 1st” should be three orders. Comparing text, `'10/2' >= '9/1'` is false, because `'1'` is less than `'9'`. October and November drop out, and the page shows one order.\n\nNo error, just wrong answers. And nothing stops someone typing `'13/45'` or `'next week'` into the column.\n\n```sql\nSELECT id, placed, total\nFROM orders\nWHERE placed >= '9/1'\nORDER BY placed DESC;\n```\n\nResult (1 row):\n\n| id | placed | total |\n| --- | --- | --- |\n| 103 | 9/1 | 75 |\n\n## Use the date type\n\n**Pattern**\n\nConvert the column to `date`. Postgres now stores real dates, sorts them by time, compares them as dates, and refuses anything that isn’t one.\n\nNovember comes first and all three autumn orders are back. The same goes for `timestamptz` for moments in time, `int` for counts and `boolean` for yes/no: the type is a rule the database keeps for you.\n\n```sql\nALTER TABLE orders\n  ALTER COLUMN placed TYPE date\n  USING to_date(placed || '/2026', 'MM/DD/YYYY');\n\nSELECT id, placed, total FROM orders\nWHERE placed >= '2026-09-01'\nORDER BY placed DESC;\n```\n\n## Money in floating point\n\n**Watch out**\n\nPrices were stored as `float`. A sticker for $0.10 and a pin for $0.20 add up to… `0.30000000000000004`.\n\nFloating point stores numbers in binary, and most decimal fractions (like 0.1) can’t be written exactly in binary, just as ⅓ can’t be written exactly in decimal. The tiny error is enough for the “exactly $0.30” coupon check to fail, and over many sums the pennies drift.\n\n```sql\n-- price float\nSELECT SUM(price) AS total FROM cart;  -- 0.1 + 0.2\n\n-- the coupon check:\n-- total = 0.30 ?\n```\n\nResult (1 row):\n\n| total |\n| --- |\n| 0.30000000000000004 |\n\n## Use numeric for money\n\n**Pattern**\n\n`numeric(10, 2)` stores decimal numbers exactly, with two digits after the point. 0.10 + 0.20 is exactly 0.30, and the coupon works.\n\nUse `numeric` (or whole cents in an `int`) for money and anything else that must add up to the penny; keep `float` for measurements where a tiny error doesn’t matter.\n\n```sql\nALTER TABLE cart\n  ALTER COLUMN price TYPE numeric(10, 2);\n\nSELECT SUM(price) AS total FROM cart;  -- 0.30\n```\n",
      "labs": [
        {
          "id": "data-types-lab",
          "title": "Try it: Data types",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Money in floating point” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: orders(id, placed, total); cart(id, item, price)\n\n",
          "setupSql": "CREATE TABLE orders (id INTEGER PRIMARY KEY, placed TEXT, total INTEGER);\nINSERT INTO orders (id, placed, total) VALUES (101, '1/5', 40);\nINSERT INTO orders (id, placed, total) VALUES (102, '2/14', 120);\nINSERT INTO orders (id, placed, total) VALUES (103, '9/1', 75);\nINSERT INTO orders (id, placed, total) VALUES (104, '10/2', 60);\nINSERT INTO orders (id, placed, total) VALUES (105, '11/20', 90);\nCREATE TABLE cart (id INTEGER PRIMARY KEY, item TEXT, price REAL);\nINSERT INTO cart (id, item, price) VALUES (1, 'Sticker', 0.1);\nINSERT INTO cart (id, item, price) VALUES (2, 'Pin', 0.2);",
          "expected": {
            "columns": [
              "total"
            ],
            "rows": [
              [
                0.30000000000000004
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- price float\nSELECT SUM(price) AS total FROM cart;  -- 0.1 + 0.2\n\n-- the coupon check:\n-- total = 0.30 ?",
          "hint": "The query reads from `orders`, `cart`. Compare the “Money in floating point” step above with the expected columns."
        }
      ],
      "sectionEn": "09 Designing Tables"
    },
    {
      "slug": "sql-denormalize",
      "titleEn": "When to denormalize",
      "order": 15,
      "contentEn": "Module 09 · Designing Tables. This lesson works with `customers`, `orders`, `products`, `sales_report`, linked by `undefined` → `undefined`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Paris |\n\n**`orders`**\n\n| id | customer_id | product_id | total |\n| --- | --- | --- | --- |\n| 101 | 1 | 1 | 40 |\n| 102 | 2 | 2 | 120 |\n| 103 | 1 | 3 | 75 |\n| 104 | 3 | 1 | 45 |\n| 105 | 2 | 1 | 60 |\n| 106 | 1 | 2 | 90 |\n\n**`products`**\n\n| id | name | category |\n| --- | --- | --- |\n| 1 | Lamp | Lighting |\n| 2 | Desk | Furniture |\n| 3 | Chair | Furniture |\n\n**`sales_report`**\n\n| id | city | category | total |\n| --- | --- | --- | --- |\n\n\n## A report built from joins\n\n**Concept**\n\nThe sales report groups revenue by the customer’s city and the product’s category. In a normalized design those live in different tables, so every load joins orders to customers and to products, then groups.\n\nWith six orders that’s nothing. With fifty million, and a dashboard that reloads every minute, those joins are the expensive part, every single time.\n\n```sql\nSELECT customers.city, products.category,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nJOIN products  ON products.id = orders.product_id\nGROUP BY customers.city, products.category\nORDER BY revenue DESC;\n```\n\nResult (4 rows):\n\n| city | category | revenue |\n| --- | --- | --- |\n| Paris | Furniture | 165 |\n| Oslo | Furniture | 120 |\n| Paris | Lighting | 85 |\n| Oslo | Lighting | 60 |\n\n## Store a flattened copy\n\n**Pattern**\n\nDo the joins once and keep the answer: `sales_report` stores every order with its city and category copied in. The report reads one table with no joins at all.\n\nThat’s **denormalizing**: deliberately storing a fact in more than one place, to make a read cheaper. The cities that normalization carefully stored once are copied again.\n\n```sql\nCREATE TABLE sales_report AS\nSELECT orders.id, customers.city, products.category, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nJOIN products  ON products.id = orders.product_id;\n\nSELECT city, category, SUM(total) AS revenue\nFROM sales_report\nGROUP BY city, category\nORDER BY revenue DESC;\n```\n\n## The copy goes stale\n\n**Watch out**\n\nAva moves to Lyon. Her row in `customers` changes, but nothing touches `sales_report`: her three orders there still say Paris.\n\nThe report is now wrong, and it doesn’t look wrong. This is exactly the update anomaly normalization was there to prevent, invited back on purpose.\n\n```sql\nUPDATE customers SET city = 'Lyon' WHERE id = 1;\n\n-- the report still reads the copy:\nSELECT city, category, SUM(total) AS revenue\nFROM sales_report\nGROUP BY city, category\nORDER BY revenue DESC;\n```\n\nResult: no rows.\n\n## Every change must reach every copy\n\n**Pattern**\n\nTo keep the copy honest, every write that changes a city must also update the copies: in the same transaction, or in a trigger on `customers`. One move now writes four rows.\n\nAnd it’s easy to miss a path: an admin tool, a bulk import, a fix run by hand. Each one has to know the copy exists.\n\n```sql\n-- in the same transaction as the customer update\n-- (or in a trigger on customers):\nUPDATE sales_report SET city = 'Lyon'\nWHERE id IN (SELECT id FROM orders WHERE customer_id = 1);\n\nSELECT city, category, SUM(total) AS revenue\nFROM sales_report\nGROUP BY city, category\nORDER BY revenue DESC;\n```\n\nResult: no rows.\n\n## Or rebuild it on a schedule\n\n**Pattern**\n\nA simpler deal for reports: a **materialized view** is a stored copy of a query’s result that Postgres rebuilds when you say `REFRESH`. Writes stay simple (one row when Ava moves), and the report is at most an hour out of date.\n\nSo: normalize by default, and denormalize only where a read is too slow to compute every time, and you’ve decided how the copy stays correct, whether by updating every copy or by accepting a refresh delay.\n\n```sql\nCREATE MATERIALIZED VIEW sales_report AS\nSELECT orders.id, customers.city, products.category, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nJOIN products  ON products.id = orders.product_id;\n\n-- every hour:\nREFRESH MATERIALIZED VIEW sales_report;\n```\n",
      "labs": [
        {
          "id": "denormalize-lab",
          "title": "Try it: When to denormalize",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “A report built from joins” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, product_id, total); products(id, name, category); sales_report(id, city, category, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Paris');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, product_id INTEGER, total INTEGER);\nINSERT INTO orders (id, customer_id, product_id, total) VALUES (101, 1, 1, 40);\nINSERT INTO orders (id, customer_id, product_id, total) VALUES (102, 2, 2, 120);\nINSERT INTO orders (id, customer_id, product_id, total) VALUES (103, 1, 3, 75);\nINSERT INTO orders (id, customer_id, product_id, total) VALUES (104, 3, 1, 45);\nINSERT INTO orders (id, customer_id, product_id, total) VALUES (105, 2, 1, 60);\nINSERT INTO orders (id, customer_id, product_id, total) VALUES (106, 1, 2, 90);\nCREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT);\nINSERT INTO products (id, name, category) VALUES (1, 'Lamp', 'Lighting');\nINSERT INTO products (id, name, category) VALUES (2, 'Desk', 'Furniture');\nINSERT INTO products (id, name, category) VALUES (3, 'Chair', 'Furniture');\nCREATE TABLE sales_report (id INTEGER PRIMARY KEY, city TEXT, category TEXT, total TEXT);",
          "expected": {
            "columns": [
              "city",
              "category",
              "revenue"
            ],
            "rows": [
              [
                "Paris",
                "Furniture",
                165
              ],
              [
                "Oslo",
                "Furniture",
                120
              ],
              [
                "Paris",
                "Lighting",
                85
              ],
              [
                "Oslo",
                "Lighting",
                60
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT customers.city, products.category,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nJOIN products  ON products.id = orders.product_id\nGROUP BY customers.city, products.category\nORDER BY revenue DESC;",
          "hint": "The query reads from `customers`, `orders`, `products`, `sales_report`. Compare the “A report built from joins” step above with the expected columns."
        }
      ],
      "sectionEn": "09 Designing Tables"
    }
  ]
};

export default course;
