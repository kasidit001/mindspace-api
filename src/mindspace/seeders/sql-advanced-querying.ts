import type { SeedCourse } from "./types";

// Generated from the Well-Structured Queries lesson set; every result table below was produced by running the SQL on the shown rows.
const course: SeedCourse = {
  "slug": "sql-advanced-querying",
  "title": "SQL Advanced Querying",
  "descriptionEn": "Subqueries, CTEs and set operations, window functions, and changing data safely with constraints, upserts and transactions, each with runnable SQL labs.",
  "descriptionTh": "Subqueries, CTEs, set operations, window functions และการแก้ไขข้อมูลอย่างปลอดภัยด้วย constraints, upserts และ transactions พร้อมแล็บ SQL ที่รันได้",
  "lessons": [
    {
      "slug": "sql-subquery",
      "titleEn": "Subqueries",
      "order": 1,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## One number first\n\n**Concept**\n\nThe shop wants a **Premium picks** page: every product that costs more than the average. That takes two questions, and the second can’t be asked until the first one is answered.\n\nThe first question is easy. `AVG(price)` folds all six prices into one number: $66.17. The page has nothing to draw yet; it’s waiting for the second question.\n\n```sql\nSELECT AVG(price) AS avg_price\nFROM products;\n```\n\nResult (1 row):\n\n| avg_price |\n| --- |\n| 66.16666666666667 |\n\n## The inner query runs first\n\n**Query**\n\nInstead of copying $66.17 into the query by hand, the query asks for it. The part in brackets is a **subquery**: a whole `SELECT` inside another one.\n\nPostgres runs it first, in its own little tray. Its single answer flies into the outer `WHERE`, which then reads `price > 66.17` and tests each product like any other filter. Desk, Chair and Shelf make the page.\n\n```sql\nSELECT name, category, price\nFROM products\nWHERE price > (SELECT AVG(price)\n               FROM products);\n```\n\nResult (3 rows):\n\n| name | category | price |\n| --- | --- | --- |\n| Desk | Furniture | 120 |\n| Chair | Furniture | 75 |\n| Shelf | Furniture | 90 |\n\n## The number keeps up\n\n**Database change**\n\nThe desk goes up to $200. Nobody edits the premium page, but the next time it loads, the subquery runs again and gets a new answer: the average is now $79.50.\n\nThe chip in the `WHERE` changes, so the line moves. The $75 chair was above the old average and is below the new one, so it drops off the page. A number typed into the query by hand would still say 66.17.\n\n```sql\nUPDATE products SET price = 200 WHERE id = 2;\n\n-- the page asks again:\nSELECT name, category, price\nFROM products\nWHERE price > (SELECT AVG(price)\n               FROM products);\n```\n\nResult (2 rows):\n\n| name | category | price |\n| --- | --- | --- |\n| Desk | Furniture | 200 |\n| Shelf | Furniture | 90 |\n\n## Only one value fits\n\n**Watch out**\n\nSomeone changes the page to “pricier than our furniture”. Now the subquery returns three prices, and `price >` needs exactly one. Bigger than which?\n\nPostgres refuses: *more than one row returned by a subquery used as an expression*. A subquery in that spot must come back with one row and one column. Ask for `MAX(price)` to get one value, or use `IN` when you really mean a list.\n\n```sql\nSELECT name, category, price\nFROM products\nWHERE price > (SELECT price\n               FROM products\n               WHERE category = 'Furniture');\n```\n\nResult: no rows.\n",
      "labs": [
        {
          "id": "subquery-lab",
          "title": "Try it: Subqueries",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “The inner query runs first” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "name",
              "category",
              "price"
            ],
            "rows": [
              [
                "Desk",
                "Furniture",
                120
              ],
              [
                "Chair",
                "Furniture",
                75
              ],
              [
                "Shelf",
                "Furniture",
                90
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT name, category, price\nFROM products\nWHERE price > (SELECT AVG(price)\n               FROM products);",
          "hint": "The query reads from `products`. Compare the “The inner query runs first” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-correlated",
      "titleEn": "Correlated subqueries",
      "order": 2,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total | placed_at |\n| --- | --- | --- | --- |\n| 101 | 1 | 40 | 2026-03-02 10:15 |\n| 102 | 3 | 120 | 2026-03-02 16:40 |\n| 103 | 1 | 75 | 2026-03-03 09:05 |\n| 104 | 3 | 45 | 2026-03-04 04:30 |\n| 105 | 2 | 60 | 2026-03-04 13:20 |\n| 106 | 2 | 35 | 2026-04-01 11:00 |\n| 107 | 1 | 90 | 2026-04-02 18:45 |\n| 108 | 3 | 25 | 2026-04-03 08:10 |\n\n## A subquery that looks outside\n\n**Concept**\n\nAva’s page in the admin shows when she last ordered. The subquery finds it with `MAX(placed_at)`, but look at its `WHERE`: it compares against `customers.id`, which belongs to the *outer* query.\n\nThat makes it **correlated**. It can’t run once up front like last lesson’s average, because its answer depends on which customer is asking. For Ava it finds her three orders and keeps the latest, Apr 2.\n\n```sql\nSELECT name,\n       (SELECT MAX(placed_at)\n        FROM orders\n        WHERE orders.customer_id = customers.id)\n         AS last_order\nFROM customers\nWHERE id = 1;\n```\n\nResult (1 row):\n\n| name | last_order |\n| --- | --- |\n| Ava | 2026-04-02 18:45 |\n\n## It runs again for every row\n\n**Query**\n\nNow the list shows every customer. The outer query reads four customers, and for each one the inner query is asked again with that customer’s `id`: four runs, one after another.\n\nWith no index on `customer_id`, each run reads all 8 orders to find the right ones: 32 rows read for a list of 4. Dan has no orders, so his run finds nothing and `MAX` gives NULL.\n\n```sql\nSELECT name,\n       (SELECT MAX(placed_at)\n        FROM orders\n        WHERE orders.customer_id = customers.id)\n         AS last_order\nFROM customers;\n```\n\nResult (4 rows):\n\n| name | last_order |\n| --- | --- |\n| Ava | 2026-04-02 18:45 |\n| Ben | 2026-04-01 11:00 |\n| Cleo | 2026-04-03 08:10 |\n| Dan | NULL |\n\n## More customers, more runs\n\n**Database change**\n\nTwo people sign up. They haven’t ordered anything, yet the page now does more work: six customers means six runs, and 48 order rows read.\n\nThe cost grows with customers *times* orders. That is fine for a handful of rows and painful for a real shop with thousands of each, where it turns into millions of row reads for one page.\n\n```sql\nINSERT INTO customers (id, name)\nVALUES (5, 'Eve'), (6, 'Finn');\n\n-- the page asks again:\nSELECT name,\n       (SELECT MAX(placed_at)\n        FROM orders\n        WHERE orders.customer_id = customers.id)\n         AS last_order\nFROM customers;\n```\n\nResult (6 rows):\n\n| name | last_order |\n| --- | --- |\n| Ava | 2026-04-02 18:45 |\n| Ben | 2026-04-01 11:00 |\n| Cleo | 2026-04-03 08:10 |\n| Dan | NULL |\n| Eve | NULL |\n| Finn | NULL |\n\n## Rewrite it as a join\n\n**Pattern**\n\nThe same question can be asked the other way round. Read the orders **once**, keep the latest per customer with `GROUP BY`, and join that small tray to the customers.\n\nOne run, 8 rows read, whether there are 6 customers or 6,000. The `LEFT JOIN` keeps Dan, Eve and Finn with NULL, exactly like the subquery did. Same page, a fraction of the work.\n\n```sql\nSELECT customers.name, last.last_order\nFROM customers\nLEFT JOIN (SELECT customer_id,\n                  MAX(placed_at) AS last_order\n           FROM orders\n           GROUP BY customer_id) AS last\n  ON last.customer_id = customers.id;\n```\n\nResult (6 rows):\n\n| name | last_order |\n| --- | --- |\n| Ava | 2026-04-02 18:45 |\n| Ben | 2026-04-01 11:00 |\n| Cleo | 2026-04-03 08:10 |\n| Dan | NULL |\n| Eve | NULL |\n| Finn | NULL |\n",
      "labs": [
        {
          "id": "correlated-lab",
          "title": "Try it: Correlated subqueries",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Rewrite it as a join” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total, placed_at)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "last_order"
            ],
            "rows": [
              [
                "Ava",
                "2026-04-02 18:45"
              ],
              [
                "Ben",
                "2026-04-01 11:00"
              ],
              [
                "Cleo",
                "2026-04-03 08:10"
              ],
              [
                "Dan",
                null
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT customers.name, last.last_order\nFROM customers\nLEFT JOIN (SELECT customer_id,\n                  MAX(placed_at) AS last_order\n           FROM orders\n           GROUP BY customer_id) AS last\n  ON last.customer_id = customers.id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Rewrite it as a join” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-cte",
      "titleEn": "CTEs",
      "order": 3,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## Give the first step a name\n\n**Concept**\n\nThe admin wants a **Big spenders** report. Before anyone can be called big, the report needs what each customer has spent, so that’s the first step.\n\n`WITH totals AS (…)` runs a query and gives its answer a name. The tray it fills is a table that only lives while this statement runs, and the rest of the query reads it like any other table: here, joined to customers for their names.\n\n```sql\nWITH totals AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT customers.name, totals.spent\nFROM totals\nJOIN customers ON customers.id = totals.customer_id\nORDER BY totals.spent DESC;\n```\n\nResult (3 rows):\n\n| name | spent |\n| --- | --- |\n| Ava | 205 |\n| Cleo | 190 |\n| Ben | 95 |\n\n## Chain a second step\n\n**Query**\n\nNow pick the big ones. A second named step, `big`, reads from `totals` as if it were a table, and keeps customers over $150.\n\nRead top to bottom, the query is a recipe: first the totals, then the big ones, then the names. The same thing written as subqueries inside subqueries works too, but it reads inside out.\n\n```sql\nWITH totals AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n),\nbig AS (\n  SELECT * FROM totals\n  WHERE spent > 150\n)\nSELECT customers.name, big.spent\nFROM big\nJOIN customers ON customers.id = big.customer_id\nORDER BY big.spent DESC;\n```\n\nResult (2 rows):\n\n| name | spent |\n| --- | --- |\n| Ava | 205 |\n| Cleo | 190 |\n\n## Use a step twice\n\n**Pattern**\n\n“$150” was a guess. Better: anyone above the average customer. That needs `totals` twice, once to work out the average and once to compare against it.\n\nA named step can be read as often as you like. `avg_total` folds the totals into $163.33, and `big` keeps whoever beats it. Ava and Cleo still make the cut.\n\n```sql\nWITH totals AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n),\navg_total AS (\n  SELECT AVG(spent) AS avg FROM totals\n),\nbig AS (\n  SELECT totals.* FROM totals, avg_total\n  WHERE spent > avg_total.avg\n)\nSELECT customers.name, big.spent\nFROM big\nJOIN customers ON customers.id = big.customer_id\nORDER BY big.spent DESC;\n```\n\nResult (2 rows):\n\n| name | spent |\n| --- | --- |\n| Ava | 205 |\n| Cleo | 190 |\n\n## Every step runs again\n\n**Database change**\n\nBen places a $100 order. The report doesn’t store any of its steps: the next time it runs, every tray is filled again from scratch.\n\nBen’s total rises to $195, which lifts the average to $196.67. He still isn’t above it, and now Cleo, at $190, isn’t either. One new row moved every step of the chain, and the report shows only Ava.\n\n```sql\nINSERT INTO orders (id, customer_id, total)\nVALUES (109, 2, 100);\n\n-- the report runs the same WITH … again\n```\n",
      "labs": [
        {
          "id": "cte-lab",
          "title": "Try it: CTEs",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Use a step twice” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "spent"
            ],
            "rows": [
              [
                "Ava",
                205
              ],
              [
                "Cleo",
                190
              ]
            ]
          },
          "orderMatters": true,
          "solution": "WITH totals AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM orders\n  GROUP BY customer_id\n),\navg_total AS (\n  SELECT AVG(spent) AS avg FROM totals\n),\nbig AS (\n  SELECT totals.* FROM totals, avg_total\n  WHERE spent > avg_total.avg\n)\nSELECT customers.name, big.spent\nFROM big\nJOIN customers ON customers.id = big.customer_id\nORDER BY big.spent DESC;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Use a step twice” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-recursive",
      "titleEn": "Recursive CTEs",
      "order": 4,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `employees`, linked by `employees.manager_id` → `employees.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`employees`**\n\n| id | name | role | manager_id |\n| --- | --- | --- | --- |\n| 1 | Maya | CEO | NULL |\n| 2 | Noah | Eng lead | 1 |\n| 3 | Olga | Design lead | 1 |\n| 4 | Pete | Engineer | 2 |\n| 5 | Quinn | Engineer | 2 |\n| 6 | Rosa | Designer | 3 |\n\n## Start with the CEO\n\n**Concept**\n\nThe company wants an org chart. The table only knows who each person’s direct manager is, and nobody knows in advance how deep the chart goes. A plain join reaches one level; this needs as many as there are.\n\n`WITH RECURSIVE` builds the answer in rounds. The first part, the **anchor**, runs once and finds where to start: whoever has no manager. That’s Maya, at level 1.\n\n```sql\nWITH RECURSIVE chain AS (\n  SELECT id, name, 1 AS level\n  FROM employees\n  WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.id, e.name, chain.level + 1\n  FROM employees e\n  JOIN chain ON e.manager_id = chain.id\n)\nSELECT name, level FROM chain;\n```\n\nResult (6 rows):\n\n| name | level |\n| --- | --- |\n| Maya | 1 |\n| Noah | 2 |\n| Olga | 2 |\n| Pete | 3 |\n| Quinn | 3 |\n| Rosa | 3 |\n\n## Each round finds the next level\n\n**Query**\n\nThe part after `UNION ALL` is the **recursive step**. It joins `employees` to the rows found in the round before: anyone whose `manager_id` points at Maya.\n\nNoah and Olga turn up, at level 2. They join the chain, and the org chart grows a row.\n\n## And the next\n\n**Query**\n\nThe same step runs again, but only on what the last round found: who reports to Noah or Olga? Pete and Quinn report to Noah, and Rosa to Olga.\n\nEach round only looks one level down. Rounds repeat as often as the data needs; the query never says how many.\n\n## A round that finds nobody\n\n**Query**\n\nRound four asks who reports to Pete, Quinn or Rosa. Nobody does, so the round comes back empty, and that is what stops the recursion.\n\nEverything the rounds found, stacked together, is `chain`. Six people on three levels, from a table that only ever stored one manager per row.\n\n## Start anywhere\n\n**Pattern**\n\nThe anchor decides where the tree starts. Anchor on Noah instead of the CEO, and the same recursive step walks down from him: Pete and Quinn, then a round that finds nobody.\n\nThat’s the page for one manager’s team. The same pattern answers “every category under Furniture” or “every reply in this thread”: anything that points at its own table.\n\n```sql\nWITH RECURSIVE chain AS (\n  SELECT id, name, 1 AS level\n  FROM employees\n  WHERE name = 'Noah'\n  UNION ALL\n  SELECT e.id, e.name, chain.level + 1\n  FROM employees e\n  JOIN chain ON e.manager_id = chain.id\n)\nSELECT name, level FROM chain;\n```\n\nResult (3 rows):\n\n| name | level |\n| --- | --- |\n| Noah | 1 |\n| Pete | 2 |\n| Quinn | 2 |\n",
      "labs": [
        {
          "id": "recursive-lab",
          "title": "Try it: Recursive CTEs",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Start anywhere” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: employees(id, name, role, manager_id)\n\n",
          "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, role TEXT, manager_id INTEGER);\nINSERT INTO employees (id, name, role, manager_id) VALUES (1, 'Maya', 'CEO', NULL);\nINSERT INTO employees (id, name, role, manager_id) VALUES (2, 'Noah', 'Eng lead', 1);\nINSERT INTO employees (id, name, role, manager_id) VALUES (3, 'Olga', 'Design lead', 1);\nINSERT INTO employees (id, name, role, manager_id) VALUES (4, 'Pete', 'Engineer', 2);\nINSERT INTO employees (id, name, role, manager_id) VALUES (5, 'Quinn', 'Engineer', 2);\nINSERT INTO employees (id, name, role, manager_id) VALUES (6, 'Rosa', 'Designer', 3);",
          "expected": {
            "columns": [
              "name",
              "level"
            ],
            "rows": [
              [
                "Noah",
                1
              ],
              [
                "Pete",
                2
              ],
              [
                "Quinn",
                2
              ]
            ]
          },
          "orderMatters": false,
          "solution": "WITH RECURSIVE chain AS (\n  SELECT id, name, 1 AS level\n  FROM employees\n  WHERE name = 'Noah'\n  UNION ALL\n  SELECT e.id, e.name, chain.level + 1\n  FROM employees e\n  JOIN chain ON e.manager_id = chain.id\n)\nSELECT name, level FROM chain;",
          "hint": "The query reads from `employees`. Compare the “Start anywhere” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-views",
      "titleEn": "Views",
      "order": 5,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | price | cost | active |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | 40 | 18 | true |\n| 2 | Desk | 120 | 70 | true |\n| 3 | Chair | 75 | 40 | false |\n| 4 | Mug | 12 | 4 | true |\n| 5 | Rug | 60 | 31 | true |\n| 6 | Shelf | 90 | 52 | false |\n\n## A filter every page repeats\n\n**Concept**\n\nThe shop page lists what’s on sale. Two rules come with that: skip products that are switched off (`active` is false), and never send `cost` to the browser, because that’s what the shop pays.\n\nThe search page, the deals page and the sitemap need the same two rules. Copy this query into each, and sooner or later one copy forgets the `WHERE`, or picks up `cost`.\n\n```sql\nSELECT id, name, price\nFROM products\nWHERE active;\n```\n\nResult (4 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 1 | Lamp | 40 |\n| 2 | Desk | 120 |\n| 4 | Mug | 12 |\n| 5 | Rug | 60 |\n\n## Save the query as a view\n\n**Query**\n\n`CREATE VIEW` saves the query under a name. From then on, pages read `active_products` as if it were a table, and the rules live in one place.\n\nA view stores no rows of its own. It’s a lens over `products`: each time a page reads it, Postgres runs the saved query and shows what’s in the table right now. Through it, only active products and only three columns are visible.\n\n```sql\nCREATE VIEW active_products AS\n  SELECT id, name, price\n  FROM products\n  WHERE active;\n\nSELECT * FROM active_products;\n```\n\nResult (4 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 1 | Lamp | 40 |\n| 2 | Desk | 120 |\n| 4 | Mug | 12 |\n| 5 | Rug | 60 |\n\n## A second page, same view\n\n**Query**\n\nThe deals page reads the same view and adds its own filter: `price < 50`. It doesn’t mention `active` or `cost` at all; the view already took care of both.\n\nThe lamp and the mug make it. Every page built on `active_products` starts from the same, already-safe rows.\n\n```sql\n-- the deals page\nSELECT * FROM active_products\nWHERE price < 50;\n```\n\nResult (2 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 1 | Lamp | 40 |\n| 4 | Mug | 12 |\n\n## Change the table, the view follows\n\n**Database change**\n\nThe lamp sells out, and someone switches it off in `products`. Nobody touches the view or the pages.\n\nThe next read runs the saved query again, the lamp no longer passes `WHERE active`, and it’s gone from the view and from every page that reads it: the deals page here, and the shop page too.\n\n```sql\nUPDATE products SET active = false\nWHERE id = 1;\n\n-- the deals page reads the view again:\nSELECT * FROM active_products\nWHERE price < 50;\n```\n\nResult (1 row):\n\n| id | name | price |\n| --- | --- | --- |\n| 4 | Mug | 12 |\n\n## New rows show up too\n\n**Database change**\n\nA new $30 vase is added to `products`, switched on. There’s nothing to refresh: the view is the query, and the query now finds the vase.\n\nIt appears in the view and lands on the deals page next to the mug. Write to the table, read through the view.\n\n```sql\nINSERT INTO products (id, name, price, cost, active)\nVALUES (7, 'Vase', 30, 9, true);\n\n-- the deals page reads the view again:\nSELECT * FROM active_products\nWHERE price < 50;\n```\n\nResult (2 rows):\n\n| id | name | price |\n| --- | --- | --- |\n| 4 | Mug | 12 |\n| 7 | Vase | 30 |\n\n## What the view leaves out\n\n**Watch out**\n\nA new margin widget asks the view for `cost`. The column is right there in `products`, but the view never selected it, so through the view it doesn’t exist.\n\nPostgres says so: *column \"cost\" does not exist*. That’s the point. A page that should only see public columns can be given the view instead of the table, and it can’t reach what the view leaves out.\n\n```sql\nSELECT name, cost\nFROM active_products;\n```\n\n```text\nError: no such column: cost\n```\n",
      "labs": [
        {
          "id": "views-lab",
          "title": "Try it: Views",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “A filter every page repeats” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, price, cost, active)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, cost INTEGER, active TEXT);\nINSERT INTO products (id, name, price, cost, active) VALUES (1, 'Lamp', 40, 18, 1);\nINSERT INTO products (id, name, price, cost, active) VALUES (2, 'Desk', 120, 70, 1);\nINSERT INTO products (id, name, price, cost, active) VALUES (3, 'Chair', 75, 40, 0);\nINSERT INTO products (id, name, price, cost, active) VALUES (4, 'Mug', 12, 4, 1);\nINSERT INTO products (id, name, price, cost, active) VALUES (5, 'Rug', 60, 31, 1);\nINSERT INTO products (id, name, price, cost, active) VALUES (6, 'Shelf', 90, 52, 0);",
          "expected": {
            "columns": [
              "id",
              "name",
              "price"
            ],
            "rows": [
              [
                1,
                "Lamp",
                40
              ],
              [
                2,
                "Desk",
                120
              ],
              [
                4,
                "Mug",
                12
              ],
              [
                5,
                "Rug",
                60
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT id, name, price\nFROM products\nWHERE active;",
          "hint": "The query reads from `products`. Compare the “A filter every page repeats” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-union",
      "titleEn": "UNION & UNION ALL",
      "order": 6,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `customers`, `suppliers`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | email |\n| --- | --- | --- |\n| 1 | Ava | ava@mail.com |\n| 2 | Ben | ben@mail.com |\n| 3 | Cleo | cleo@mail.com |\n\n**`suppliers`**\n\n| id | company | email |\n| --- | --- | --- |\n| 1 | Lumen | hi@lumen.co |\n| 2 | Ava Studio | ava@mail.com |\n| 3 | Oak & Co | oak@oak.co |\n\n## One list of recipients\n\n**Concept**\n\nThe shop sends a weekly newsletter. So far it goes to customers, so the list is one simple query: every customer’s email.\n\nNow suppliers should get it too. Their emails live in a different table with different columns, and a join would pair the two tables up side by side. What the list needs is the two piles stacked into one.\n\n```sql\nSELECT email FROM customers;\n```\n\nResult (3 rows):\n\n| email |\n| --- |\n| ava@mail.com |\n| ben@mail.com |\n| cleo@mail.com |\n\n## UNION ALL stacks the results\n\n**Query**\n\n`UNION ALL` runs both queries and stacks the second result under the first. Each needs the same number of columns, and here each gives one: an email. Three plus three is six rows.\n\nBut look at the line between the tables: Ava is a customer *and* runs Ava Studio, a supplier, with the same address. `UNION ALL` keeps every row, so she’s on the list twice and gets the newsletter twice.\n\n```sql\nSELECT email FROM customers\nUNION ALL\nSELECT email FROM suppliers;\n```\n\nResult (6 rows):\n\n| email |\n| --- |\n| ava@mail.com |\n| ben@mail.com |\n| cleo@mail.com |\n| hi@lumen.co |\n| ava@mail.com |\n| oak@oak.co |\n\n## UNION removes duplicates\n\n**Query**\n\nDrop the `ALL`. Plain `UNION` stacks the results and then removes rows that are exact copies, like `DISTINCT` over the whole pile.\n\nThe two `ava@mail.com` rows are identical, so they merge into one. Five rows, five emails, nobody gets it twice. Use `UNION ALL` when copies matter or can’t happen; it skips the duplicate check and is faster.\n\n```sql\nSELECT email FROM customers\nUNION\nSELECT email FROM suppliers;\n```\n\nResult (5 rows):\n\n| email |\n| --- |\n| ava@mail.com |\n| ben@mail.com |\n| cleo@mail.com |\n| hi@lumen.co |\n| oak@oak.co |\n\n## Whole rows, matched by position\n\n**Watch out**\n\nThe page now wants a name next to each email. Customers have `name`, suppliers have `company`; `UNION` doesn’t care about names. The first column goes under the first column, the second under the second, and the headings come from the first query.\n\nAnd duplicates are judged on the whole row. “Ava, ava@mail.com” and “Ava Studio, ava@mail.com” aren’t the same row, so both stay, and the double email is back. Union only the columns that define a duplicate.\n\n```sql\nSELECT name, email FROM customers\nUNION\nSELECT company, email FROM suppliers;\n```\n\nResult (6 rows):\n\n| name | email |\n| --- | --- |\n| Ava | ava@mail.com |\n| Ava Studio | ava@mail.com |\n| Ben | ben@mail.com |\n| Cleo | cleo@mail.com |\n| Lumen | hi@lumen.co |\n| Oak & Co | oak@oak.co |\n\n## The column counts must match\n\n**Watch out**\n\nLeave the second query with one column and the first with two, and there’s nothing to stack: which column would the supplier emails go under?\n\nPostgres stops: *each UNION query must have the same number of columns*. The types have to line up too: a number can’t sit under text. Both rules make sense once you picture the second result sliding under the first.\n\n```sql\nSELECT name, email FROM customers\nUNION\nSELECT email FROM suppliers;\n```\n\n```text\nError: SELECTs to the left and right of UNION do not have the same number of result columns\n```\n",
      "labs": [
        {
          "id": "union-lab",
          "title": "Try it: UNION & UNION ALL",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Whole rows, matched by position” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, email); suppliers(id, company, email)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, email TEXT);\nINSERT INTO customers (id, name, email) VALUES (1, 'Ava', 'ava@mail.com');\nINSERT INTO customers (id, name, email) VALUES (2, 'Ben', 'ben@mail.com');\nINSERT INTO customers (id, name, email) VALUES (3, 'Cleo', 'cleo@mail.com');\nCREATE TABLE suppliers (id INTEGER PRIMARY KEY, company TEXT, email TEXT);\nINSERT INTO suppliers (id, company, email) VALUES (1, 'Lumen', 'hi@lumen.co');\nINSERT INTO suppliers (id, company, email) VALUES (2, 'Ava Studio', 'ava@mail.com');\nINSERT INTO suppliers (id, company, email) VALUES (3, 'Oak & Co', 'oak@oak.co');",
          "expected": {
            "columns": [
              "name",
              "email"
            ],
            "rows": [
              [
                "Ava",
                "ava@mail.com"
              ],
              [
                "Ava Studio",
                "ava@mail.com"
              ],
              [
                "Ben",
                "ben@mail.com"
              ],
              [
                "Cleo",
                "cleo@mail.com"
              ],
              [
                "Lumen",
                "hi@lumen.co"
              ],
              [
                "Oak & Co",
                "oak@oak.co"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT name, email FROM customers\nUNION\nSELECT company, email FROM suppliers;",
          "hint": "The query reads from `customers`, `suppliers`. Compare the “Whole rows, matched by position” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-intersect-except",
      "titleEn": "INTERSECT & EXCEPT",
      "order": 7,
      "contentEn": "Module 04 · Subqueries, CTEs & Sets. This lesson works with `wishlist`, `purchases`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`wishlist`**\n\n| id | product |\n| --- | --- |\n| 1 | Lamp |\n| 2 | Rug |\n| 3 | Vase |\n| 4 | Mug |\n\n**`purchases`**\n\n| id | product |\n| --- | --- |\n| 1 | Lamp |\n| 2 | Chair |\n| 3 | Mug |\n\n## Two lists of products\n\n**Concept**\n\nAva keeps a wishlist, and the shop knows what she has bought. Her account page wants two smarter views: wishes she has already bought, and wishes still to buy.\n\nBoth are questions about two lists at once. `UNION` put two results together; `INTERSECT` and `EXCEPT` compare them.\n\n```sql\nSELECT product FROM wishlist;\n```\n\nResult (4 rows):\n\n| product |\n| --- |\n| Lamp |\n| Rug |\n| Vase |\n| Mug |\n\n## INTERSECT keeps the overlap\n\n**Query**\n\n`INTERSECT` runs both queries and keeps only rows that appear in **both** results. The lamp and the mug are on each list, so each pair meets in the middle and one copy remains.\n\nThe rug and the vase only exist on the wishlist, and the chair only in purchases, so all three drop out. The page shows what she wanted and already has.\n\n```sql\nSELECT product FROM wishlist\nINTERSECT\nSELECT product FROM purchases;\n```\n\nResult (2 rows):\n\n| product |\n| --- |\n| Lamp |\n| Mug |\n\n## EXCEPT subtracts\n\n**Query**\n\n`EXCEPT` starts from the first result and removes every row that also appears in the second. The lamp and the mug are crossed off because she bought them.\n\nWhat’s left is the useful list: the rug and the vase. Like `UNION`, both `INTERSECT` and `EXCEPT` compare whole rows and drop duplicates, unless you add `ALL`.\n\n```sql\nSELECT product FROM wishlist\nEXCEPT\nSELECT product FROM purchases;\n```\n\nResult (2 rows):\n\n| product |\n| --- |\n| Rug |\n| Vase |\n\n## Order matters for EXCEPT\n\n**Watch out**\n\nSwap the two queries and the question changes. `purchases EXCEPT wishlist` starts from what she bought and removes what she wished for: only the chair is left.\n\n`INTERSECT` gives the same answer either way round, like `UNION`. `EXCEPT` doesn’t: the first query is the list you keep, the second is the list you cross off.\n\n```sql\nSELECT product FROM purchases\nEXCEPT\nSELECT product FROM wishlist;\n```\n\nResult (1 row):\n\n| product |\n| --- |\n| Chair |\n\n## Buy the rug\n\n**Database change**\n\nAva buys the rug, so a row lands in `purchases`. Nothing on the wishlist changes.\n\nThe next time the page asks, the rug has a twin in the second list, so `EXCEPT` crosses it off. Only the vase is still to buy.\n\n```sql\nINSERT INTO purchases (id, product)\nVALUES (4, 'Rug');\n\n-- the page asks again:\nSELECT product FROM wishlist\nEXCEPT\nSELECT product FROM purchases;\n```\n\nResult (1 row):\n\n| product |\n| --- |\n| Vase |\n",
      "labs": [
        {
          "id": "intersect-except-lab",
          "title": "Try it: INTERSECT & EXCEPT",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Order matters for EXCEPT” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: wishlist(id, product); purchases(id, product)\n\n",
          "setupSql": "CREATE TABLE wishlist (id INTEGER PRIMARY KEY, product TEXT);\nINSERT INTO wishlist (id, product) VALUES (1, 'Lamp');\nINSERT INTO wishlist (id, product) VALUES (2, 'Rug');\nINSERT INTO wishlist (id, product) VALUES (3, 'Vase');\nINSERT INTO wishlist (id, product) VALUES (4, 'Mug');\nCREATE TABLE purchases (id INTEGER PRIMARY KEY, product TEXT);\nINSERT INTO purchases (id, product) VALUES (1, 'Lamp');\nINSERT INTO purchases (id, product) VALUES (2, 'Chair');\nINSERT INTO purchases (id, product) VALUES (3, 'Mug');",
          "expected": {
            "columns": [
              "product"
            ],
            "rows": [
              [
                "Chair"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT product FROM purchases\nEXCEPT\nSELECT product FROM wishlist;",
          "hint": "The query reads from `wishlist`, `purchases`. Compare the “Order matters for EXCEPT” step above with the expected columns."
        }
      ],
      "sectionEn": "04 Subqueries, CTEs & Sets"
    },
    {
      "slug": "sql-window-vs-group",
      "titleEn": "Windows vs GROUP BY",
      "order": 8,
      "contentEn": "Module 05 · Window Functions. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## GROUP BY folds the rows away\n\n**Concept**\n\nThe orders page should show every order next to what share of its customer’s spending it is. That needs two things on one row: the order, and a total across several orders.\n\n`GROUP BY` can make the total, but it folds each customer’s orders into a single row to do it. Three rows come back, and the eight orders are gone.\n\n```sql\nSELECT customers.name, SUM(orders.total) AS spent\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name;\n```\n\nResult (3 rows):\n\n| name | spent |\n| --- | --- |\n| Ava | 205 |\n| Ben | 95 |\n| Cleo | 190 |\n\n## A window keeps every row\n\n**Query**\n\nAdd `OVER` after the `SUM` and it becomes a **window function**. It still adds up many rows, but instead of folding them away it writes the answer *beside* each row.\n\nThe empty brackets mean the window is every row of the result, so each of the eight orders gets the same $490. Nothing is grouped: eight rows went in, eight came out.\n\n```sql\nSELECT orders.id, customers.name, orders.total,\n       SUM(orders.total) OVER () AS all_total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nORDER BY orders.id;\n```\n\nResult (8 rows):\n\n| id | name | total | all_total |\n| --- | --- | --- | --- |\n| 101 | Ava | 40 | 490 |\n| 102 | Cleo | 120 | 490 |\n| 103 | Ava | 75 | 490 |\n| 104 | Cleo | 45 | 490 |\n| 105 | Ben | 60 | 490 |\n| 106 | Ben | 35 | 490 |\n| 107 | Ava | 90 | 490 |\n| 108 | Cleo | 25 | 490 |\n\n## Compare each row with the total\n\n**Query**\n\nBecause the total sits on the same row as the order, ordinary arithmetic can use both. Order 102 is $120 of $490: 24% of all revenue.\n\nWith `GROUP BY` this would take a second query, or a join back to a totals subquery. The window does it in place.\n\n```sql\nSELECT orders.id, customers.name, orders.total,\n       SUM(orders.total) OVER () AS all_total,\n       ROUND(100.0 * orders.total\n             / SUM(orders.total) OVER ()) AS pct\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nORDER BY orders.id;\n```\n\nResult (8 rows):\n\n| id | name | total | all_total | pct |\n| --- | --- | --- | --- | --- |\n| 101 | Ava | 40 | 490 | 8 |\n| 102 | Cleo | 120 | 490 | 24 |\n| 103 | Ava | 75 | 490 | 15 |\n| 104 | Cleo | 45 | 490 | 9 |\n| 105 | Ben | 60 | 490 | 12 |\n| 106 | Ben | 35 | 490 | 7 |\n| 107 | Ava | 90 | 490 | 18 |\n| 108 | Cleo | 25 | 490 | 5 |\n\n## One window per customer\n\n**Pattern**\n\nThe page wanted each order’s share of *its customer’s* spending. `PARTITION BY customers.name` splits the window: each row only adds up the rows of the same customer.\n\nThe rows settle into one band per customer, and each band writes its own total: $205 for Ava, $95 for Ben, $190 for Cleo. Order 102 is now 63% of Cleo’s spending. Same rows as before; only the window changed.\n\n```sql\nSELECT orders.id, customers.name, orders.total,\n       SUM(orders.total) OVER (PARTITION BY customers.name)\n         AS customer_total,\n       ROUND(100.0 * orders.total\n             / SUM(orders.total) OVER (PARTITION BY customers.name))\n         AS pct\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nORDER BY customers.name, orders.id;\n```\n\nResult (8 rows):\n\n| id | name | total | customer_total | pct |\n| --- | --- | --- | --- | --- |\n| 101 | Ava | 40 | 205 | 20 |\n| 103 | Ava | 75 | 205 | 37 |\n| 107 | Ava | 90 | 205 | 44 |\n| 105 | Ben | 60 | 95 | 63 |\n| 106 | Ben | 35 | 95 | 37 |\n| 102 | Cleo | 120 | 190 | 63 |\n| 104 | Cleo | 45 | 190 | 24 |\n| 108 | Cleo | 25 | 190 | 13 |\n",
      "labs": [
        {
          "id": "window-vs-group-lab",
          "title": "Try it: Windows vs GROUP BY",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “One window per customer” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "id",
              "name",
              "total",
              "customer_total",
              "pct"
            ],
            "rows": [
              [
                101,
                "Ava",
                40,
                205,
                20
              ],
              [
                103,
                "Ava",
                75,
                205,
                37
              ],
              [
                107,
                "Ava",
                90,
                205,
                44
              ],
              [
                105,
                "Ben",
                60,
                95,
                63
              ],
              [
                106,
                "Ben",
                35,
                95,
                37
              ],
              [
                102,
                "Cleo",
                120,
                190,
                63
              ],
              [
                104,
                "Cleo",
                45,
                190,
                24
              ],
              [
                108,
                "Cleo",
                25,
                190,
                13
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT orders.id, customers.name, orders.total,\n       SUM(orders.total) OVER (PARTITION BY customers.name)\n         AS customer_total,\n       ROUND(100.0 * orders.total\n             / SUM(orders.total) OVER (PARTITION BY customers.name))\n         AS pct\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nORDER BY customers.name, orders.id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “One window per customer” step above with the expected columns."
        }
      ],
      "sectionEn": "05 Window Functions"
    },
    {
      "slug": "sql-partition-by",
      "titleEn": "PARTITION BY",
      "order": 9,
      "contentEn": "Module 05 · Window Functions. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total | placed_at |\n| --- | --- | --- | --- |\n| 101 | 1 | 40 | 2026-03-02 10:15 |\n| 102 | 3 | 120 | 2026-03-02 16:40 |\n| 103 | 1 | 75 | 2026-03-03 09:05 |\n| 104 | 3 | 45 | 2026-03-04 04:30 |\n| 105 | 2 | 60 | 2026-03-04 13:20 |\n| 106 | 2 | 35 | 2026-04-01 11:00 |\n| 107 | 1 | 90 | 2026-04-02 18:45 |\n| 108 | 3 | 25 | 2026-04-03 08:10 |\n\n## Each band gets its own numbers\n\n**Concept**\n\nSupport staff want each order shown with some context about its customer: how many orders they’ve placed, what they’ve spent, what they usually spend.\n\n`PARTITION BY customers.name` cuts the rows into one band per customer, and every window function works inside its own band. `WINDOW w AS (…)` names the window once, so three functions can share it. Each band writes its count, total and average beside every one of its rows.\n\n```sql\nSELECT orders.id, customers.name, orders.total,\n       COUNT(*)    OVER w AS orders,\n       SUM(total)  OVER w AS spent,\n       AVG(total)  OVER w AS avg\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWINDOW w AS (PARTITION BY customers.name)\nORDER BY customers.name, orders.id;\n```\n\nResult (8 rows):\n\n| id | name | total | orders | spent | avg |\n| --- | --- | --- | --- | --- | --- |\n| 101 | Ava | 40 | 3 | 205 | 68.33333333333333 |\n| 103 | Ava | 75 | 3 | 205 | 68.33333333333333 |\n| 107 | Ava | 90 | 3 | 205 | 68.33333333333333 |\n| 105 | Ben | 60 | 2 | 95 | 47.5 |\n| 106 | Ben | 35 | 2 | 95 | 47.5 |\n| 102 | Cleo | 120 | 3 | 190 | 63.333333333333336 |\n| 104 | Cleo | 45 | 3 | 190 | 63.333333333333336 |\n| 108 | Cleo | 25 | 3 | 190 | 63.333333333333336 |\n\n## Compare a row with its own band\n\n**Pattern**\n\nNow the page flags orders that are unusually big *for that customer*. Each row subtracts its band’s average from its own total.\n\nCleo’s $120 order is $56.67 above her usual, and Ava’s $90 is $21.67 above hers. Ben’s $60 is big for Ben, even though it would be ordinary for Cleo: each row is only measured against its own band.\n\n```sql\nSELECT orders.id, customers.name, orders.total,\n       AVG(total) OVER w AS avg,\n       total - AVG(total) OVER w AS vs_avg\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWINDOW w AS (PARTITION BY customers.name)\nORDER BY customers.name, orders.id;\n```\n\nResult (8 rows):\n\n| id | name | total | avg | vs_avg |\n| --- | --- | --- | --- | --- |\n| 101 | Ava | 40 | 68.33333333333333 | -28.33333333333333 |\n| 103 | Ava | 75 | 68.33333333333333 | 6.666666666666671 |\n| 107 | Ava | 90 | 68.33333333333333 | 21.66666666666667 |\n| 105 | Ben | 60 | 47.5 | 12.5 |\n| 106 | Ben | 35 | 47.5 | -12.5 |\n| 102 | Cleo | 120 | 63.333333333333336 | 56.666666666666664 |\n| 104 | Cleo | 45 | 63.333333333333336 | -18.333333333333336 |\n| 108 | Cleo | 25 | 63.333333333333336 | -38.333333333333336 |\n\n## Partition by something else\n\n**Query**\n\nThe finance view wants each order’s share of its *month* instead. Same rows, a different `PARTITION BY`: the month an order was placed.\n\nThe bands break up and re-form. March gets five orders worth $340, April three worth $150, and every share is worked out within its month. A partition can be any expression, not just a column.\n\n```sql\nSELECT orders.id, customers.name,\n       TO_CHAR(placed_at, 'YYYY-MM') AS month,\n       orders.total,\n       SUM(total) OVER m AS month_total,\n       ROUND(100.0 * total / SUM(total) OVER m) AS pct\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWINDOW m AS (PARTITION BY TO_CHAR(placed_at, 'YYYY-MM'))\nORDER BY month, orders.id;\n```\n\nResult (8 rows):\n\n| id | name | month | total | month_total | pct |\n| --- | --- | --- | --- | --- | --- |\n| 101 | Ava | 2026-03 | 40 | 340 | 12 |\n| 102 | Cleo | 2026-03 | 120 | 340 | 35 |\n| 103 | Ava | 2026-03 | 75 | 340 | 22 |\n| 104 | Cleo | 2026-03 | 45 | 340 | 13 |\n| 105 | Ben | 2026-03 | 60 | 340 | 18 |\n| 106 | Ben | 2026-04 | 35 | 150 | 23 |\n| 107 | Ava | 2026-04 | 90 | 150 | 60 |\n| 108 | Cleo | 2026-04 | 25 | 150 | 17 |\n\n## Windows can’t filter rows\n\n**Watch out**\n\nSomeone tries to show only orders from customers who spent over $150, by putting the window in `WHERE`. Postgres refuses: *window functions are not allowed in WHERE*.\n\nOrder matters again. `WHERE` decides which rows exist; windows run later, over the rows that survived. To filter on a window’s result, compute it in a subquery or CTE and filter outside it. That’s the next lesson’s pattern.\n\n```sql\nSELECT orders.id, customers.name, orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE SUM(total) OVER (PARTITION BY customers.name) > 150;\n```\n\n```text\nError: misuse of window function SUM()\n```\n",
      "labs": [
        {
          "id": "partition-by-lab",
          "title": "Try it: PARTITION BY",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Partition by something else” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total, placed_at)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "id",
              "name",
              "month",
              "total",
              "month_total",
              "pct"
            ],
            "rows": [
              [
                101,
                "Ava",
                "2026-03",
                40,
                340,
                12
              ],
              [
                102,
                "Cleo",
                "2026-03",
                120,
                340,
                35
              ],
              [
                103,
                "Ava",
                "2026-03",
                75,
                340,
                22
              ],
              [
                104,
                "Cleo",
                "2026-03",
                45,
                340,
                13
              ],
              [
                105,
                "Ben",
                "2026-03",
                60,
                340,
                18
              ],
              [
                106,
                "Ben",
                "2026-04",
                35,
                150,
                23
              ],
              [
                107,
                "Ava",
                "2026-04",
                90,
                150,
                60
              ],
              [
                108,
                "Cleo",
                "2026-04",
                25,
                150,
                17
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT orders.id, customers.name,\n       TO_CHAR(placed_at, 'YYYY-MM') AS month,\n       orders.total,\n       SUM(total) OVER m AS month_total,\n       ROUND(100.0 * total / SUM(total) OVER m) AS pct\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWINDOW m AS (PARTITION BY TO_CHAR(placed_at, 'YYYY-MM'))\nORDER BY month, orders.id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Partition by something else” step above with the expected columns."
        }
      ],
      "sectionEn": "05 Window Functions"
    },
    {
      "slug": "sql-ranking",
      "titleEn": "ROW_NUMBER, RANK, DENSE_RANK",
      "order": 10,
      "contentEn": "Module 05 · Window Functions. This lesson works with `players`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`players`**\n\n| id | player | score | time |\n| --- | --- | --- | --- |\n| 1 | Kai | 980 | 2:41 |\n| 2 | Lia | 950 | 3:12 |\n| 3 | Max | 950 | 2:58 |\n| 4 | Noa | 920 | 3:05 |\n| 5 | Oli | 900 | 3:30 |\n| 6 | Pia | 900 | 3:21 |\n| 7 | Rex | 870 | 2:50 |\n\n## Sorted, but no places\n\n**Concept**\n\nThe game’s leaderboard sorts players by score, but it also needs to print each player’s place: 1st, 2nd, 3rd. Sorting alone doesn’t give you a number to show.\n\nLook at the scores, though. Lia and Max both have 950, and Oli and Pia both have 900. Whatever numbers we hand out, the ties are where the choices are.\n\n```sql\nSELECT player, score\nFROM players\nORDER BY score DESC;\n```\n\nResult (7 rows):\n\n| player | score |\n| --- | --- |\n| Kai | 980 |\n| Lia | 950 |\n| Max | 950 |\n| Noa | 920 |\n| Oli | 900 |\n| Pia | 900 |\n| Rex | 870 |\n\n## ROW_NUMBER counts the rows\n\n**Query**\n\n`ROW_NUMBER()` numbers the rows in the window’s order: 1, 2, 3, and so on, every row a new number. The `ORDER BY` inside `OVER` decides who comes first.\n\nBut Lia and Max have the same score, and one of them still gets 2nd and the other 3rd. Which one is up to Postgres, and it can change between runs. That isn’t fair for a leaderboard.\n\n```sql\nSELECT player, score,\n       ROW_NUMBER() OVER (ORDER BY score DESC) AS row_number\nFROM players\nORDER BY score DESC;\n```\n\nResult (7 rows):\n\n| player | score | row_number |\n| --- | --- | --- |\n| Kai | 980 | 1 |\n| Lia | 950 | 2 |\n| Max | 950 | 3 |\n| Noa | 920 | 4 |\n| Oli | 900 | 5 |\n| Pia | 900 | 6 |\n| Rex | 870 | 7 |\n\n## RANK shares places, then skips\n\n**Query**\n\n`RANK()` gives tied rows the same number. Lia and Max are both 2nd, so the next player, Noa, is 4th: there is no 3rd place, because two people share 2nd.\n\nThat’s how sports tables work. Oli and Pia share 5th and Rex is 7th. The gap after a tie tells you how many people are ahead of you.\n\n```sql\nSELECT player, score,\n       RANK() OVER (ORDER BY score DESC) AS rank\nFROM players\nORDER BY score DESC;\n```\n\nResult (7 rows):\n\n| player | score | rank |\n| --- | --- | --- |\n| Kai | 980 | 1 |\n| Lia | 950 | 2 |\n| Max | 950 | 2 |\n| Noa | 920 | 4 |\n| Oli | 900 | 5 |\n| Pia | 900 | 5 |\n| Rex | 870 | 7 |\n\n## DENSE_RANK leaves no gaps\n\n**Query**\n\n`DENSE_RANK()` also gives ties the same number, but doesn’t skip any afterwards. Noa is 3rd and Rex is 5th.\n\nIt counts distinct scores rather than players, which suits a question like “which score tier is this?” better than “how many people beat me?”.\n\n```sql\nSELECT player, score,\n       DENSE_RANK() OVER (ORDER BY score DESC) AS dense_rank\nFROM players\nORDER BY score DESC;\n```\n\nResult (7 rows):\n\n| player | score | dense_rank |\n| --- | --- | --- |\n| Kai | 980 | 1 |\n| Lia | 950 | 2 |\n| Max | 950 | 2 |\n| Noa | 920 | 3 |\n| Oli | 900 | 4 |\n| Pia | 900 | 4 |\n| Rex | 870 | 5 |\n\n## All three side by side\n\n**Pattern**\n\nRun all three over the same window and the difference is only at the ties. Without ties the three columns would be identical.\n\nPick by what the number means to the reader. A unique position (pagination, picking exactly one row) is `ROW_NUMBER`; a fair place is `RANK`; a tier is `DENSE_RANK`. The leaderboard uses `RANK`.\n\n```sql\nSELECT player, score,\n       ROW_NUMBER() OVER w AS row_number,\n       RANK()       OVER w AS rank,\n       DENSE_RANK() OVER w AS dense_rank\nFROM players\nWINDOW w AS (ORDER BY score DESC)\nORDER BY score DESC;\n```\n\nResult (7 rows):\n\n| player | score | row_number | rank | dense_rank |\n| --- | --- | --- | --- | --- |\n| Kai | 980 | 1 | 1 | 1 |\n| Lia | 950 | 2 | 2 | 2 |\n| Max | 950 | 3 | 2 | 2 |\n| Noa | 920 | 4 | 4 | 3 |\n| Oli | 900 | 5 | 5 | 4 |\n| Pia | 900 | 6 | 5 | 4 |\n| Rex | 870 | 7 | 7 | 5 |\n\n## Break the tie on purpose\n\n**Pattern**\n\nIf the game has a fair tie-breaker, put it in the window’s `ORDER BY`. With `score DESC, time`, a faster finish wins: Max (2:58) beats Lia (3:12), and Pia beats Oli.\n\nNow no two rows are peers, so `ROW_NUMBER` and `RANK` agree, and the leaderboard no longer depends on luck.\n\n```sql\nSELECT player, score, time,\n       ROW_NUMBER() OVER w AS row_number,\n       RANK()       OVER w AS rank\nFROM players\nWINDOW w AS (ORDER BY score DESC, time)\nORDER BY score DESC, time;\n```\n\nResult (7 rows):\n\n| player | score | time | row_number | rank |\n| --- | --- | --- | --- | --- |\n| Kai | 980 | 2:41 | 1 | 1 |\n| Max | 950 | 2:58 | 2 | 2 |\n| Lia | 950 | 3:12 | 3 | 3 |\n| Noa | 920 | 3:05 | 4 | 4 |\n| Pia | 900 | 3:21 | 5 | 5 |\n| Oli | 900 | 3:30 | 6 | 6 |\n| Rex | 870 | 2:50 | 7 | 7 |\n",
      "labs": [
        {
          "id": "ranking-lab",
          "title": "Try it: ROW_NUMBER, RANK, DENSE_RANK",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Break the tie on purpose” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: players(id, player, score, time)\n\n",
          "setupSql": "CREATE TABLE players (id INTEGER PRIMARY KEY, player TEXT, score INTEGER, time TEXT);\nINSERT INTO players (id, player, score, time) VALUES (1, 'Kai', 980, '2:41');\nINSERT INTO players (id, player, score, time) VALUES (2, 'Lia', 950, '3:12');\nINSERT INTO players (id, player, score, time) VALUES (3, 'Max', 950, '2:58');\nINSERT INTO players (id, player, score, time) VALUES (4, 'Noa', 920, '3:05');\nINSERT INTO players (id, player, score, time) VALUES (5, 'Oli', 900, '3:30');\nINSERT INTO players (id, player, score, time) VALUES (6, 'Pia', 900, '3:21');\nINSERT INTO players (id, player, score, time) VALUES (7, 'Rex', 870, '2:50');",
          "expected": {
            "columns": [
              "player",
              "score",
              "time",
              "row_number",
              "rank"
            ],
            "rows": [
              [
                "Kai",
                980,
                "2:41",
                1,
                1
              ],
              [
                "Max",
                950,
                "2:58",
                2,
                2
              ],
              [
                "Lia",
                950,
                "3:12",
                3,
                3
              ],
              [
                "Noa",
                920,
                "3:05",
                4,
                4
              ],
              [
                "Pia",
                900,
                "3:21",
                5,
                5
              ],
              [
                "Oli",
                900,
                "3:30",
                6,
                6
              ],
              [
                "Rex",
                870,
                "2:50",
                7,
                7
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT player, score, time,\n       ROW_NUMBER() OVER w AS row_number,\n       RANK()       OVER w AS rank\nFROM players\nWINDOW w AS (ORDER BY score DESC, time)\nORDER BY score DESC, time;",
          "hint": "The query reads from `players`. Compare the “Break the tie on purpose” step above with the expected columns."
        }
      ],
      "sectionEn": "05 Window Functions"
    },
    {
      "slug": "sql-top-n",
      "titleEn": "Top N per group",
      "order": 11,
      "contentEn": "Module 05 · Window Functions. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | sold |\n| --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 120 |\n| 2 | Chair | Furniture | 65 |\n| 3 | Mug | Kitchen | 210 |\n| 4 | Desk | Furniture | 40 |\n| 5 | Sconce | Lighting | 95 |\n| 6 | Bowl | Kitchen | 150 |\n| 7 | Stool | Furniture | 40 |\n| 8 | Pendant | Lighting | 60 |\n| 9 | Kettle | Kitchen | 90 |\n| 10 | Shelf | Furniture | 30 |\n\n## Number the rows in each band\n\n**Concept**\n\nThe shop’s **Best sellers** page shows the top two products of every category. Sorting by `sold` and taking a `LIMIT` won’t do: that’s the top two of the whole shop, and the kitchen would take both places.\n\nFirst, number the products *within* each category. `PARTITION BY category` makes a band per category, and `ROW_NUMBER()` restarts at 1 in each band, counting down from the best seller.\n\n```sql\nSELECT name, category, sold,\n       ROW_NUMBER() OVER (PARTITION BY category\n                    ORDER BY sold DESC) AS rn\nFROM products\nORDER BY category, rn;\n```\n\nResult (10 rows):\n\n| name | category | sold | rn |\n| --- | --- | --- | --- |\n| Chair | Furniture | 65 | 1 |\n| Desk | Furniture | 40 | 2 |\n| Stool | Furniture | 40 | 3 |\n| Shelf | Furniture | 30 | 4 |\n| Mug | Kitchen | 210 | 1 |\n| Bowl | Kitchen | 150 | 2 |\n| Kettle | Kitchen | 90 | 3 |\n| Lamp | Lighting | 120 | 1 |\n| Sconce | Lighting | 95 | 2 |\n| Pendant | Lighting | 60 | 3 |\n\n## WHERE can’t see the number yet\n\n**Watch out**\n\nThe obvious next line is `WHERE rn <= 2`. It fails: *column \"rn\" does not exist*.\n\n`WHERE` runs before the window functions and before `SELECT` names anything, so at that moment there is no `rn`. The number only exists once the query has finished.\n\n```sql\nSELECT name, category, sold,\n       ROW_NUMBER() OVER (PARTITION BY category\n                    ORDER BY sold DESC) AS rn\nFROM products\nWHERE rn <= 2;\n```\n\n```text\nError: misuse of aliased window function rn\n```\n\n## Filter outside, cut every band\n\n**Pattern**\n\nSo wrap it. The inner query numbers every product; the outer query treats that result as a table, where `rn` is an ordinary column, and keeps `rn <= 2`.\n\nA cut line drops into every band at once: two products survive in each category, whatever its size. This is the pattern behind “latest order per customer”, “top 3 posts per tag” and “newest version of each document”.\n\n```sql\nSELECT * FROM (\n  SELECT name, category, sold,\n         ROW_NUMBER() OVER (PARTITION BY category\n                      ORDER BY sold DESC) AS rn\n  FROM products\n) AS ranked\nWHERE rn <= 2\nORDER BY category, rn;\n```\n\nResult (6 rows):\n\n| name | category | sold | rn |\n| --- | --- | --- | --- |\n| Chair | Furniture | 65 | 1 |\n| Desk | Furniture | 40 | 2 |\n| Mug | Kitchen | 210 | 1 |\n| Bowl | Kitchen | 150 | 2 |\n| Lamp | Lighting | 120 | 1 |\n| Sconce | Lighting | 95 | 2 |\n\n## A tie at the cut\n\n**Watch out**\n\nLook at Furniture. Desk and Stool both sold 40, so they tie for second place. `ROW_NUMBER` must still give them different numbers, so one of them is 2 and the other is 3, and the cut drops Stool.\n\nNothing about Stool made it lose. It’s an accident of row order, and it can change the next time the query runs.\n\n## RANK keeps the tie together\n\n**Pattern**\n\nSwitch to `RANK()` and Desk and Stool share 2nd place, so both pass `rnk <= 2`. Furniture now shows three products.\n\nDecide which you mean: exactly two per category (`ROW_NUMBER`, plus a tie-breaker in the `ORDER BY` so the choice isn’t random), or everyone in the top two places (`RANK`).\n\n```sql\nSELECT * FROM (\n  SELECT name, category, sold,\n         RANK() OVER (PARTITION BY category\n                      ORDER BY sold DESC) AS rnk\n  FROM products\n) AS ranked\nWHERE rnk <= 2\nORDER BY category, rnk;\n```\n\nResult (7 rows):\n\n| name | category | sold | rnk |\n| --- | --- | --- | --- |\n| Chair | Furniture | 65 | 1 |\n| Desk | Furniture | 40 | 2 |\n| Stool | Furniture | 40 | 2 |\n| Mug | Kitchen | 210 | 1 |\n| Bowl | Kitchen | 150 | 2 |\n| Lamp | Lighting | 120 | 1 |\n| Sconce | Lighting | 95 | 2 |\n\n## Just the winner of each band\n\n**Pattern**\n\nWith `rn = 1` the same query keeps one row per band: the best seller of each category.\n\nThat’s the general answer to “the first, latest or biggest row per group”. Change the window’s `ORDER BY` to `placed_at DESC` and partition orders by customer, and you get each customer’s latest order, in one pass.\n\n```sql\nSELECT * FROM (\n  SELECT name, category, sold,\n         ROW_NUMBER() OVER (PARTITION BY category\n                      ORDER BY sold DESC) AS rn\n  FROM products\n) AS ranked\nWHERE rn = 1\nORDER BY category, rn;\n```\n\nResult (3 rows):\n\n| name | category | sold | rn |\n| --- | --- | --- | --- |\n| Chair | Furniture | 65 | 1 |\n| Mug | Kitchen | 210 | 1 |\n| Lamp | Lighting | 120 | 1 |\n",
      "labs": [
        {
          "id": "top-n-lab",
          "title": "Try it: Top N per group",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Just the winner of each band” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, sold)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, sold INTEGER);\nINSERT INTO products (id, name, category, sold) VALUES (1, 'Lamp', 'Lighting', 120);\nINSERT INTO products (id, name, category, sold) VALUES (2, 'Chair', 'Furniture', 65);\nINSERT INTO products (id, name, category, sold) VALUES (3, 'Mug', 'Kitchen', 210);\nINSERT INTO products (id, name, category, sold) VALUES (4, 'Desk', 'Furniture', 40);\nINSERT INTO products (id, name, category, sold) VALUES (5, 'Sconce', 'Lighting', 95);\nINSERT INTO products (id, name, category, sold) VALUES (6, 'Bowl', 'Kitchen', 150);\nINSERT INTO products (id, name, category, sold) VALUES (7, 'Stool', 'Furniture', 40);\nINSERT INTO products (id, name, category, sold) VALUES (8, 'Pendant', 'Lighting', 60);\nINSERT INTO products (id, name, category, sold) VALUES (9, 'Kettle', 'Kitchen', 90);\nINSERT INTO products (id, name, category, sold) VALUES (10, 'Shelf', 'Furniture', 30);",
          "expected": {
            "columns": [
              "name",
              "category",
              "sold",
              "rn"
            ],
            "rows": [
              [
                "Chair",
                "Furniture",
                65,
                1
              ],
              [
                "Mug",
                "Kitchen",
                210,
                1
              ],
              [
                "Lamp",
                "Lighting",
                120,
                1
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT * FROM (\n  SELECT name, category, sold,\n         ROW_NUMBER() OVER (PARTITION BY category\n                      ORDER BY sold DESC) AS rn\n  FROM products\n) AS ranked\nWHERE rn = 1\nORDER BY category, rn;",
          "hint": "The query reads from `products`. Compare the “Just the winner of each band” step above with the expected columns."
        }
      ],
      "sectionEn": "05 Window Functions"
    },
    {
      "slug": "sql-running-totals",
      "titleEn": "Running totals & moving averages",
      "order": 12,
      "contentEn": "Module 05 · Window Functions. This lesson works with `revenue`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`revenue`**\n\n| id | month | quarter | revenue |\n| --- | --- | --- | --- |\n| 1 | Jan | Q1 | 120 |\n| 2 | Feb | Q1 | 90 |\n| 3 | Mar | Q1 | 150 |\n| 4 | Apr | Q2 | 110 |\n| 5 | May | Q2 | 170 |\n| 6 | Jun | Q2 | 140 |\n\n## Revenue, month by month\n\n**Concept**\n\nThe revenue page charts six months. Month by month, the line jumps around: a good March, a slow April. What the owner really asks is “how much have we made so far this year?”\n\nThat’s a **running total**: for each month, the sum of that month and every month before it. Each row needs to see the rows above it.\n\n```sql\nSELECT month, revenue\nFROM revenue\nORDER BY id;\n```\n\nResult (6 rows):\n\n| month | revenue |\n| --- | --- |\n| Jan | 120 |\n| Feb | 90 |\n| Mar | 150 |\n| Apr | 110 |\n| May | 170 |\n| Jun | 140 |\n\n## A running total\n\n**Query**\n\nPut an `ORDER BY` inside `OVER` and the window changes shape: each row now sums only the rows up to itself, in that order. The values are written one row at a time, each with one more month flowing in.\n\nThe bracket shows March’s window: Jan, Feb and Mar, so $360. By June it’s $780. The line on the page only ever climbs, and the monthly columns shrink underneath it.\n\n```sql\nSELECT month, revenue,\n       SUM(revenue) OVER (ORDER BY id) AS running\nFROM revenue\nORDER BY id;\n```\n\nResult (6 rows):\n\n| month | revenue | running |\n| --- | --- | --- |\n| Jan | 120 | 120 |\n| Feb | 90 | 210 |\n| Mar | 150 | 360 |\n| Apr | 110 | 470 |\n| May | 170 | 640 |\n| Jun | 140 | 780 |\n\n## The frame, spelled out\n\n**Concept**\n\nThe rows a window function reads for one row are its **frame**. With an `ORDER BY` and nothing else, Postgres uses everything from the first row up to the current one. Writing it out changes nothing here, but it shows the frame is something you can set.\n\nFor June the frame is all six rows. (One difference: the default also pulls in rows that *tie* with the current one on the `ORDER BY`; `ROWS` counts rows strictly.)\n\n```sql\nSELECT month, revenue,\n       SUM(revenue) OVER (\n         ORDER BY id\n         ROWS BETWEEN UNBOUNDED PRECEDING\n                  AND CURRENT ROW\n       ) AS running\nFROM revenue\nORDER BY id;\n```\n\nResult (6 rows):\n\n| month | revenue | running |\n| --- | --- | --- |\n| Jan | 120 | 120 |\n| Feb | 90 | 210 |\n| Mar | 150 | 360 |\n| Apr | 110 | 470 |\n| May | 170 | 640 |\n| Jun | 140 | 780 |\n\n## A moving average\n\n**Pattern**\n\nChange the frame to `2 PRECEDING` and it holds at most three rows: this month and the two before. Swap `SUM` for `AVG` and each row is the average of its last three months.\n\nApril’s frame is Feb, Mar and Apr: $116.67. The line steadies: the slow April and the strong March soften each other, so the trend shows through the noise.\n\n```sql\nSELECT month, revenue,\n       AVG(revenue) OVER (\n         ORDER BY id\n         ROWS BETWEEN 2 PRECEDING\n                  AND CURRENT ROW\n       ) AS avg_3\nFROM revenue\nORDER BY id;\n```\n\nResult (6 rows):\n\n| month | revenue | avg_3 |\n| --- | --- | --- |\n| Jan | 120 | 120 |\n| Feb | 90 | 105 |\n| Mar | 150 | 120 |\n| Apr | 110 | 116.66666666666667 |\n| May | 170 | 143.33333333333334 |\n| Jun | 140 | 140 |\n\n## The frame slides\n\n**Concept**\n\nEvery row has its own three-row frame, so as you go down the table the frame slides with you. June’s window is Apr, May and Jun.\n\nAt the top there isn’t enough history: January’s frame is just January, and February’s is two months. A moving average is shakier at the start of the data, which is worth remembering before you read too much into its first points.\n\n## Restart each quarter\n\n**Pattern**\n\nAdd `PARTITION BY quarter` and the running total starts over in every quarter: “quarter to date”. Each band runs its own total, and a frame never crosses into another band.\n\nMay’s frame is just Apr and May, so $280. On the chart the line climbs through Q1 to $360, drops back to April’s $110, and climbs again.\n\n```sql\nSELECT quarter, month, revenue,\n       SUM(revenue) OVER (\n         PARTITION BY quarter\n         ORDER BY id\n       ) AS qtd\nFROM revenue\nORDER BY id;\n```\n\nResult (6 rows):\n\n| quarter | month | revenue | qtd |\n| --- | --- | --- | --- |\n| Q1 | Jan | 120 | 120 |\n| Q1 | Feb | 90 | 210 |\n| Q1 | Mar | 150 | 360 |\n| Q2 | Apr | 110 | 110 |\n| Q2 | May | 170 | 280 |\n| Q2 | Jun | 140 | 420 |\n",
      "labs": [
        {
          "id": "running-totals-lab",
          "title": "Try it: Running totals & moving averages",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Restart each quarter” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: revenue(id, month, quarter, revenue)\n\n",
          "setupSql": "CREATE TABLE revenue (id INTEGER PRIMARY KEY, month TEXT, quarter TEXT, revenue INTEGER);\nINSERT INTO revenue (id, month, quarter, revenue) VALUES (1, 'Jan', 'Q1', 120);\nINSERT INTO revenue (id, month, quarter, revenue) VALUES (2, 'Feb', 'Q1', 90);\nINSERT INTO revenue (id, month, quarter, revenue) VALUES (3, 'Mar', 'Q1', 150);\nINSERT INTO revenue (id, month, quarter, revenue) VALUES (4, 'Apr', 'Q2', 110);\nINSERT INTO revenue (id, month, quarter, revenue) VALUES (5, 'May', 'Q2', 170);\nINSERT INTO revenue (id, month, quarter, revenue) VALUES (6, 'Jun', 'Q2', 140);",
          "expected": {
            "columns": [
              "quarter",
              "month",
              "revenue",
              "qtd"
            ],
            "rows": [
              [
                "Q1",
                "Jan",
                120,
                120
              ],
              [
                "Q1",
                "Feb",
                90,
                210
              ],
              [
                "Q1",
                "Mar",
                150,
                360
              ],
              [
                "Q2",
                "Apr",
                110,
                110
              ],
              [
                "Q2",
                "May",
                170,
                280
              ],
              [
                "Q2",
                "Jun",
                140,
                420
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT quarter, month, revenue,\n       SUM(revenue) OVER (\n         PARTITION BY quarter\n         ORDER BY id\n       ) AS qtd\nFROM revenue\nORDER BY id;",
          "hint": "The query reads from `revenue`. Compare the “Restart each quarter” step above with the expected columns."
        }
      ],
      "sectionEn": "05 Window Functions"
    },
    {
      "slug": "sql-lag-lead",
      "titleEn": "LAG & LEAD",
      "order": 13,
      "contentEn": "Module 05 · Window Functions. This lesson works with `revenue`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`revenue`**\n\n| id | month | revenue |\n| --- | --- | --- |\n| 1 | Jan | 120 |\n| 2 | Feb | 90 |\n| 3 | Mar | 150 |\n| 5 | May | 170 |\n| 6 | Jun | 140 |\n\n## Reach back one row\n\n**Concept**\n\nThe monthly sales page should show whether each month went up or down. To know that, a row needs a value from *another* row: the month before.\n\n`LAG(revenue)` reaches back one row in the window’s order and copies that row’s revenue across. February gets January’s $120. January has nothing before it, so it gets NULL.\n\n```sql\nSELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY id) AS prev\nFROM revenue\nORDER BY id;\n```\n\nResult (5 rows):\n\n| month | revenue | prev |\n| --- | --- | --- |\n| Jan | 120 | NULL |\n| Feb | 90 | 120 |\n| Mar | 150 | 90 |\n| May | 170 | 150 |\n| Jun | 140 | 170 |\n\n## Up or down from last month\n\n**Query**\n\nWith last month’s figure on the same row, the change is a subtraction. The page turns it into arrows: February is down $30, March up $60.\n\nJanuary’s change is NULL, because anything minus NULL is NULL. The page shows a dash instead of pretending it was zero.\n\n```sql\nSELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY id) AS prev,\n       revenue - LAG(revenue) OVER (ORDER BY id)\n         AS change\nFROM revenue\nORDER BY id;\n```\n\nResult (5 rows):\n\n| month | revenue | prev | change |\n| --- | --- | --- | --- |\n| Jan | 120 | NULL | NULL |\n| Feb | 90 | 120 | -30 |\n| Mar | 150 | 90 | 60 |\n| May | 170 | 150 | 20 |\n| Jun | 140 | 170 | -30 |\n\n## LEAD looks ahead\n\n**Query**\n\n`LEAD` is the mirror image: it reads forward instead of back. Each month gets the revenue of the month after it, and the last month gets NULL.\n\nBoth take an optional distance and a default: `LAG(revenue, 12, 0)` reaches back twelve rows, the same month last year, and uses 0 when there’s no such row.\n\n```sql\nSELECT month, revenue,\n       LEAD(revenue) OVER (ORDER BY id) AS next\nFROM revenue\nORDER BY id;\n```\n\nResult (5 rows):\n\n| month | revenue | next |\n| --- | --- | --- |\n| Jan | 120 | 90 |\n| Feb | 90 | 150 |\n| Mar | 150 | 170 |\n| May | 170 | 140 |\n| Jun | 140 | NULL |\n\n## The row before, not the month before\n\n**Watch out**\n\nLook closer: there is no April. Nothing sold that month, so the table has no row for it. `LAG` doesn’t know about calendars; it just takes the previous *row*.\n\nSo May is compared with March and shows ▲ $20, labelled as if it were month-on-month. Listing `prev_month` next to it makes the gap visible.\n\n```sql\nSELECT month, revenue,\n       LAG(month)   OVER (ORDER BY id) AS prev_month,\n       LAG(revenue) OVER (ORDER BY id) AS prev,\n       revenue - LAG(revenue) OVER (ORDER BY id)\n         AS change\nFROM revenue\nORDER BY id;\n```\n\nResult (5 rows):\n\n| month | revenue | prev_month | prev | change |\n| --- | --- | --- | --- | --- |\n| Jan | 120 | NULL | NULL | NULL |\n| Feb | 90 | Jan | 120 | -30 |\n| Mar | 150 | Feb | 90 | 60 |\n| May | 170 | Mar | 150 | 20 |\n| Jun | 140 | May | 170 | -30 |\n\n## Give every month a row\n\n**Database change**\n\nThe fix is in the data: every month needs a row, even one with no sales. Here April is added with $0. In practice you’d join to a list of months (Postgres can make one with `generate_series`) instead of storing empty rows.\n\nNow each row’s previous row really is the previous month. April is down $150 from March, and May is up $170 from April.\n\n```sql\nINSERT INTO revenue (id, month, revenue)\nVALUES (4, 'Apr', 0);\n\n-- the page asks again:\nSELECT month, revenue,\n       LAG(month)   OVER (ORDER BY id) AS prev_month,\n       LAG(revenue) OVER (ORDER BY id) AS prev,\n       revenue - LAG(revenue) OVER (ORDER BY id) AS change\nFROM revenue\nORDER BY id;\n```\n\nResult (6 rows):\n\n| month | revenue | prev_month | prev | change |\n| --- | --- | --- | --- | --- |\n| Jan | 120 | NULL | NULL | NULL |\n| Feb | 90 | Jan | 120 | -30 |\n| Mar | 150 | Feb | 90 | 60 |\n| Apr | 0 | Mar | 150 | -150 |\n| May | 170 | Apr | 0 | 170 |\n| Jun | 140 | May | 170 | -30 |\n",
      "labs": [
        {
          "id": "lag-lead-lab",
          "title": "Try it: LAG & LEAD",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “The row before, not the month before” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: revenue(id, month, revenue)\n\n",
          "setupSql": "CREATE TABLE revenue (id INTEGER PRIMARY KEY, month TEXT, revenue INTEGER);\nINSERT INTO revenue (id, month, revenue) VALUES (1, 'Jan', 120);\nINSERT INTO revenue (id, month, revenue) VALUES (2, 'Feb', 90);\nINSERT INTO revenue (id, month, revenue) VALUES (3, 'Mar', 150);\nINSERT INTO revenue (id, month, revenue) VALUES (5, 'May', 170);\nINSERT INTO revenue (id, month, revenue) VALUES (6, 'Jun', 140);",
          "expected": {
            "columns": [
              "month",
              "revenue",
              "prev_month",
              "prev",
              "change"
            ],
            "rows": [
              [
                "Jan",
                120,
                null,
                null,
                null
              ],
              [
                "Feb",
                90,
                "Jan",
                120,
                -30
              ],
              [
                "Mar",
                150,
                "Feb",
                90,
                60
              ],
              [
                "May",
                170,
                "Mar",
                150,
                20
              ],
              [
                "Jun",
                140,
                "May",
                170,
                -30
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT month, revenue,\n       LAG(month)   OVER (ORDER BY id) AS prev_month,\n       LAG(revenue) OVER (ORDER BY id) AS prev,\n       revenue - LAG(revenue) OVER (ORDER BY id)\n         AS change\nFROM revenue\nORDER BY id;",
          "hint": "The query reads from `revenue`. Compare the “The row before, not the month before” step above with the expected columns."
        }
      ],
      "sectionEn": "05 Window Functions"
    },
    {
      "slug": "sql-changing-data",
      "titleEn": "INSERT, UPDATE, DELETE",
      "order": 14,
      "contentEn": "Module 06 · Changing Data. This lesson works with `cart_items`, `order_items`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`cart_items`**\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 120 |\n| 3 | Chair | 2 | 75 |\n\n**`order_items`**\n\n| id | order_id | product | qty | price |\n| --- | --- | --- | --- | --- |\n\n\n## The cart is a table\n\n**Concept**\n\nYour cart page is `SELECT * FROM cart_items` drawn as cards: one row per line in the cart, with the total added up underneath. Next to it, `order_items` will hold what people actually buy; it’s empty so far.\n\nEvery button on that page ends in one of three statements. `INSERT` adds a row, `UPDATE` changes one and `DELETE` removes one. The page never edits itself. It changes the table, then reads it back.\n\n```sql\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\nResult (3 rows):\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 120 |\n| 3 | Chair | 2 | 75 |\n\n## INSERT adds a row\n\n**Database change**\n\nYou click **Add to cart** on a mug, and the app runs an `INSERT`. A new row lands in `cart_items`.\n\nThen the page reads the cart again. The new row flows into the result, becomes a new card, and the total goes up by $12.\n\n```sql\nINSERT INTO cart_items (id, product, qty, price)\nVALUES (4, 'Mug', 1, 12);\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\nResult (4 rows):\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 120 |\n| 3 | Chair | 2 | 75 |\n| 4 | Mug | 1 | 12 |\n\n## UPDATE changes values\n\n**Database change**\n\nYou raise the lamp’s quantity to 3, and the app runs an `UPDATE`. `WHERE id = 1` picks the row, and `SET qty = 3` says what changes.\n\nIt’s the same row with the same key; only the value differs. So the lamp’s card stays where it is and shows the new number, and the total is worked out again from the new quantity.\n\n```sql\nUPDATE cart_items\nSET qty = 3\nWHERE id = 1;\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\nResult (4 rows):\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 3 | 40 |\n| 2 | Desk | 1 | 120 |\n| 3 | Chair | 2 | 75 |\n| 4 | Mug | 1 | 12 |\n\n## DELETE removes rows\n\n**Database change**\n\nYou tap the bin next to the desk, and the app runs `DELETE` with `WHERE id = 2`. That row is gone from the table.\n\nWith no row there’s nothing in the result to draw, so the card disappears and the total drops by $120.\n\n```sql\nDELETE FROM cart_items\nWHERE id = 2;\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\nResult (3 rows):\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 3 | 40 |\n| 3 | Chair | 2 | 75 |\n| 4 | Mug | 1 | 12 |\n\n## INSERT … SELECT copies rows\n\n**Database change**\n\nYou press **Checkout**. Instead of `VALUES`, this `INSERT` takes its rows from a `SELECT`: every line of the cart is copied into `order_items` in one statement, with the order number added to each.\n\nThe copies keep the price you paid. If the lamp costs more next week, this order still says $40. The confirmation page reads the new rows.\n\n```sql\nINSERT INTO order_items (order_id, product, qty, price)\nSELECT 501, product, qty, price\nFROM cart_items;\n\n-- the confirmation page reads:\nSELECT * FROM order_items WHERE order_id = 501;\n```\n\nResult (3 rows):\n\n| id | order_id | product | qty | price |\n| --- | --- | --- | --- | --- |\n| 1 | 501 | Lamp | 3 | 40 |\n| 2 | 501 | Chair | 2 | 75 |\n| 3 | 501 | Mug | 1 | 12 |\n\n## No WHERE means every row\n\n**Watch out**\n\nNow the cart can go. Here, with one shopper, `DELETE FROM cart_items` is what checkout wants. But a real `cart_items` holds every shopper’s cart, and the statement should be `DELETE … WHERE cart_id = 7`.\n\nLeave out the `WHERE` and it applies to every row in the table: every cart in the shop, emptied. `UPDATE` without `WHERE` is just as dangerous. Before running either, ask exactly which rows it will touch.\n\n```sql\nDELETE FROM cart_items;\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\nResult: no rows.\n",
      "labs": [
        {
          "id": "changing-data-lab",
          "title": "Try it: INSERT, UPDATE, DELETE",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “The cart is a table” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: cart_items(id, product, qty, price); order_items(id, order_id, product, qty, price)\n\n",
          "setupSql": "CREATE TABLE cart_items (id INTEGER PRIMARY KEY, product TEXT, qty INTEGER, price INTEGER);\nINSERT INTO cart_items (id, product, qty, price) VALUES (1, 'Lamp', 1, 40);\nINSERT INTO cart_items (id, product, qty, price) VALUES (2, 'Desk', 1, 120);\nINSERT INTO cart_items (id, product, qty, price) VALUES (3, 'Chair', 2, 75);\nCREATE TABLE order_items (id INTEGER PRIMARY KEY, order_id TEXT, product TEXT, qty TEXT, price TEXT);",
          "expected": {
            "columns": [
              "id",
              "product",
              "qty",
              "price"
            ],
            "rows": [
              [
                1,
                "Lamp",
                1,
                40
              ],
              [
                2,
                "Desk",
                1,
                120
              ],
              [
                3,
                "Chair",
                2,
                75
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- the cart page re-reads:\nSELECT * FROM cart_items;",
          "hint": "The query reads from `cart_items`, `order_items`. Compare the “The cart is a table” step above with the expected columns."
        }
      ],
      "sectionEn": "06 Changing Data"
    },
    {
      "slug": "sql-constraints",
      "titleEn": "Keys & constraints",
      "order": 15,
      "contentEn": "Module 06 · Changing Data. This lesson works with `users`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`users`**\n\n| id | email | name | age |\n| --- | --- | --- | --- |\n| 1 | ava@mail.com | Ava | 34 |\n| 2 | ben@mail.com | Ben | 27 |\n| 3 | cleo@mail.com | Cleo | 41 |\n\n## The table keeps the rules\n\n**Concept**\n\nThe sign-up form collects an email, a name and an age. The app can check them, but the table has the last word: its columns carry **constraints**, rules Postgres checks on every row it is asked to store.\n\n`PRIMARY KEY`: every `id` is different. `UNIQUE`: no two accounts share an email. `NOT NULL`: a name must be given. `CHECK`: age must be 13 or more. The tags in the table’s header show which rule sits on which column.\n\n```sql\nCREATE TABLE users (\n  id    int  PRIMARY KEY,\n  email text UNIQUE NOT NULL,\n  name  text NOT NULL,\n  age   int  CHECK (age >= 13)\n);\n```\n\n## A sign-up that passes\n\n**Database change**\n\nDan fills in the form and presses **Sign up**. The row is checked against every rule: a new id, an email nobody has, a name, an age over 13. All pass, so it’s stored.\n\n`RETURNING id, name` hands back the stored row in the same round trip, so the page can greet Dan by his account number without asking again.\n\n```sql\nINSERT INTO users (id, email, name, age)\nVALUES (4, 'dan@mail.com', 'Dan', 19)\nRETURNING id, name;\n```\n\n## A taken email bounces off\n\n**Watch out**\n\nSomeone signs up with `ava@mail.com`, which Ava already uses. The row reaches the table and is turned away: *duplicate key value violates unique constraint \"users_email_key\"*.\n\nNothing is stored, and the app turns the error into a message under the email field. Even if two people press **Sign up** in the same instant, only one of them gets the email: the check happens in the database, not in the browser.\n\n```sql\nINSERT INTO users (id, email, name, age)\nVALUES (5, 'ava@mail.com', 'Ava B', 22)\nRETURNING id, name;\n```\n\n```text\nError: UNIQUE constraint failed: users.email\n```\n\n## NOT NULL wants a value\n\n**Watch out**\n\nEli leaves the name empty, and the app sends NULL. The row bounces again, this time off `NOT NULL`: *null value in column \"name\" … violates not-null constraint*.\n\nEvery constraint is a promise about every row in the table. Code that reads `users.name` can trust it is never missing, because no row without one ever got in.\n\n```sql\nINSERT INTO users (id, email, name, age)\nVALUES (5, 'eli@mail.com', NULL, 25)\nRETURNING id, name;\n```\n\n```text\nError: NOT NULL constraint failed: users.name\n```\n\n## CHECK tests the value\n\n**Watch out**\n\nFay says she is 9. `CHECK (age >= 13)` is a condition every row must satisfy, and 9 doesn’t: *new row for relation \"users\" violates check constraint \"users_age_check\"*.\n\nThe same rule would stop an `UPDATE` that set someone’s age to 9 later. A CHECK can test anything about the row: positive prices, an end date after the start date, a status from a fixed list.\n\n```sql\nINSERT INTO users (id, email, name, age)\nVALUES (5, 'fay@mail.com', 'Fay', 9)\nRETURNING id, name;\n```\n\n```text\nError: CHECK constraint failed: age >= 13\n```\n\n## Let the database pick the id\n\n**Pattern**\n\nSo far the app chose each id itself. If two sign-ups picked 5 at once, the second would bounce off the `PRIMARY KEY` exactly like the duplicate email did.\n\nInstead, declare the column `GENERATED ALWAYS AS IDENTITY` and leave `id` out of the `INSERT`. Postgres hands out the next number, never the same one twice, and `RETURNING` tells the app which one it got.\n\n```sql\n-- id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY\nINSERT INTO users (email, name, age)\nVALUES ('fay@mail.com', 'Fay', 14)\nRETURNING id, name;\n```\n",
      "sectionEn": "06 Changing Data"
    },
    {
      "slug": "sql-foreign-keys",
      "titleEn": "Foreign keys & cascades",
      "order": 16,
      "contentEn": "Module 06 · Changing Data. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## Orders are tied to a customer\n\n**Concept**\n\nThe admin page lists customers with a **Delete** button on each. Every order points at a customer through `customer_id`, and here that column is declared a **foreign key**: `REFERENCES customers (id)`.\n\nThat makes each line a tether Postgres enforces. An order must always point at a customer who exists. Watch what that means when rows are added and removed at either end.\n\n```sql\n-- orders: customer_id int REFERENCES customers (id)\nSELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.name;\n```\n\nResult (4 rows):\n\n| name | orders |\n| --- | --- |\n| Ava | 3 |\n| Ben | 2 |\n| Cleo | 3 |\n| Dan | 0 |\n\n## An order for nobody is refused\n\n**Watch out**\n\nA bug in the checkout tries to save an order for customer 9. There is no customer 9, so the new row has nothing to tie itself to, and it bounces: *violates foreign key constraint \"orders_customer_id_fkey\"*.\n\nWithout the constraint the row would be stored, and the order would belong to nobody: no name on the invoice, missing from every report that joins to customers.\n\n```sql\nINSERT INTO orders (id, customer_id, total)\nVALUES (109, 9, 50);\n```\n\n## A customer with orders can’t go\n\n**Watch out**\n\nNow the admin clicks **Delete** on Ben. Two orders are tied to him, and deleting him would leave them pointing at nothing. Postgres refuses, and the tethers hold him in place.\n\nBy default a foreign key protects the parent as well as the child: you can’t remove a row that other rows still depend on. The page shows the refusal inside its confirm dialog.\n\n```sql\nDELETE FROM customers\nWHERE id = 2;\n```\n\n## Nothing points at Dan\n\n**Database change**\n\nDan has never ordered, so no tether holds him. The `DELETE` goes through, his row leaves the table, and the page reloads the list without him.\n\nThe rule is only about dependants: a parent row can be deleted as long as nothing points at it.\n\n```sql\nDELETE FROM customers\nWHERE id = 4;\n\nSELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.name;\n```\n\nResult (2 rows):\n\n| name | orders |\n| --- | --- |\n| Ava | 3 |\n| Cleo | 3 |\n\n## Choose to cascade\n\n**Pattern**\n\nSometimes the children should simply go with their parent. `ON DELETE CASCADE` changes the rule: deleting a customer now deletes every order tied to them, in the same statement.\n\nThe tethers stay, but they now pull instead of hold. The app can say so before anyone confirms. (Other choices: `ON DELETE SET NULL` keeps the orders and blanks their `customer_id`; `RESTRICT` is the refusal you just saw.)\n\n```sql\nALTER TABLE orders\n  DROP CONSTRAINT orders_customer_id_fkey,\n  ADD CONSTRAINT orders_customer_id_fkey\n    FOREIGN KEY (customer_id) REFERENCES customers (id)\n    ON DELETE CASCADE;\n```\n\n## Delete pulls the orders along\n\n**Database change**\n\nThe admin confirms. One `DELETE` on `customers` removes Ben, and the cascade follows his tethers to orders 105 and 106 and removes them too.\n\nNo order is left pointing at nobody. Cascades are convenient and dangerous in equal measure: deleting one row can quietly delete thousands, so use them where the children truly mean nothing without the parent.\n\n```sql\nDELETE FROM customers\nWHERE id = 2;\n-- ON DELETE CASCADE also deletes orders 105 and 106\n\nSELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.name;\n```\n\nResult (2 rows):\n\n| name | orders |\n| --- | --- |\n| Ava | 3 |\n| Cleo | 3 |\n",
      "labs": [
        {
          "id": "foreign-keys-lab",
          "title": "Try it: Foreign keys & cascades",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Orders are tied to a customer” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "orders"
            ],
            "rows": [
              [
                "Ava",
                3
              ],
              [
                "Ben",
                2
              ],
              [
                "Cleo",
                3
              ],
              [
                "Dan",
                0
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- orders: customer_id int REFERENCES customers (id)\nSELECT customers.name, COUNT(orders.id) AS orders\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.name;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Orders are tied to a customer” step above with the expected columns."
        }
      ],
      "sectionEn": "06 Changing Data"
    },
    {
      "slug": "sql-upsert",
      "titleEn": "Upserts",
      "order": 17,
      "contentEn": "Module 06 · Changing Data. This lesson works with `cart_items`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`cart_items`**\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 120 |\n| 3 | Chair | 2 | 75 |\n\n## Add something that’s already there\n\n**Concept**\n\nThe cart has one line per product, and `product` is `UNIQUE` so it stays that way. Now the shopper presses **Add to cart** on the lamp, which is already in the cart.\n\nWhat should happen is obvious to a person: the lamp line goes from 1 to 2. To the database, “add” sounds like `INSERT`. Let’s see where that goes.\n\n```sql\n-- product text UNIQUE\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\nResult (3 rows):\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 120 |\n| 3 | Chair | 2 | 75 |\n\n## A plain INSERT collides\n\n**Watch out**\n\nThe new row collides with the lamp line on the `UNIQUE` key and bounces off: *duplicate key value violates unique constraint*.\n\nThe app could first `SELECT` to check whether the lamp is there, then choose `INSERT` or `UPDATE`. But between the check and the write, another tab can add the same lamp, and one of them fails anyway. The decision has to happen inside one statement.\n\n```sql\nINSERT INTO cart_items (product, qty, price)\nVALUES ('Lamp', 1, 40);\n```\n\n## ON CONFLICT turns it into an update\n\n**Pattern**\n\n`ON CONFLICT (product)` says what to do if the new row hits that key. `DO UPDATE` turns the collision into an update of the row it hit: the incoming row flies in, merges, and the lamp’s quantity goes from 1 to 2.\n\n`EXCLUDED` is the row you tried to insert, so `cart_items.qty + EXCLUDED.qty` adds the new quantity to the old one. This is an **upsert**: insert, or update if it’s already there, as one atomic step.\n\n```sql\nINSERT INTO cart_items (product, qty, price)\nVALUES ('Lamp', 1, 40)\nON CONFLICT (product)\nDO UPDATE SET qty = cart_items.qty + EXCLUDED.qty;\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\n```text\nError: ON CONFLICT clause does not match any PRIMARY KEY or UNIQUE constraint\n```\n\n## No conflict, plain insert\n\n**Query**\n\nThe same statement, for a mug that isn’t in the cart yet. There’s nothing to collide with, so the `ON CONFLICT` part never fires and the row is simply inserted.\n\nSo the app can send one statement for every **Add to cart** press, without knowing what’s already in the cart.\n\n```sql\nINSERT INTO cart_items (product, qty, price)\nVALUES ('Mug', 1, 12)\nON CONFLICT (product)\nDO UPDATE SET qty = cart_items.qty + EXCLUDED.qty;\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\n```text\nError: ON CONFLICT clause does not match any PRIMARY KEY or UNIQUE constraint\n```\n\n## DO NOTHING ignores repeats\n\n**Pattern**\n\nSome buttons should only ever count once, like a double-clicked “Add free gift”. `ON CONFLICT … DO NOTHING` lets the colliding row dissolve without changing anything, and without an error.\n\nThe mug stays at 1. A retried request or an impatient double click can’t add it twice.\n\n```sql\nINSERT INTO cart_items (product, qty, price)\nVALUES ('Mug', 1, 12)\nON CONFLICT (product)\nDO NOTHING;\n\n-- the cart page re-reads:\nSELECT * FROM cart_items;\n```\n\n```text\nError: ON CONFLICT clause does not match any PRIMARY KEY or UNIQUE constraint\n```\n",
      "labs": [
        {
          "id": "upsert-lab",
          "title": "Try it: Upserts",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Add something that’s already there” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: cart_items(id, product, qty, price)\n\n",
          "setupSql": "CREATE TABLE cart_items (id INTEGER PRIMARY KEY, product TEXT, qty INTEGER, price INTEGER);\nINSERT INTO cart_items (id, product, qty, price) VALUES (1, 'Lamp', 1, 40);\nINSERT INTO cart_items (id, product, qty, price) VALUES (2, 'Desk', 1, 120);\nINSERT INTO cart_items (id, product, qty, price) VALUES (3, 'Chair', 2, 75);",
          "expected": {
            "columns": [
              "id",
              "product",
              "qty",
              "price"
            ],
            "rows": [
              [
                1,
                "Lamp",
                1,
                40
              ],
              [
                2,
                "Desk",
                1,
                120
              ],
              [
                3,
                "Chair",
                2,
                75
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- product text UNIQUE\n-- the cart page re-reads:\nSELECT * FROM cart_items;",
          "hint": "The query reads from `cart_items`. Compare the “Add something that’s already there” step above with the expected columns."
        }
      ],
      "sectionEn": "06 Changing Data"
    },
    {
      "slug": "sql-transactions",
      "titleEn": "Transactions",
      "order": 18,
      "contentEn": "Module 06 · Changing Data. This lesson works with `accounts`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`accounts`**\n\n| id | owner | balance |\n| --- | --- | --- |\n| 1 | Ava | 500 |\n| 2 | Ben | 200 |\n\n## A transfer is two updates\n\n**Concept**\n\nAva sends Ben $100. In the database that’s two statements: take $100 off Ava’s balance, add $100 to Ben’s. The bank has $700 in total, and after the transfer it should still have $700.\n\nEach statement is safe on its own. The question is what happens *between* them.\n\n```sql\n-- move $100 from Ava to Ben\nUPDATE accounts SET balance = balance - 100 WHERE owner = 'Ava';\nUPDATE accounts SET balance = balance + 100 WHERE owner = 'Ben';\n```\n\n## A crash in between\n\n**Watch out**\n\nThe first update runs and is saved. Then the server crashes before the second one. Ava has lost $100, Ben never got it, and the bank now holds $600.\n\nNothing failed in a way any single statement could notice. Both statements are fine; it’s the pair that has to happen completely or not at all.\n\n```sql\nUPDATE accounts SET balance = balance - 100 WHERE owner = 'Ava';\n-- 💥 the server crashes here\nUPDATE accounts SET balance = balance + 100 WHERE owner = 'Ben';  -- never runs\n```\n\n## BEGIN: nothing is final yet\n\n**Pattern**\n\nSomeone puts Ava’s $100 back by hand, and the transfer is retried properly. `BEGIN` starts a **transaction**: everything after it is one unit of work.\n\nBoth updates have run, but they hang over the rows as ghosts. Only this transaction sees the new balances. The app, like every other session, still reads $500 and $200, and the bank still adds up.\n\n```sql\nBEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE owner = 'Ava';\nUPDATE accounts SET balance = balance + 100 WHERE owner = 'Ben';\n-- not committed yet\n```\n\n## COMMIT: both land at once\n\n**Pattern**\n\n`COMMIT` makes both changes real in the same instant. The ghosts become solid, and from now on every session sees $400 and $300.\n\nThere is no moment where another session could see Ava debited but Ben not yet credited. The bank adds up before and after, and never anything in between.\n\n```sql\nBEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE owner = 'Ava';\nUPDATE accounts SET balance = balance + 100 WHERE owner = 'Ben';\nCOMMIT;\n```\n\n## ROLLBACK: neither happens\n\n**Pattern**\n\nA second transfer, $50 this time. Both updates run, then the app discovers Ben’s account is frozen and calls `ROLLBACK`.\n\nThe ghosts dissolve. Neither update ever becomes visible: as far as everyone else can tell, the transfer was never attempted.\n\n```sql\nBEGIN;\nUPDATE accounts SET balance = balance - 50 WHERE owner = 'Ava';\nUPDATE accounts SET balance = balance + 50 WHERE owner = 'Ben';\n-- Ben's account is frozen: cancel\nROLLBACK;\n```\n\n## A crash inside a transaction\n\n**Watch out**\n\nBack to the crash, inside a transaction this time. Ava’s update runs, then the server dies before `COMMIT`.\n\nWhen Postgres restarts, any transaction that never committed is thrown away. Ava still has $400, Ben $300, and the bank still holds $700. Wrap statements that belong together in a transaction, and a crash can only ever leave all of them done or none.\n\n```sql\nBEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE owner = 'Ava';\n-- 💥 the server crashes here\n-- after the restart:\nSELECT owner, balance FROM accounts;\n```\n\nResult (2 rows):\n\n| owner | balance |\n| --- | --- |\n| Ava | 100 |\n| Ben | 500 |\n",
      "sectionEn": "06 Changing Data"
    }
  ]
};

export default course;
