import type { SeedCourse } from "./types";

// Generated from the Well-Structured Queries lesson set; every result table below was produced by running the SQL on the shown rows.
const course: SeedCourse = {
  "slug": "sql-foundations",
  "title": "SQL Foundations",
  "descriptionEn": "Learn SQL by watching it run: tables and queries, joins, and aggregation, taught step by step against small tables you can see. Every lesson ends in a runnable SQL lab that executes in your browser.",
  "descriptionTh": "เรียน SQL แบบเห็นการทำงานจริง ตั้งแต่ตารางและการ query, joins ไปจนถึง aggregation ทีละขั้นกับตารางเล็กๆ ที่มองเห็นได้ ทุกบทมีแล็บ SQL ให้รันในเบราว์เซอร์",
  "lessons": [
    {
      "slug": "sql-app-db",
      "titleEn": "How apps talk to databases",
      "order": 1,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## A page with nothing to show\n\n**Concept**\n\nYou open the shop’s product page. Its frame is there, the title, the filter chip and the empty card slots, but it has no products to put in them.\n\nThe products live in a table, `products`, inside the database: a separate program that may run on another machine entirely. The page can’t reach into that table. It has to ask.\n\n```sql\n-- the product page is open,\n-- but it hasn't asked for anything yet\n```\n\n## The page sends a query\n\n**Query**\n\nTo get its products, the page sends a query over its connection to the database: `SELECT * FROM products`. It’s plain text, a request for every column of every row.\n\nThe database receives it, works out what it needs and reads the table; the rows it reads light up. The page is still waiting, because nothing has come back yet.\n\n```sql\nSELECT * FROM products;\n```\n\nResult (6 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## Rows come back\n\n**Result**\n\nThe database answers with rows: a copy of each one it read, packed into a result. The table itself is untouched.\n\nThe page turns each row of the result into a card, in the order they arrived. That’s the whole exchange: the page asks, the database answers with rows, and the page draws what it got.\n\n## The data changes underneath\n\n**Database change**\n\nWhile you’re looking at the page, someone at the shop puts the lamp on sale and adds a vase. Both changes land in the table straight away.\n\nYour page doesn’t notice. It still shows the answer it got earlier: the lamp at $40, and no vase. A page only knows what its last query returned.\n\n```sql\n-- meanwhile, someone at the shop runs:\nUPDATE products SET price = 35 WHERE id = 1;\nINSERT INTO products\n  VALUES (7, 'Vase', 'Decor', 30, 4.4);\n```\n\n## Refresh asks again\n\n**Query**\n\nYou refresh. The page sends the same query again, and this time the answer reflects the table as it is now.\n\nThe lamp’s card shows the sale price, and a seventh card appears for the vase. Nobody edited the page; it asked again and drew the new answer.\n\n```sql\n-- you refresh the page:\nSELECT * FROM products;\n```\n\nResult (7 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 35 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n| 7 | Vase | Decor | 30 | 4.4 |\n",
      "labs": [
        {
          "id": "app-db-lab",
          "title": "Try it: How apps talk to databases",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Refresh asks again” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "id",
              "name",
              "category",
              "price",
              "rating"
            ],
            "rows": [
              [
                1,
                "Lamp",
                "Lighting",
                40,
                4.6
              ],
              [
                2,
                "Desk",
                "Furniture",
                120,
                4.8
              ],
              [
                3,
                "Chair",
                "Furniture",
                75,
                4.1
              ],
              [
                4,
                "Mug",
                "Kitchen",
                12,
                4.9
              ],
              [
                5,
                "Rug",
                "Decor",
                60,
                3.9
              ],
              [
                6,
                "Shelf",
                "Furniture",
                90,
                4.3
              ]
            ]
          },
          "orderMatters": false,
          "solution": "-- you refresh the page:\nSELECT * FROM products;",
          "hint": "The query reads from `products`. Compare the “Refresh asks again” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-tables",
      "titleEn": "Tables, rows & columns",
      "order": 2,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## A table holds one kind of thing\n\n**Concept**\n\nThe shop keeps everything it sells in one table, `products`. A table holds one kind of thing, and every row in it has the same shape.\n\nThe storefront on the right is empty for now. It’s waiting to be told what the shop sells, and the only place that knows is this table.\n\n```sql\nCREATE TABLE products (\n  id       INT PRIMARY KEY,\n  name     TEXT,\n  category TEXT,\n  price    INT,\n  rating   NUMERIC\n);\n```\n\n## Columns are the facts\n\n**Concept**\n\nEach column is one fact about a product: its id, name, category, price and rating. A column has a name and a type, so every price is a whole number and every name is text.\n\nThe columns are fixed when the table is created. Every product has exactly these five facts, no more and no fewer, even if one of them is unknown.\n\n## Rows are the things\n\n**Concept**\n\nEach row is one product. Read across a row and you get everything the shop knows about it: product 3 is a chair, it’s furniture, it costs $75 and it’s rated 4.1.\n\nThe `id` column gives every row a number no other row has. Even if two products shared a name, the shop could always point at exactly one of them.\n\n## A query copies rows out\n\n**Query**\n\nThe storefront asks for every product with `SELECT * FROM products`. Watch the rows: the database doesn’t hand over the originals. It copies them into a new result, and the table stays exactly as it was.\n\nThe result is shaped like a table too, with columns and rows of its own. The storefront turns each of its rows into a tile.\n\n```sql\nSELECT * FROM products;\n```\n\nResult (6 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n",
      "labs": [
        {
          "id": "tables-lab",
          "title": "Try it: Tables, rows & columns",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “A query copies rows out” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "id",
              "name",
              "category",
              "price",
              "rating"
            ],
            "rows": [
              [
                1,
                "Lamp",
                "Lighting",
                40,
                4.6
              ],
              [
                2,
                "Desk",
                "Furniture",
                120,
                4.8
              ],
              [
                3,
                "Chair",
                "Furniture",
                75,
                4.1
              ],
              [
                4,
                "Mug",
                "Kitchen",
                12,
                4.9
              ],
              [
                5,
                "Rug",
                "Decor",
                60,
                3.9
              ],
              [
                6,
                "Shelf",
                "Furniture",
                90,
                4.3
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT * FROM products;",
          "hint": "The query reads from `products`. Compare the “A query copies rows out” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-select",
      "titleEn": "SELECT",
      "order": 3,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `cart_items`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`cart_items`**\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 125 |\n| 3 | Chair | 2 | 75 |\n| 4 | Mug | 3 | 12 |\n\n## SELECT * sends everything\n\n**Concept**\n\nThe checkout page needs three things per line: the product, how many, and the price. It asks with `SELECT *`, which means every column, so it also gets `id`, which it never shows.\n\nWith four short rows that costs nothing. On a real table with wide text columns and thousands of rows, every unused column is data read, sent and thrown away.\n\n```sql\nSELECT *\nFROM cart_items;\n```\n\nResult (4 rows):\n\n| id | product | qty | price |\n| --- | --- | --- | --- |\n| 1 | Lamp | 1 | 40 |\n| 2 | Desk | 1 | 125 |\n| 3 | Chair | 2 | 75 |\n| 4 | Mug | 3 | 12 |\n\n## Name the columns you need\n\n**Query**\n\nListing the columns, `SELECT product, qty, price`, asks for exactly those. In the table the `id` lane fades, and in the result its cells fold away while the rest slide together.\n\nThe rows are the same four; only their shape changed. The page looks identical, because it never used `id` in the first place.\n\n```sql\nSELECT product, qty, price\nFROM cart_items;\n```\n\nResult (4 rows):\n\n| product | qty | price |\n| --- | --- | --- |\n| Lamp | 1 | 40 |\n| Desk | 1 | 125 |\n| Chair | 2 | 75 |\n| Mug | 3 | 12 |\n\n## Compute a new column\n\n**Query**\n\nThe page wants a total per line. Instead of fetching quantity and price and multiplying in the app, the query can do it: `qty * price AS total`.\n\nFor each row, the two cells slide together and become one new cell. `AS` names the new column, and the page reads `total` like any other.\n\n```sql\nSELECT product,\n       qty * price AS total\nFROM cart_items;\n```\n\nResult (4 rows):\n\n| product | total |\n| --- | --- |\n| Lamp | 40 |\n| Desk | 125 |\n| Chair | 150 |\n| Mug | 36 |\n\n## Split it three ways\n\n**Watch out**\n\nThe checkout adds **Pay in 3**, so the query divides each total by 3. The lamp comes back as 13, and three payments of $13 make $39. A dollar has gone missing.\n\n`qty * price` and `3` are both whole numbers, and in Postgres dividing one whole number by another gives a whole number: the remainder is simply dropped.\n\n```sql\nSELECT product,\n       qty * price AS total,\n       qty * price / 3 AS per_payment\nFROM cart_items;\n```\n\nResult (4 rows):\n\n| product | total | per_payment |\n| --- | --- | --- |\n| Lamp | 40 | 13 |\n| Desk | 125 | 41 |\n| Chair | 150 | 50 |\n| Mug | 36 | 12 |\n\n## Cast before you divide\n\n**Query**\n\nTurning one side into a decimal first, `(qty * price)::numeric / 3`, makes Postgres keep the fraction, and `ROUND(…, 2)` trims it to cents.\n\nThe lamp’s payments come back as $13.33. The values change in place: same rows, same columns, just the right numbers.\n\n```sql\nSELECT product,\n       qty * price AS total,\n       ROUND((qty * price)::numeric / 3, 2)\n         AS per_payment\nFROM cart_items;\n```\n\nResult (4 rows):\n\n| product | total | per_payment |\n| --- | --- | --- |\n| Lamp | 40 | 13.33 |\n| Desk | 125 | 41.67 |\n| Chair | 150 | 50 |\n| Mug | 36 | 12 |\n",
      "labs": [
        {
          "id": "select-lab",
          "title": "Try it: SELECT",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Cast before you divide” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: cart_items(id, product, qty, price)\n\n",
          "setupSql": "CREATE TABLE cart_items (id INTEGER PRIMARY KEY, product TEXT, qty INTEGER, price INTEGER);\nINSERT INTO cart_items (id, product, qty, price) VALUES (1, 'Lamp', 1, 40);\nINSERT INTO cart_items (id, product, qty, price) VALUES (2, 'Desk', 1, 125);\nINSERT INTO cart_items (id, product, qty, price) VALUES (3, 'Chair', 2, 75);\nINSERT INTO cart_items (id, product, qty, price) VALUES (4, 'Mug', 3, 12);",
          "expected": {
            "columns": [
              "product",
              "total",
              "per_payment"
            ],
            "rows": [
              [
                "Lamp",
                40,
                13.33
              ],
              [
                "Desk",
                125,
                41.67
              ],
              [
                "Chair",
                150,
                50
              ],
              [
                "Mug",
                36,
                12
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT product,\n       qty * price AS total,\n       ROUND((qty * price)::numeric / 3, 2)\n         AS per_payment\nFROM cart_items;",
          "hint": "The query reads from `cart_items`. Compare the “Cast before you divide” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-where",
      "titleEn": "Filtering with WHERE",
      "order": 4,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## Every row comes back\n\n**Concept**\n\nThe shop’s product page starts simple: show everything we sell. It asks for every row of `products`, and all six come back.\n\nOne row becomes one card, in the order the database handed them over. Nothing is filtered yet, so the table, the result and the page all hold the same six products.\n\n```sql\nSELECT *\nFROM products;\n```\n\nResult (6 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## WHERE tests each row\n\n**Query**\n\nA shopper taps **Under $80**. The page doesn’t filter anything itself. It asks again, this time with `WHERE price < 80`.\n\nThe database walks the table one row at a time and asks each the same yes-or-no question. The $40 lamp passes, the $120 desk doesn’t. Only the rows that answered yes reach the result, so only they become cards. The desk and the shelf are still in the table; the page just never hears about them.\n\n```sql\nSELECT *\nFROM products\nWHERE price < 80;\n```\n\nResult (4 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n\n## AND: both must pass\n\n**Query**\n\nThe shopper adds a second filter, **★ 4.5 and up**. With both chips on, the query joins the two tests with `AND`, and a row has to pass both.\n\nThe chair and the rug are cheap enough, but their ratings fall short, so they drop out. Each extra `AND` can only shrink the result. Two products are left, and the page shrinks to two cards.\n\n```sql\nSELECT *\nFROM products\nWHERE price < 80\n  AND rating >= 4.5;\n```\n\nResult (2 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n\n## OR: either may pass\n\n**Query**\n\nA different shopper wants furniture, or anything small enough to be a gift. `OR` lets a row in if either test passes.\n\nAll three pieces of furniture get in on the first test, and the $12 mug gets in on the second. Where `AND` narrows the result, `OR` widens it: four products, four cards.\n\n```sql\nSELECT *\nFROM products\nWHERE category = 'Furniture'\n   OR price < 20;\n```\n\nResult (4 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## IN: one of a list\n\n**Query**\n\nThe shopper ticks two categories, Lighting and Decor. `IN` tests whether a value is one of a list, so each product’s category is checked against the two allowed values.\n\nThe lamp’s and the rug’s categories land in their slots and pass; everything else falls into “anything else” and drops out. It’s a shorter way to write `category = 'Lighting' OR category = 'Decor'`.\n\n```sql\nSELECT *\nFROM products\nWHERE category IN ('Lighting', 'Decor');\n```\n\nResult (2 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 5 | Rug | Decor | 60 | 3.9 |\n\n## BETWEEN: a range\n\n**Query**\n\nA price slider sets a range from $40 to $90. `BETWEEN 40 AND 90` keeps every price inside it, and both ends count: the $40 lamp and the $90 shelf are in.\n\nEach price drops onto the number line. The ones inside the band pass; the $12 mug and the $120 desk fall outside it.\n\n```sql\nSELECT *\nFROM products\nWHERE price BETWEEN 40 AND 90;\n```\n\nResult (4 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## LIKE: matching text\n\n**Query**\n\nThe shopper types **ug** into the search box, and the page asks for names `LIKE '%ug%'`. `%` stands for any run of characters, so this means “ug anywhere in the name”.\n\nThe matching letters light up: Mug and Rug pass, and nothing else contains “ug”. In Postgres `LIKE` is case-sensitive; `ILIKE` ignores case, which is usually what a search box wants.\n\n```sql\nSELECT *\nFROM products\nWHERE name LIKE '%ug%';\n```\n\nResult (2 rows):\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n",
      "labs": [
        {
          "id": "where-lab",
          "title": "Try it: Filtering with WHERE",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “LIKE: matching text” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "id",
              "name",
              "category",
              "price",
              "rating"
            ],
            "rows": [
              [
                4,
                "Mug",
                "Kitchen",
                12,
                4.9
              ],
              [
                5,
                "Rug",
                "Decor",
                60,
                3.9
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT *\nFROM products\nWHERE name LIKE '%ug%';",
          "hint": "The query reads from `products`. Compare the “LIKE: matching text” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-order-limit",
      "titleEn": "ORDER BY & LIMIT",
      "order": 5,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## Rows have no promised order\n\n**Concept**\n\nThe product list asks for each product’s name, price and rating, and shows them in whatever order they arrive.\n\nWithout `ORDER BY`, that order is the database’s choice. It often looks like the order rows were added, but nothing guarantees it, and it can change as the table grows or rows are updated. A page that needs a particular order has to ask for one.\n\n```sql\nSELECT name, price, rating\nFROM products;\n```\n\nResult (6 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Lamp | 40 | 4.6 |\n| Desk | 120 | 4.8 |\n| Chair | 75 | 4.1 |\n| Mug | 12 | 4.9 |\n| Rug | 60 | 3.9 |\n| Shelf | 90 | 4.3 |\n\n## Same query, different order\n\n**Watch out**\n\nThe chair goes on sale. Postgres doesn’t overwrite a row in place: an update writes a new version of the row in a free spot, here at the end of the table.\n\nRun the same query again and the chair comes back last. Nothing about the query changed, yet the page’s order did. The order you happened to see was never one you could rely on.\n\n```sql\n-- the chair goes on sale:\nUPDATE products SET price = 70 WHERE id = 3;\n\n-- later, the product list asks again:\nSELECT name, price, rating\nFROM products;\n```\n\nResult (6 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Lamp | 40 | 4.6 |\n| Desk | 120 | 4.8 |\n| Chair | 70 | 4.1 |\n| Mug | 12 | 4.9 |\n| Rug | 60 | 3.9 |\n| Shelf | 90 | 4.3 |\n\n## ORDER BY sorts the result\n\n**Query**\n\nA shopper picks **Price: low → high**. The page sends the same query with `ORDER BY price` on the end. Ascending is the default, so the $12 mug comes first and the $120 desk last.\n\nWatch the table on the left: it doesn’t move. Sorting rearranges the result on its way out, never the stored data. The page simply lists the result from top to bottom.\n\n```sql\nSELECT name, price, rating\nFROM products\nORDER BY price;\n```\n\nResult (6 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Mug | 12 | 4.9 |\n| Lamp | 40 | 4.6 |\n| Rug | 60 | 3.9 |\n| Chair | 70 | 4.1 |\n| Shelf | 90 | 4.3 |\n| Desk | 120 | 4.8 |\n\n## DESC flips the direction\n\n**Query**\n\nSwitching the sort to **high → low** adds one word, `DESC`, and the same six rows come back from the most expensive down.\n\nThe cards on the page trade places to match the new order, but none appear and none disappear. Sorting changes where rows sit, never which rows you get.\n\n```sql\nSELECT name, price, rating\nFROM products\nORDER BY price DESC;\n```\n\nResult (6 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Desk | 120 | 4.8 |\n| Shelf | 90 | 4.3 |\n| Chair | 70 | 4.1 |\n| Rug | 60 | 3.9 |\n| Lamp | 40 | 4.6 |\n| Mug | 12 | 4.9 |\n\n## LIMIT keeps the first n\n\n**Query**\n\nThe home page has room for a **Top 3 priciest** strip, not the whole catalogue. `LIMIT 3` tells the database to stop after the first three rows of the sorted result.\n\nEverything below the line is cut before it leaves the database, so the page receives three rows and can only draw three cards. Less data travels, and the page can’t show more than it asked for.\n\n```sql\nSELECT name, price, rating\nFROM products\nORDER BY price DESC\nLIMIT 3;\n```\n\nResult (3 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Desk | 120 | 4.8 |\n| Shelf | 90 | 4.3 |\n| Chair | 70 | 4.1 |\n\n## Sort first, then cut\n\n**Concept**\n\nSwitch the strip to **Top rated** and a different three products appear. The database always sorts first and cuts second, so changing the `ORDER BY` changes which rows land above the line.\n\nThat’s why `LIMIT` nearly always comes with an `ORDER BY`. Without one, “the first three” just means three rows in no particular order.\n\n```sql\nSELECT name, price, rating\nFROM products\nORDER BY rating DESC\nLIMIT 3;\n```\n\nResult (3 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Mug | 12 | 4.9 |\n| Desk | 120 | 4.8 |\n| Lamp | 40 | 4.6 |\n\n## OFFSET skips ahead\n\n**Pattern**\n\nPage 2 of the catalogue is the same sorted list, seen through a window further down. `OFFSET 3` skips the first three rows, and `LIMIT 3` takes the next three: the rug, the lamp and the mug.\n\nEach click on **Next** slides the window down one page while the sort stays put. That’s how most paginated lists work.\n\n```sql\nSELECT name, price, rating\nFROM products\nORDER BY price DESC\nLIMIT 3 OFFSET 3;\n```\n\nResult (3 rows):\n\n| name | price | rating |\n| --- | --- | --- |\n| Rug | 60 | 3.9 |\n| Lamp | 40 | 4.6 |\n| Mug | 12 | 4.9 |\n",
      "labs": [
        {
          "id": "order-limit-lab",
          "title": "Try it: ORDER BY & LIMIT",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “OFFSET skips ahead” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "name",
              "price",
              "rating"
            ],
            "rows": [
              [
                "Rug",
                60,
                3.9
              ],
              [
                "Lamp",
                40,
                4.6
              ],
              [
                "Mug",
                12,
                4.9
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT name, price, rating\nFROM products\nORDER BY price DESC\nLIMIT 3 OFFSET 3;",
          "hint": "The query reads from `products`. Compare the “OFFSET skips ahead” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-distinct",
      "titleEn": "DISTINCT",
      "order": 6,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## Duplicates on the page\n\n**Problem**\n\nThe storefront wants a row of category chips, so it asks for `SELECT category FROM products`. One row comes back per product, six in all.\n\nThree of those products are furniture, so **Furniture** shows up three times in the chip bar. The query did exactly what it was asked; it just wasn’t asked the right thing.\n\n```sql\nSELECT category\nFROM products;\n```\n\nResult (6 rows):\n\n| category |\n| --- |\n| Lighting |\n| Furniture |\n| Furniture |\n| Kitchen |\n| Decor |\n| Furniture |\n\n## DISTINCT merges duplicates\n\n**Query**\n\n`SELECT DISTINCT category` removes repeated rows from the result. The three Furniture rows slide onto each other and merge into one, and the badge shows how many it stands for.\n\nFour categories are left, so four chips. The table still has six products; only the result was deduplicated.\n\n```sql\nSELECT DISTINCT category\nFROM products;\n```\n\nResult (4 rows):\n\n| category |\n| --- |\n| Lighting |\n| Furniture |\n| Kitchen |\n| Decor |\n\n## DISTINCT compares whole rows\n\n**Watch out**\n\nSomeone adds the price to the query, `SELECT DISTINCT category, price`, and the duplicates are back. DISTINCT compares entire rows, and no two products share both a category and a price.\n\nThe merged row splits back into three. For one row per category plus something about its products, you need `GROUP BY`, which comes in a later chapter.\n\n```sql\nSELECT DISTINCT category, price\nFROM products;\n```\n\nResult (6 rows):\n\n| category | price |\n| --- | --- |\n| Lighting | 40 |\n| Furniture | 120 |\n| Furniture | 75 |\n| Kitchen | 12 |\n| Decor | 60 |\n| Furniture | 90 |\n\n## One chip per category, in order\n\n**Query**\n\nBack to one column, plus `ORDER BY category` to put the chips in alphabetical order. DISTINCT runs before ORDER BY, so the database sorts four rows rather than six.\n\nThat’s the chip bar the storefront wanted: every category once, in an order that won’t change from one visit to the next.\n\n```sql\nSELECT DISTINCT category\nFROM products\nORDER BY category;\n```\n\nResult (4 rows):\n\n| category |\n| --- |\n| Decor |\n| Furniture |\n| Kitchen |\n| Lighting |\n",
      "labs": [
        {
          "id": "distinct-lab",
          "title": "Try it: DISTINCT",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “One chip per category, in order” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "category"
            ],
            "rows": [
              [
                "Decor"
              ],
              [
                "Furniture"
              ],
              [
                "Kitchen"
              ],
              [
                "Lighting"
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT DISTINCT category\nFROM products\nORDER BY category;",
          "hint": "The query reads from `products`. Compare the “One chip per category, in order” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-null",
      "titleEn": "NULL",
      "order": 7,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `customers`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city | points |\n| --- | --- | --- | --- |\n| 1 | Ava | Paris | 120 |\n| 2 | Ben | Oslo | NULL |\n| 3 | Cleo | Lima | 0 |\n| 4 | Dan | Rome | NULL |\n| 5 | Eve | Kyiv | 50 |\n\n## NULL means no value\n\n**Concept**\n\nThe rewards page lists each customer with their points. Ben and Dan never joined the programme, so their points are `NULL`: no value at all, shown hatched.\n\nNULL isn’t zero and it isn’t empty text. It means “unknown” or “missing”, and SQL treats it differently from every real value, as the next two steps show.\n\n```sql\nSELECT name, city, points\nFROM customers;\n```\n\nResult (5 rows):\n\n| name | city | points |\n| --- | --- | --- |\n| Ava | Paris | 120 |\n| Ben | Oslo | NULL |\n| Cleo | Lima | 0 |\n| Dan | Rome | NULL |\n| Eve | Kyiv | 50 |\n\n## = 0 leaves them out\n\n**Query**\n\nThe shop gives a starter bonus to everyone on zero points: `WHERE points = 0`. Cleo qualifies.\n\nBen and Dan don’t. Asking whether NULL equals 0 gets the answer “unknown”, marked **?**, and WHERE only keeps rows whose answer is a clear yes.\n\n```sql\nSELECT name, city, points\nFROM customers\nWHERE points = 0;\n```\n\nResult (1 row):\n\n| name | city | points |\n| --- | --- | --- |\n| Cleo | Lima | 0 |\n\n## <> 0 leaves them out too\n\n**Watch out**\n\nFlip the test to `points <> 0` and you’d expect everyone else. You get Ava and Eve, but Ben and Dan are missing again: NULL isn’t “not 0” either, it’s unknown.\n\nBetween them, the two queries return three customers out of five. Any comparison with NULL, even `NULL = NULL`, comes out unknown, and the row quietly drops out.\n\n```sql\nSELECT name, city, points\nFROM customers\nWHERE points <> 0;\n```\n\nResult (2 rows):\n\n| name | city | points |\n| --- | --- | --- |\n| Ava | Paris | 120 |\n| Eve | Kyiv | 50 |\n\n## IS NULL catches them\n\n**Query**\n\nTo find the missing values you have to ask for them directly. `IS NULL` gives a plain yes or no, and Ben and Dan come back.\n\nThe page uses it to list everyone worth inviting to the programme. `IS NOT NULL` is the opposite test, and the right way to say “has points”.\n\n```sql\nSELECT name, city, points\nFROM customers\nWHERE points IS NULL;\n```\n\nResult (2 rows):\n\n| name | city | points |\n| --- | --- | --- |\n| Ben | Oslo | NULL |\n| Dan | Rome | NULL |\n\n## COALESCE fills the gaps\n\n**Query**\n\nBack on the full list, the page would rather show 0 than a blank. `COALESCE(points, 0)` returns the first of its arguments that isn’t NULL, so real points pass through and the gaps get 0.\n\nThe hatched cells fill in as the fallback slides into place. The table still holds NULL; only the result shows 0.\n\n```sql\nSELECT name, city,\n       COALESCE(points, 0) AS points\nFROM customers;\n```\n\nResult (5 rows):\n\n| name | city | points |\n| --- | --- | --- |\n| Ava | Paris | 120 |\n| Ben | Oslo | 0 |\n| Cleo | Lima | 0 |\n| Dan | Rome | 0 |\n| Eve | Kyiv | 50 |\n",
      "labs": [
        {
          "id": "null-lab",
          "title": "Try it: NULL",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “COALESCE fills the gaps” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city, points)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, points INTEGER);\nINSERT INTO customers (id, name, city, points) VALUES (1, 'Ava', 'Paris', 120);\nINSERT INTO customers (id, name, city, points) VALUES (2, 'Ben', 'Oslo', NULL);\nINSERT INTO customers (id, name, city, points) VALUES (3, 'Cleo', 'Lima', 0);\nINSERT INTO customers (id, name, city, points) VALUES (4, 'Dan', 'Rome', NULL);\nINSERT INTO customers (id, name, city, points) VALUES (5, 'Eve', 'Kyiv', 50);",
          "expected": {
            "columns": [
              "name",
              "city",
              "points"
            ],
            "rows": [
              [
                "Ava",
                "Paris",
                120
              ],
              [
                "Ben",
                "Oslo",
                0
              ],
              [
                "Cleo",
                "Lima",
                0
              ],
              [
                "Dan",
                "Rome",
                0
              ],
              [
                "Eve",
                "Kyiv",
                50
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT name, city,\n       COALESCE(points, 0) AS points\nFROM customers;",
          "hint": "The query reads from `customers`. Compare the “COALESCE fills the gaps” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-case",
      "titleEn": "CASE",
      "order": 8,
      "contentEn": "Module 01 · Tables & Queries. This lesson works with `products`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`products`**\n\n| id | name | category | price | rating |\n| --- | --- | --- | --- | --- |\n| 1 | Lamp | Lighting | 40 | 4.6 |\n| 2 | Desk | Furniture | 120 | 4.8 |\n| 3 | Chair | Furniture | 75 | 4.1 |\n| 4 | Mug | Kitchen | 12 | 4.9 |\n| 5 | Rug | Decor | 60 | 3.9 |\n| 6 | Shelf | Furniture | 90 | 4.3 |\n\n## A label the table doesn’t have\n\n**Concept**\n\nThe storefront wants a badge on every tile: Budget, Mid or Premium. There’s no such column in `products`; the label depends on the price.\n\nThe query can work it out on the way out. A `CASE` expression checks a list of rules in order and returns the label of the first rule that fits.\n\n```sql\nSELECT name, price\nFROM products;\n```\n\nResult (6 rows):\n\n| name | price |\n| --- | --- |\n| Lamp | 40 |\n| Desk | 120 |\n| Chair | 75 |\n| Mug | 12 |\n| Rug | 60 |\n| Shelf | 90 |\n\n## CASE checks the rules in order\n\n**Query**\n\nEach price slides down the rules from the top: under $50 is Budget, under $100 is Mid, anything else is Premium. It stops at the first rule it fits, and that label is stamped into a new `tier` column.\n\nThe lamp and the mug are Budget; the chair, the rug and the shelf are Mid; only the desk falls through to Premium.\n\n```sql\nSELECT name, price,\n  CASE\n    WHEN price < 50  THEN 'Budget'\n    WHEN price < 100 THEN 'Mid'\n    ELSE 'Premium'\n  END AS tier\nFROM products;\n```\n\nResult (6 rows):\n\n| name | price | tier |\n| --- | --- | --- |\n| Lamp | 40 | Budget |\n| Desk | 120 | Premium |\n| Chair | 75 | Mid |\n| Mug | 12 | Budget |\n| Rug | 60 | Mid |\n| Shelf | 90 | Mid |\n\n## The first match wins\n\n**Watch out**\n\nSwap the first two rules and the Budget tier disappears. A $12 mug is under $100, so the Mid rule catches it before the Budget rule is ever checked.\n\nCASE stops looking as soon as a rule matches, so put the most specific rules first and the most general ones last.\n\n```sql\nSELECT name, price,\n  CASE\n    WHEN price < 100 THEN 'Mid'\n    WHEN price < 50  THEN 'Budget'\n    ELSE 'Premium'\n  END AS tier\nFROM products;\n```\n\nResult (6 rows):\n\n| name | price | tier |\n| --- | --- | --- |\n| Lamp | 40 | Mid |\n| Desk | 120 | Premium |\n| Chair | 75 | Mid |\n| Mug | 12 | Mid |\n| Rug | 60 | Mid |\n| Shelf | 90 | Mid |\n\n## No match and no ELSE\n\n**Watch out**\n\nDrop the `ELSE` and a product that fits no rule gets `NULL`. The $120 desk falls past the last rule, and its tile loses its badge.\n\n`ELSE` is the safety net. Without it, every value you didn’t plan for turns into a NULL the page has to cope with.\n\n```sql\nSELECT name, price,\n  CASE\n    WHEN price < 50  THEN 'Budget'\n    WHEN price < 100 THEN 'Mid'\n  END AS tier\nFROM products;\n```\n\nResult (6 rows):\n\n| name | price | tier |\n| --- | --- | --- |\n| Lamp | 40 | Budget |\n| Desk | 120 | NULL |\n| Chair | 75 | Mid |\n| Mug | 12 | Budget |\n| Rug | 60 | Mid |\n| Shelf | 90 | Mid |\n",
      "labs": [
        {
          "id": "case-lab",
          "title": "Try it: CASE",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “No match and no ELSE” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: products(id, name, category, price, rating)\n\n",
          "setupSql": "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, rating REAL);\nINSERT INTO products (id, name, category, price, rating) VALUES (1, 'Lamp', 'Lighting', 40, 4.6);\nINSERT INTO products (id, name, category, price, rating) VALUES (2, 'Desk', 'Furniture', 120, 4.8);\nINSERT INTO products (id, name, category, price, rating) VALUES (3, 'Chair', 'Furniture', 75, 4.1);\nINSERT INTO products (id, name, category, price, rating) VALUES (4, 'Mug', 'Kitchen', 12, 4.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (5, 'Rug', 'Decor', 60, 3.9);\nINSERT INTO products (id, name, category, price, rating) VALUES (6, 'Shelf', 'Furniture', 90, 4.3);",
          "expected": {
            "columns": [
              "name",
              "price",
              "tier"
            ],
            "rows": [
              [
                "Lamp",
                40,
                "Budget"
              ],
              [
                "Desk",
                120,
                null
              ],
              [
                "Chair",
                75,
                "Mid"
              ],
              [
                "Mug",
                12,
                "Budget"
              ],
              [
                "Rug",
                60,
                "Mid"
              ],
              [
                "Shelf",
                90,
                "Mid"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT name, price,\n  CASE\n    WHEN price < 50  THEN 'Budget'\n    WHEN price < 100 THEN 'Mid'\n  END AS tier\nFROM products;",
          "hint": "The query reads from `products`. Compare the “No match and no ELSE” step above with the expected columns."
        }
      ],
      "sectionEn": "01 Tables & Queries"
    },
    {
      "slug": "sql-keys",
      "titleEn": "Keys & relationships",
      "order": 9,
      "contentEn": "Module 02 · Joins. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Lima |\n| 4 | Dan | Rome |\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## “Customer #3” isn’t a name\n\n**Problem**\n\nThe admin’s **Recent orders** page reads the `orders` table and shows each order’s item and total. For the buyer, all it has is a number: “Customer #3”.\n\nThe names are in another table, `customers`. To show them, the page needs to know how a row in one table points at a row in the other. That’s what keys are for.\n\n```sql\nSELECT *\nFROM orders;\n```\n\nResult (5 rows):\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## A primary key names one row\n\n**Concept**\n\n`customers.id` is the table’s **primary key**. The database guarantees every row has one and no two rows share it, so an id always names exactly one customer.\n\nNames can repeat and cities change, but id 3 will always mean Cleo. That makes it the safe thing for other tables to point at.\n\n```sql\nCREATE TABLE customers (\n  id   INT PRIMARY KEY,\n  name TEXT,\n  city TEXT\n);\n```\n\n## A foreign key points at it\n\n**Concept**\n\nEach order stores a `customer_id`, and `REFERENCES customers(id)` declares it a **foreign key**: a value that should match some customer’s primary key. Follow the arrows from each order to its customer.\n\nTwo arrows land on Ava, because one customer can have many orders, and each order has just one customer. That shape, one-to-many, is the most common relationship there is.\n\n```sql\nCREATE TABLE orders (\n  id          INT PRIMARY KEY,\n  customer_id INT REFERENCES customers(id),\n  item        TEXT,\n  total       INT\n);\n```\n\n## Follow the key to the name\n\n**Query**\n\nNow the page can ask for each order together with the name its key points to. For every order, the database follows `customer_id` to the matching customer and brings the name back, so each name travels across into its order’s row.\n\n“Customer #3” becomes Cleo. This is a **join**, and the next lesson takes it apart. Notice the guest order didn’t make it: its key points at nobody.\n\n```sql\nSELECT orders.id, orders.item, orders.total,\n       customers.name\nFROM orders\nJOIN customers\n  ON customers.id = orders.customer_id;\n```\n\nResult (4 rows):\n\n| id | item | total | name |\n| --- | --- | --- | --- |\n| 101 | Lamp | 40 | Ava |\n| 102 | Desk | 120 | Cleo |\n| 103 | Chair | 75 | Ava |\n| 105 | Rug | 60 | Ben |\n\n## A key that points nowhere\n\n**Watch out**\n\nSuppose `customer_id` had no `REFERENCES`. Then an order for customer 9, who doesn’t exist, goes straight in. Its arrow has nothing to land on, and the order silently drops off the page.\n\nWith the foreign key declared, the database refuses that insert instead, so this can’t happen. You’ll see that refusal in the Changing Data chapter.\n\n```sql\n-- if customer_id weren't declared a foreign key:\nINSERT INTO orders VALUES (106, 9, 'Vase', 35);\n\nSELECT orders.id, orders.item, orders.total,\n       customers.name\nFROM orders\nJOIN customers\n  ON customers.id = orders.customer_id;\n```\n\nResult (4 rows):\n\n| id | item | total | name |\n| --- | --- | --- | --- |\n| 101 | Lamp | 40 | Ava |\n| 102 | Desk | 120 | Cleo |\n| 103 | Chair | 75 | Ava |\n| 105 | Rug | 60 | Ben |\n",
      "labs": [
        {
          "id": "keys-lab",
          "title": "Try it: Keys & relationships",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Follow the key to the name” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);\nINSERT INTO orders (id, customer_id, item, total) VALUES (101, 1, 'Lamp', 40);\nINSERT INTO orders (id, customer_id, item, total) VALUES (102, 3, 'Desk', 120);\nINSERT INTO orders (id, customer_id, item, total) VALUES (103, 1, 'Chair', 75);\nINSERT INTO orders (id, customer_id, item, total) VALUES (104, NULL, 'Mug', 12);\nINSERT INTO orders (id, customer_id, item, total) VALUES (105, 2, 'Rug', 60);",
          "expected": {
            "columns": [
              "id",
              "item",
              "total",
              "name"
            ],
            "rows": [
              [
                101,
                "Lamp",
                40,
                "Ava"
              ],
              [
                102,
                "Desk",
                120,
                "Cleo"
              ],
              [
                103,
                "Chair",
                75,
                "Ava"
              ],
              [
                105,
                "Rug",
                60,
                "Ben"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT orders.id, orders.item, orders.total,\n       customers.name\nFROM orders\nJOIN customers\n  ON customers.id = orders.customer_id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Follow the key to the name” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-inner-join",
      "titleEn": "INNER JOIN",
      "order": 10,
      "contentEn": "Module 02 · Joins. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Lima |\n| 4 | Dan | Rome |\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## Two tables, one page\n\n**Concept**\n\nThe **Recent orders** page needs what was bought and for how much, from `orders`, and who bought it and from where, from `customers`. The arrows are the foreign keys from the last lesson.\n\nAva has two orders, Cleo and Ben one each, Dan none, and order 104 came from a guest checkout, so it points at nobody. The page is waiting for a query that puts the two halves back together.\n\n```sql\nCREATE TABLE customers (\n  id    INT PRIMARY KEY,\n  name  TEXT,\n  city  TEXT\n);\n\nCREATE TABLE orders (\n  id          INT PRIMARY KEY,\n  customer_id INT REFERENCES customers(id),\n  item        TEXT,\n  total       INT\n);\n```\n\n## Join on the key\n\n**Query**\n\n`INNER JOIN` pairs each order with the customer whose `id` matches its `customer_id`. Every line in the diagram is one of those pairs. Ava has two orders, so she is paired twice.\n\nRows that find a partner rise up; rows that don’t stay flat. The pairs have been found, but they haven’t become result rows yet, so the page is still waiting.\n\n```sql\nSELECT customers.name, customers.city,\n       orders.item, orders.total\nFROM orders\nINNER JOIN customers\n  ON orders.customer_id = customers.id;\n```\n\nResult (4 rows):\n\n| name | city | item | total |\n| --- | --- | --- | --- |\n| Ava | Paris | Lamp | 40 |\n| Cleo | Lima | Desk | 120 |\n| Ava | Paris | Chair | 75 |\n| Ben | Oslo | Rug | 60 |\n\n## Each pair becomes a row\n\n**Result**\n\nEach pair is glued into one result row, with the customer’s columns on the left and the order’s on the right.\n\nThe orders page knows nothing about tables or keys. It receives four rows and draws four cards, each with an item, a total, a name and a city. Hover any card, result row or table row to see which pieces it was built from.\n\n## No partner, no row\n\n**Watch out**\n\nTwo rows never reach the page. Dan has signed up but never ordered, so no order points at him. The guest order points at nobody, so there’s no customer to pair it with.\n\n`INNER JOIN` keeps only complete pairs, and drops both without a word. That suits this page, since every card needs a name, but it’s a quiet way for data to go missing. The next lesson shows how to keep them.\n\n## New data, new card\n\n**Database change**\n\nDan finally buys a vase. The shop inserts one row into `orders` carrying his `id`, and nothing else changes.\n\nThe next time the page runs its query, the join finds Dan a partner, the result grows by one row, and a new card appears with the revenue updated. Nobody told the page about Dan. It’s a picture of the query result, and the result follows the data.\n\n```sql\nINSERT INTO orders\nVALUES (106, 4, 'Vase', 35);\n\n-- the page runs its query again:\nSELECT customers.name, customers.city,\n       orders.item, orders.total\nFROM orders\nINNER JOIN customers\n  ON orders.customer_id = customers.id;\n```\n\nResult (5 rows):\n\n| name | city | item | total |\n| --- | --- | --- | --- |\n| Ava | Paris | Lamp | 40 |\n| Cleo | Lima | Desk | 120 |\n| Ava | Paris | Chair | 75 |\n| Ben | Oslo | Rug | 60 |\n| Dan | Rome | Vase | 35 |\n",
      "labs": [
        {
          "id": "inner-join-lab",
          "title": "Try it: INNER JOIN",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Join on the key” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);\nINSERT INTO orders (id, customer_id, item, total) VALUES (101, 1, 'Lamp', 40);\nINSERT INTO orders (id, customer_id, item, total) VALUES (102, 3, 'Desk', 120);\nINSERT INTO orders (id, customer_id, item, total) VALUES (103, 1, 'Chair', 75);\nINSERT INTO orders (id, customer_id, item, total) VALUES (104, NULL, 'Mug', 12);\nINSERT INTO orders (id, customer_id, item, total) VALUES (105, 2, 'Rug', 60);",
          "expected": {
            "columns": [
              "name",
              "city",
              "item",
              "total"
            ],
            "rows": [
              [
                "Ava",
                "Paris",
                "Lamp",
                40
              ],
              [
                "Cleo",
                "Lima",
                "Desk",
                120
              ],
              [
                "Ava",
                "Paris",
                "Chair",
                75
              ],
              [
                "Ben",
                "Oslo",
                "Rug",
                60
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT customers.name, customers.city,\n       orders.item, orders.total\nFROM orders\nINNER JOIN customers\n  ON orders.customer_id = customers.id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Join on the key” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-left-join",
      "titleEn": "LEFT JOIN",
      "order": 11,
      "contentEn": "Module 02 · Joins. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Lima |\n| 4 | Dan | Rome |\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## Someone is missing\n\n**Problem**\n\nThe **Customers** page should list everyone who has signed up, along with what they bought. It was built with the same `INNER JOIN` as the orders page, and that’s a bug.\n\nDan has no orders, so there’s nothing to pair him with and he never reaches the result. A real customer is missing from the page, and nothing on screen says so.\n\n```sql\nSELECT customers.name,\n       orders.item, orders.total\nFROM customers\nINNER JOIN orders\n  ON orders.customer_id = customers.id;\n```\n\nResult (4 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Lamp | 40 |\n| Cleo | Desk | 120 |\n| Ava | Chair | 75 |\n| Ben | Rug | 60 |\n\n## LEFT JOIN keeps every left row\n\n**Query**\n\nOne word fixes it. `LEFT JOIN` keeps every row of the left table, the one named after `FROM`, whether or not it finds a match.\n\nCustomers with orders come out exactly as before. Dan comes out too, as a single row with nothing on the order side, and now every customer is on the page.\n\n```sql\nSELECT customers.name,\n       orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id;\n```\n\nResult (5 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Chair | 75 |\n| Ava | Lamp | 40 |\n| Ben | Rug | 60 |\n| Cleo | Desk | 120 |\n| Dan | NULL | NULL |\n\n## NULL fills the gap\n\n**Concept**\n\nDan’s row still has order columns, but there’s nothing to put in them, so they hold `NULL`.\n\nThe page checks for it and shows **No orders yet** instead of an item and a price. Whenever a page reads the result of an outer join, it has to be ready for those NULLs.\n\n## At least once, not exactly once\n\n**Watch out**\n\n`LEFT JOIN` promises every left row *at least* once. Ava has two orders, so she appears twice; Dan has none, so he appears once, padded with NULLs.\n\nIf the page needs exactly one row per customer, a join alone won’t give it. `EXISTS`, at the end of this chapter, and `GROUP BY`, in the next, both can.\n",
      "labs": [
        {
          "id": "left-join-lab",
          "title": "Try it: LEFT JOIN",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “LEFT JOIN keeps every left row” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);\nINSERT INTO orders (id, customer_id, item, total) VALUES (101, 1, 'Lamp', 40);\nINSERT INTO orders (id, customer_id, item, total) VALUES (102, 3, 'Desk', 120);\nINSERT INTO orders (id, customer_id, item, total) VALUES (103, 1, 'Chair', 75);\nINSERT INTO orders (id, customer_id, item, total) VALUES (104, NULL, 'Mug', 12);\nINSERT INTO orders (id, customer_id, item, total) VALUES (105, 2, 'Rug', 60);",
          "expected": {
            "columns": [
              "name",
              "item",
              "total"
            ],
            "rows": [
              [
                "Ava",
                "Chair",
                75
              ],
              [
                "Ava",
                "Lamp",
                40
              ],
              [
                "Ben",
                "Rug",
                60
              ],
              [
                "Cleo",
                "Desk",
                120
              ],
              [
                "Dan",
                null,
                null
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT customers.name,\n       orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id;",
          "hint": "The query reads from `customers`, `orders`. Compare the “LEFT JOIN keeps every left row” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-right-full-join",
      "titleEn": "RIGHT & FULL OUTER JOIN",
      "order": 12,
      "contentEn": "Module 02 · Joins. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Lima |\n| 4 | Dan | Rome |\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## RIGHT JOIN keeps every order\n\n**Query**\n\nAn audit page wants every order, with its buyer where there is one. `RIGHT JOIN` keeps every row of the right table, `orders`, matched or not.\n\nThe guest checkout shows up with NULL on the customer side. Dan is gone again: the left table no longer gets the promise.\n\n```sql\nSELECT customers.name,\n       orders.item, orders.total\nFROM customers\nRIGHT JOIN orders\n  ON orders.customer_id = customers.id;\n```\n\nResult (5 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Lamp | 40 |\n| Ava | Chair | 75 |\n| Ben | Rug | 60 |\n| Cleo | Desk | 120 |\n| NULL | Mug | 12 |\n\n## A RIGHT JOIN is a LEFT JOIN, turned around\n\n**Concept**\n\nSwap the two tables and say `LEFT JOIN`: now `orders` is on the left, and it keeps every row. The tables trade places, and the result holds exactly the same five rows, just in another order, since nothing asked for one.\n\nThat’s why you rarely see `RIGHT JOIN` in the wild. Most people put the table they want to keep first and use `LEFT JOIN`, because it reads in the same order as the sentence in their head.\n\n```sql\nSELECT customers.name,\n       orders.item, orders.total\nFROM orders\nLEFT JOIN customers\n  ON orders.customer_id = customers.id;\n```\n\nResult (5 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Lamp | 40 |\n| Cleo | Desk | 120 |\n| Ava | Chair | 75 |\n| NULL | Mug | 12 |\n| Ben | Rug | 60 |\n\n## FULL OUTER JOIN keeps both sides\n\n**Query**\n\n`FULL OUTER JOIN` keeps the unmatched rows from both tables at once. The pairs come out as before, Dan arrives with an empty order side, and the guest order arrives with an empty customer side.\n\nSix rows, six cards: nothing is lost on either side. It’s the join for comparing two lists and seeing everything at once.\n\n```sql\nSELECT customers.name,\n       orders.item, orders.total\nFROM customers\nFULL OUTER JOIN orders\n  ON orders.customer_id = customers.id;\n```\n\nResult (6 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Lamp | 40 |\n| Ava | Chair | 75 |\n| Ben | Rug | 60 |\n| Cleo | Desk | 120 |\n| Dan | NULL | NULL |\n| NULL | Mug | 12 |\n\n## Only the leftovers\n\n**Pattern**\n\nAn audit usually wants the opposite: only the things that don’t line up. Keep the full join, then keep only rows where one side came back NULL.\n\nWhat’s left is a customer with no orders and an order with no customer: exactly the two cases worth a second look.\n\n```sql\nSELECT customers.name,\n       orders.item, orders.total\nFROM customers\nFULL OUTER JOIN orders\n  ON orders.customer_id = customers.id\nWHERE customers.id IS NULL\n   OR orders.id IS NULL;\n```\n\nResult (2 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Dan | NULL | NULL |\n| NULL | Mug | 12 |\n",
      "labs": [
        {
          "id": "right-full-join-lab",
          "title": "Try it: RIGHT & FULL OUTER JOIN",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Only the leftovers” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);\nINSERT INTO orders (id, customer_id, item, total) VALUES (101, 1, 'Lamp', 40);\nINSERT INTO orders (id, customer_id, item, total) VALUES (102, 3, 'Desk', 120);\nINSERT INTO orders (id, customer_id, item, total) VALUES (103, 1, 'Chair', 75);\nINSERT INTO orders (id, customer_id, item, total) VALUES (104, NULL, 'Mug', 12);\nINSERT INTO orders (id, customer_id, item, total) VALUES (105, 2, 'Rug', 60);",
          "expected": {
            "columns": [
              "name",
              "item",
              "total"
            ],
            "rows": [
              [
                "Dan",
                null,
                null
              ],
              [
                null,
                "Mug",
                12
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT customers.name,\n       orders.item, orders.total\nFROM customers\nFULL OUTER JOIN orders\n  ON orders.customer_id = customers.id\nWHERE customers.id IS NULL\n   OR orders.id IS NULL;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Only the leftovers” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-cross-join",
      "titleEn": "CROSS JOIN",
      "order": 13,
      "contentEn": "Module 02 · Joins. This lesson works with `sizes`, `colours`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`sizes`**\n\n| id | size |\n| --- | --- |\n| 1 | S |\n| 2 | M |\n| 3 | L |\n\n**`colours`**\n\n| id | colour |\n| --- | --- |\n| 1 | Red |\n| 2 | Blue |\n| 3 | Green |\n| 4 | Black |\n\n## Two short lists\n\n**Concept**\n\nA T-shirt comes in three sizes and four colours, kept in two small tables. The product page needs one chip per variant: every size in every colour.\n\nThere’s no key linking the tables, and there shouldn’t be: no size belongs to a colour. What the page wants is every possible pair.\n\n```sql\n-- the product page needs every size\n-- in every colour\n```\n\n## CROSS JOIN pairs everything\n\n**Query**\n\n`CROSS JOIN` pairs every row on the left with every row on the right, with no condition at all. Each size sends a line to every colour.\n\nThe pairs land in a grid, one row per size and one column per colour: S with all four colours, then M, then L.\n\n```sql\nSELECT sizes.size, colours.colour\nFROM sizes\nCROSS JOIN colours;\n```\n\nResult (12 rows):\n\n| size | colour |\n| --- | --- |\n| S | Red |\n| S | Blue |\n| S | Green |\n| S | Black |\n| M | Red |\n| M | Blue |\n| M | Green |\n| M | Black |\n| L | Red |\n| L | Blue |\n| L | Green |\n| L | Black |\n\n## Still just rows\n\n**Result**\n\nThe grid is only a way to picture it. The result is a plain list of 12 rows, each a size and a colour, and the page turns each one into a variant chip.\n\nThe row count is always the two counts multiplied: 3 sizes × 4 colours = 12.\n\n## It grows fast\n\n**Watch out**\n\nAdd one size and four more rows appear: 4 × 4 = 16. Two tables of a thousand rows each would give a million.\n\nThat’s why an accidental cross join is dangerous. Leave out a join’s `ON` condition, or list two tables in `FROM` with no condition linking them, and you get every pair without asking for it.\n\n```sql\nINSERT INTO sizes VALUES (4, 'XL');\n\nSELECT sizes.size, colours.colour\nFROM sizes\nCROSS JOIN colours;\n```\n\nResult (16 rows):\n\n| size | colour |\n| --- | --- |\n| S | Red |\n| S | Blue |\n| S | Green |\n| S | Black |\n| M | Red |\n| M | Blue |\n| M | Green |\n| M | Black |\n| L | Red |\n| L | Blue |\n| L | Green |\n| L | Black |\n| XL | Red |\n| XL | Blue |\n\n*… 2 more rows*\n",
      "labs": [
        {
          "id": "cross-join-lab",
          "title": "Try it: CROSS JOIN",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “CROSS JOIN pairs everything” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: sizes(id, size); colours(id, colour)\n\n",
          "setupSql": "CREATE TABLE sizes (id INTEGER PRIMARY KEY, size TEXT);\nINSERT INTO sizes (id, size) VALUES (1, 'S');\nINSERT INTO sizes (id, size) VALUES (2, 'M');\nINSERT INTO sizes (id, size) VALUES (3, 'L');\nCREATE TABLE colours (id INTEGER PRIMARY KEY, colour TEXT);\nINSERT INTO colours (id, colour) VALUES (1, 'Red');\nINSERT INTO colours (id, colour) VALUES (2, 'Blue');\nINSERT INTO colours (id, colour) VALUES (3, 'Green');\nINSERT INTO colours (id, colour) VALUES (4, 'Black');",
          "expected": {
            "columns": [
              "size",
              "colour"
            ],
            "rows": [
              [
                "S",
                "Red"
              ],
              [
                "S",
                "Blue"
              ],
              [
                "S",
                "Green"
              ],
              [
                "S",
                "Black"
              ],
              [
                "M",
                "Red"
              ],
              [
                "M",
                "Blue"
              ],
              [
                "M",
                "Green"
              ],
              [
                "M",
                "Black"
              ],
              [
                "L",
                "Red"
              ],
              [
                "L",
                "Blue"
              ],
              [
                "L",
                "Green"
              ],
              [
                "L",
                "Black"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT sizes.size, colours.colour\nFROM sizes\nCROSS JOIN colours;",
          "hint": "The query reads from `sizes`, `colours`. Compare the “CROSS JOIN pairs everything” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-self-join",
      "titleEn": "Self join",
      "order": 14,
      "contentEn": "Module 02 · Joins. This lesson works with `employees`, linked by `employees.manager_id` → `employees.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`employees`**\n\n| id | name | role | manager_id |\n| --- | --- | --- | --- |\n| 1 | Maya | CEO | NULL |\n| 2 | Noah | Eng lead | 1 |\n| 3 | Olga | Design lead | 1 |\n| 4 | Pete | Engineer | 2 |\n| 5 | Quinn | Engineer | 2 |\n| 6 | Rosa | Designer | 3 |\n\n## A key into the same table\n\n**Concept**\n\nA company keeps everyone in one table, `employees`. Each person’s `manager_id` is the `id` of the person they report to, so the foreign key points back into the same table.\n\nFollow the arrows: Pete and Quinn report to Noah, Noah and Olga to Maya. Maya’s `manager_id` is NULL, because she’s the CEO. The directory on the right can only show numbers so far.\n\n```sql\nSELECT *\nFROM employees;\n```\n\nResult (6 rows):\n\n| id | name | role | manager_id |\n| --- | --- | --- | --- |\n| 1 | Maya | CEO | NULL |\n| 2 | Noah | Eng lead | 1 |\n| 3 | Olga | Design lead | 1 |\n| 4 | Pete | Engineer | 2 |\n| 5 | Quinn | Engineer | 2 |\n| 6 | Rosa | Designer | 3 |\n\n## Join the table to itself\n\n**Query**\n\nTo put a manager’s name next to each person, the query reads `employees` twice: once as the person, and once as their boss. `AS boss` gives the second copy its own name, so the two can be told apart.\n\nNow it’s an ordinary join between two tables that happen to hold the same rows. Each person’s `manager_id` finds its row in the copy, and that row’s name comes back as `manager`.\n\n```sql\nSELECT employees.name,\n       boss.name AS manager\nFROM employees\nJOIN employees AS boss\n  ON employees.manager_id = boss.id;\n```\n\nResult (5 rows):\n\n| name | manager |\n| --- | --- |\n| Noah | Maya |\n| Olga | Maya |\n| Pete | Noah |\n| Quinn | Noah |\n| Rosa | Olga |\n\n## The CEO has no boss\n\n**Query**\n\nThe inner join lost Maya, whose `manager_id` is NULL. A `LEFT JOIN` keeps her, with NULL as her manager.\n\nThe directory shows her as the top of the org. Everything from the outer-join lessons applies here unchanged: a self join is just a join.\n\n```sql\nSELECT employees.name,\n       boss.name AS manager\nFROM employees\nLEFT JOIN employees AS boss\n  ON employees.manager_id = boss.id;\n```\n\nResult (6 rows):\n\n| name | manager |\n| --- | --- |\n| Maya | NULL |\n| Noah | Maya |\n| Olga | Maya |\n| Pete | Noah |\n| Quinn | Noah |\n| Rosa | Olga |\n\n## Noah’s team\n\n**Pattern**\n\nFiltering on the boss side answers “who reports to Noah?”: `WHERE boss.name = 'Noah'` keeps the rows whose copy-side match is Noah.\n\nPete and Quinn come back. The same table answers questions in both directions, depending on which copy you filter.\n\n```sql\nSELECT employees.name,\n       boss.name AS manager\nFROM employees\nJOIN employees AS boss\n  ON employees.manager_id = boss.id\nWHERE boss.name = 'Noah';\n```\n\nResult (2 rows):\n\n| name | manager |\n| --- | --- |\n| Pete | Noah |\n| Quinn | Noah |\n",
      "labs": [
        {
          "id": "self-join-lab",
          "title": "Try it: Self join",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Noah’s team” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: employees(id, name, role, manager_id)\n\n",
          "setupSql": "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, role TEXT, manager_id INTEGER);\nINSERT INTO employees (id, name, role, manager_id) VALUES (1, 'Maya', 'CEO', NULL);\nINSERT INTO employees (id, name, role, manager_id) VALUES (2, 'Noah', 'Eng lead', 1);\nINSERT INTO employees (id, name, role, manager_id) VALUES (3, 'Olga', 'Design lead', 1);\nINSERT INTO employees (id, name, role, manager_id) VALUES (4, 'Pete', 'Engineer', 2);\nINSERT INTO employees (id, name, role, manager_id) VALUES (5, 'Quinn', 'Engineer', 2);\nINSERT INTO employees (id, name, role, manager_id) VALUES (6, 'Rosa', 'Designer', 3);",
          "expected": {
            "columns": [
              "name",
              "manager"
            ],
            "rows": [
              [
                "Pete",
                "Noah"
              ],
              [
                "Quinn",
                "Noah"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT employees.name,\n       boss.name AS manager\nFROM employees\nJOIN employees AS boss\n  ON employees.manager_id = boss.id\nWHERE boss.name = 'Noah';",
          "hint": "The query reads from `employees`. Compare the “Noah’s team” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-left-join-where",
      "titleEn": "The WHERE that undoes a LEFT JOIN",
      "order": 15,
      "contentEn": "Module 02 · Joins. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Lima |\n| 4 | Dan | Rome |\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## Every customer, as before\n\n**Concept**\n\nThe customers page lists everyone, with their orders. It uses a `LEFT JOIN`, so Dan, who has no orders, is on it.\n\nNow the page should show only **big** orders, over $50, but still list every customer. There are two places the new condition could go.\n\n```sql\nSELECT customers.name, orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id;\n```\n\nResult (5 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Chair | 75 |\n| Ava | Lamp | 40 |\n| Ben | Rug | 60 |\n| Cleo | Desk | 120 |\n| Dan | NULL | NULL |\n\n## Filter in WHERE\n\n**Watch out**\n\nPutting it in `WHERE` runs it *after* the join. Dan’s row has NULL for `total`, NULL > 50 is unknown, and the row is dropped. So is Ava’s $40 lamp.\n\nDan is gone again. The `LEFT JOIN` kept him, and then the WHERE threw away exactly the rows it had kept: the query now behaves like an inner join.\n\n```sql\nSELECT customers.name, orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\nWHERE orders.total > 50;\n```\n\nResult (3 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Cleo | Desk | 120 |\n| Ava | Chair | 75 |\n| Ben | Rug | 60 |\n\n## Move it into ON\n\n**Query**\n\nMoved into `ON`, the condition becomes part of the matching. Only orders over $50 count as a partner, so Ava’s lamp doesn’t pair with her any more.\n\nBut a `LEFT JOIN` still keeps every customer, partner or not. Dan is back with NULLs, and Ava keeps just her chair. Every customer, with their big orders: what the page wanted.\n\n```sql\nSELECT customers.name, orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\n AND orders.total > 50;\n```\n\nResult (4 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Chair | 75 |\n| Ben | Rug | 60 |\n| Cleo | Desk | 120 |\n| Dan | NULL | NULL |\n\n## Which filter goes where\n\n**Pattern**\n\nThe rule of thumb: a condition on the **right** table of a LEFT JOIN goes in `ON`; a condition on the **left** table goes in `WHERE`.\n\nFiltering customers by city is a genuine choice about which customers to show, so it belongs in WHERE. Dan lives in Rome, so this time he’s meant to drop out.\n\n```sql\nSELECT customers.name, orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\n AND orders.total > 50\nWHERE customers.city <> 'Rome';\n```\n\nResult (3 rows):\n\n| name | item | total |\n| --- | --- | --- |\n| Ava | Chair | 75 |\n| Ben | Rug | 60 |\n| Cleo | Desk | 120 |\n",
      "labs": [
        {
          "id": "left-join-where-lab",
          "title": "Try it: The WHERE that undoes a LEFT JOIN",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Which filter goes where” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);\nINSERT INTO orders (id, customer_id, item, total) VALUES (101, 1, 'Lamp', 40);\nINSERT INTO orders (id, customer_id, item, total) VALUES (102, 3, 'Desk', 120);\nINSERT INTO orders (id, customer_id, item, total) VALUES (103, 1, 'Chair', 75);\nINSERT INTO orders (id, customer_id, item, total) VALUES (104, NULL, 'Mug', 12);\nINSERT INTO orders (id, customer_id, item, total) VALUES (105, 2, 'Rug', 60);",
          "expected": {
            "columns": [
              "name",
              "item",
              "total"
            ],
            "rows": [
              [
                "Ava",
                "Chair",
                75
              ],
              [
                "Ben",
                "Rug",
                60
              ],
              [
                "Cleo",
                "Desk",
                120
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT customers.name, orders.item, orders.total\nFROM customers\nLEFT JOIN orders\n  ON orders.customer_id = customers.id\n AND orders.total > 50\nWHERE customers.city <> 'Rome';",
          "hint": "The query reads from `customers`, `orders`. Compare the “Which filter goes where” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-exists",
      "titleEn": "EXISTS & NOT EXISTS",
      "order": 16,
      "contentEn": "Module 02 · Joins. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name | city |\n| --- | --- | --- |\n| 1 | Ava | Paris |\n| 2 | Ben | Oslo |\n| 3 | Cleo | Lima |\n| 4 | Dan | Rome |\n\n**`orders`**\n\n| id | customer_id | item | total |\n| --- | --- | --- | --- |\n| 101 | 1 | Lamp | 40 |\n| 102 | 3 | Desk | 120 |\n| 103 | 1 | Chair | 75 |\n| 104 | NULL | Mug | 12 |\n| 105 | 2 | Rug | 60 |\n\n## The join way repeats people\n\n**Problem**\n\nMarketing wants a list of customers who have ordered at least once. Joining customers to orders finds them, but a join makes one row per *pair*.\n\nAva has two orders, so she’s on the page twice. The question was about customers, yet the answer is shaped by orders.\n\n```sql\nSELECT customers.name, customers.city\nFROM customers\nJOIN orders\n  ON orders.customer_id = customers.id;\n```\n\nResult (4 rows):\n\n| name | city |\n| --- | --- |\n| Ava | Paris |\n| Cleo | Lima |\n| Ava | Paris |\n| Ben | Oslo |\n\n## EXISTS stops at the first match\n\n**Query**\n\n`EXISTS` asks a yes-or-no question per customer: is there at least one matching order? Each customer sends a probe into `orders`, and the probe stops at the first match.\n\nAva is kept once, however many orders she has; her second order is never even looked at. Dan’s probe finds nothing, so he’s out.\n\n```sql\nSELECT name, city\nFROM customers\nWHERE EXISTS (\n  SELECT 1 FROM orders\n  WHERE orders.customer_id = customers.id\n);\n```\n\nResult (3 rows):\n\n| name | city |\n| --- | --- |\n| Ava | Paris |\n| Ben | Oslo |\n| Cleo | Lima |\n\n## NOT EXISTS finds who has none\n\n**Pattern**\n\nFlip it to `NOT EXISTS` and only the customers whose probe comes back empty are kept. That’s Dan.\n\nThis is the cleanest way to ask “who has none?”, and it says exactly what it means. Marketing gets its **Win them back** list.\n\n```sql\nSELECT name, city\nFROM customers\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders\n  WHERE orders.customer_id = customers.id\n);\n```\n\nResult (1 row):\n\n| name | city |\n| --- | --- |\n| Dan | Rome |\n\n## NOT IN and the NULL trap\n\n**Watch out**\n\nSomeone writes the same list with `NOT IN` instead, and the page comes back empty. The list of ids includes a NULL, from the guest order.\n\nFor Dan, “4 is not in (1, 3, 1, NULL, 2)” means 4 ≠ NULL, which is unknown, so the whole test is unknown and he’s dropped. One NULL in the list and nothing can ever pass.\n\n```sql\nSELECT name, city\nFROM customers\nWHERE id NOT IN (\n  SELECT customer_id FROM orders\n);\n```\n\nResult: no rows.\n\n## Keep NULLs out of the list\n\n**Pattern**\n\nFiltering the NULL out of the list brings Dan back: with no NULL left, “4 is not in (1, 3, 1, 2)” is simply true.\n\nIt works, but you have to remember it every time. `NOT EXISTS` has no such trap, which is why it’s usually the better habit.\n\n```sql\nSELECT name, city\nFROM customers\nWHERE id NOT IN (\n  SELECT customer_id FROM orders\n  WHERE customer_id IS NOT NULL\n);\n```\n\nResult (1 row):\n\n| name | city |\n| --- | --- |\n| Dan | Rome |\n",
      "labs": [
        {
          "id": "exists-lab",
          "title": "Try it: EXISTS & NOT EXISTS",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Keep NULLs out of the list” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name, city); orders(id, customer_id, item, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total INTEGER);\nINSERT INTO orders (id, customer_id, item, total) VALUES (101, 1, 'Lamp', 40);\nINSERT INTO orders (id, customer_id, item, total) VALUES (102, 3, 'Desk', 120);\nINSERT INTO orders (id, customer_id, item, total) VALUES (103, 1, 'Chair', 75);\nINSERT INTO orders (id, customer_id, item, total) VALUES (104, NULL, 'Mug', 12);\nINSERT INTO orders (id, customer_id, item, total) VALUES (105, 2, 'Rug', 60);",
          "expected": {
            "columns": [
              "name",
              "city"
            ],
            "rows": [
              [
                "Dan",
                "Rome"
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT name, city\nFROM customers\nWHERE id NOT IN (\n  SELECT customer_id FROM orders\n  WHERE customer_id IS NOT NULL\n);",
          "hint": "The query reads from `customers`, `orders`. Compare the “Keep NULLs out of the list” step above with the expected columns."
        }
      ],
      "sectionEn": "02 Joins"
    },
    {
      "slug": "sql-aggregates",
      "titleEn": "COUNT, SUM, AVG, MIN, MAX",
      "order": 17,
      "contentEn": "Module 03 · Aggregation. This lesson works with `orders`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## Many rows, one number\n\n**Query**\n\nThe admin dashboard opens with a row of headline numbers. The first is simply how many orders there are, and `COUNT(*)` answers it: each row is counted once, whatever it holds.\n\nWatch each order slide into a single cell. A query with an aggregate like this collapses all its rows into one, and the tile counts up to 8.\n\n```sql\nSELECT COUNT(*) AS orders\nFROM orders;\n```\n\nResult (1 row):\n\n| orders |\n| --- |\n| 8 |\n\n## SUM adds up a column\n\n**Query**\n\nRevenue is the sum of every order’s total. `SUM(total)` reads the `total` column from top to bottom, and every value slides together into one cell: $490.\n\nThe result is still one row. Each aggregate in the `SELECT` becomes one column of it, and the dashboard turns each column into a tile.\n\n```sql\nSELECT COUNT(*) AS orders,\n       SUM(total) AS revenue\nFROM orders;\n```\n\nResult (1 row):\n\n| orders | revenue |\n| --- | --- |\n| 8 | 490 |\n\n## AVG, MIN and MAX\n\n**Query**\n\nThree more aggregates fill out the dashboard: `AVG` for the average order, `MIN` and `MAX` for the smallest and largest. Each reads the same column and folds it into its own cell.\n\nOne query, one pass over the table, five numbers. Asking for them together is cheaper than five separate queries, and they can’t disagree with each other.\n\n```sql\nSELECT COUNT(*) AS orders,\n       SUM(total) AS revenue,\n       AVG(total) AS avg_order,\n       MIN(total) AS smallest,\n       MAX(total) AS largest\nFROM orders;\n```\n\nResult (1 row):\n\n| orders | revenue | avg_order | smallest | largest |\n| --- | --- | --- | --- | --- |\n| 8 | 490 | 61.25 | 25 | 120 |\n\n## Nothing to add up\n\n**Watch out**\n\nThe same dashboard, filtered to Dan, who has never ordered. No rows pass the `WHERE`, and you still get exactly one row back.\n\n`COUNT` of nothing is 0. But `SUM`, `AVG`, `MIN` and `MAX` of nothing are `NULL`: there is no sum of no numbers. The page printed what it got, so Dan’s revenue reads “$null”.\n\n```sql\nSELECT COUNT(*) AS orders,\n       SUM(total) AS revenue,\n       AVG(total) AS avg_order,\n       MIN(total) AS smallest,\n       MAX(total) AS largest\nFROM orders\nWHERE customer_id = 4;\n```\n\nResult (1 row):\n\n| orders | revenue | avg_order | smallest | largest |\n| --- | --- | --- | --- | --- |\n| 0 | NULL | NULL | NULL | NULL |\n\n## COALESCE fills the gap\n\n**Pattern**\n\nFor revenue, “nothing” really does mean $0, so `COALESCE(SUM(total), 0)` swaps the NULL for a zero inside the query.\n\nAn average of no orders isn’t zero, though; it simply doesn’t exist. For those the page shows a dash instead. Decide, number by number, what “no data” should look like.\n\n```sql\nSELECT COUNT(*) AS orders,\n       COALESCE(SUM(total), 0) AS revenue,\n       AVG(total) AS avg_order,\n       MIN(total) AS smallest,\n       MAX(total) AS largest\nFROM orders\nWHERE customer_id = 4;\n```\n\nResult (1 row):\n\n| orders | revenue | avg_order | smallest | largest |\n| --- | --- | --- | --- | --- |\n| 0 | 0 | NULL | NULL | NULL |\n",
      "labs": [
        {
          "id": "aggregates-lab",
          "title": "Try it: COUNT, SUM, AVG, MIN, MAX",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “COALESCE fills the gap” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "orders",
              "revenue",
              "avg_order",
              "smallest",
              "largest"
            ],
            "rows": [
              [
                0,
                0,
                null,
                null,
                null
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT COUNT(*) AS orders,\n       COALESCE(SUM(total), 0) AS revenue,\n       AVG(total) AS avg_order,\n       MIN(total) AS smallest,\n       MAX(total) AS largest\nFROM orders\nWHERE customer_id = 4;",
          "hint": "The query reads from `orders`. Compare the “COALESCE fills the gap” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-dates",
      "titleEn": "Working with dates",
      "order": 18,
      "contentEn": "Module 03 · Aggregation. This lesson works with `orders`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`orders`**\n\n| id | total | placed_at |\n| --- | --- | --- |\n| 101 | 40 | 2026-03-02 10:15 |\n| 102 | 120 | 2026-03-02 16:40 |\n| 103 | 75 | 2026-03-03 09:05 |\n| 104 | 45 | 2026-03-04 04:30 |\n| 105 | 60 | 2026-03-04 13:20 |\n| 106 | 35 | 2026-04-01 11:00 |\n| 107 | 90 | 2026-04-02 18:45 |\n| 108 | 25 | 2026-04-03 08:10 |\n\n## Every order is its own moment\n\n**Problem**\n\nThe sales chart wants revenue per day. Grouping by `placed_at` doesn’t get there: it records the exact minute an order was placed, so no two orders land in the same bucket.\n\nEight orders, eight buckets, eight thin bars. The timestamps are too precise to group on as they are.\n\n```sql\nSELECT placed_at,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY placed_at\nORDER BY placed_at;\n```\n\nResult (8 rows):\n\n| placed_at | revenue |\n| --- | --- |\n| 2026-03-02 10:15 | 40 |\n| 2026-03-02 16:40 | 120 |\n| 2026-03-03 09:05 | 75 |\n| 2026-03-04 04:30 | 45 |\n| 2026-03-04 13:20 | 60 |\n| 2026-04-01 11:00 | 35 |\n| 2026-04-02 18:45 | 90 |\n| 2026-04-03 08:10 | 25 |\n\n## date_trunc snaps to the day\n\n**Query**\n\n`date_trunc('day', placed_at)` cuts each timestamp down to the start of its day, so 10:15 and 16:40 on 2 March both become 2 March.\n\nOrders that snap to the same day fall into the same bucket, and each bucket becomes one bar. Eight orders now make six days.\n\n```sql\nSELECT date_trunc('day', placed_at) AS day,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY day\nORDER BY day;\n```\n\nResult (6 rows):\n\n| day | revenue |\n| --- | --- |\n| 2026-03-02 00:00:00 | 160 |\n| 2026-03-03 00:00:00 | 75 |\n| 2026-03-04 00:00:00 | 105 |\n| 2026-04-01 00:00:00 | 35 |\n| 2026-04-02 00:00:00 | 90 |\n| 2026-04-03 00:00:00 | 25 |\n\n## Or to the month\n\n**Query**\n\nChange one word and the same orders snap to the first of their month instead. The day buckets pour into two month buckets, March and April.\n\nThe chart switches from six bars to two. Same rows underneath; only the size of the grid they snap to changed.\n\n```sql\nSELECT date_trunc('month', placed_at) AS month,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY month\nORDER BY month;\n```\n\nResult (2 rows):\n\n| month | revenue |\n| --- | --- |\n| 2026-03-01 00:00:00 | 340 |\n| 2026-04-01 00:00:00 | 150 |\n\n## Whose midnight?\n\n**Watch out**\n\nThe shop is in Lima. Cleo placed order 104 late on the evening of 3 March, yet the chart counts it on the 4th.\n\nPostgres stores these timestamps in UTC, and Lima is five hours behind. 23:30 on 3 March in Lima is already 04:30 on the 4th in UTC, and “day” here means a UTC day.\n\n```sql\nSELECT date_trunc('day', placed_at) AS day,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY day\nORDER BY day;\n```\n\nResult (6 rows):\n\n| day | revenue |\n| --- | --- |\n| 2026-03-02 00:00:00 | 160 |\n| 2026-03-03 00:00:00 | 75 |\n| 2026-03-04 00:00:00 | 105 |\n| 2026-04-01 00:00:00 | 35 |\n| 2026-04-02 00:00:00 | 90 |\n| 2026-04-03 00:00:00 | 25 |\n\n## Count days where the shop is\n\n**Pattern**\n\n`AT TIME ZONE 'America/Lima'` converts each timestamp to Lima’s clock before it is cut to a day. Every time in the buckets moves back five hours.\n\nFor most orders the day stays the same, but order 104 jumps back to 3 March, and its bar moves with it. Decide which clock defines a “day” before you group by one.\n\n```sql\nSELECT date_trunc('day',\n         placed_at AT TIME ZONE 'America/Lima') AS day,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY day\nORDER BY day;\n```\n\nResult (6 rows):\n\n| day | revenue |\n| --- | --- |\n| 2026-03-02 00:00:00 | 160 |\n| 2026-03-03 00:00:00 | 75 |\n| 2026-03-04 00:00:00 | 105 |\n| 2026-04-01 00:00:00 | 35 |\n| 2026-04-02 00:00:00 | 90 |\n| 2026-04-03 00:00:00 | 25 |\n",
      "labs": [
        {
          "id": "dates-lab",
          "title": "Try it: Working with dates",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Count days where the shop is” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: orders(id, total, placed_at)\n\n",
          "setupSql": "CREATE TABLE orders (id INTEGER PRIMARY KEY, total INTEGER, placed_at TEXT, customer_id INTEGER);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (101, 40, '2026-03-02 10:15', 1);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (102, 120, '2026-03-02 16:40', 3);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (103, 75, '2026-03-03 09:05', 1);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (104, 45, '2026-03-04 04:30', 3);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (105, 60, '2026-03-04 13:20', 2);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (106, 35, '2026-04-01 11:00', 2);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (107, 90, '2026-04-02 18:45', 1);\nINSERT INTO orders (id, total, placed_at, customer_id) VALUES (108, 25, '2026-04-03 08:10', 3);",
          "expected": {
            "columns": [
              "day",
              "revenue"
            ],
            "rows": [
              [
                "2026-03-02 00:00:00",
                160
              ],
              [
                "2026-03-03 00:00:00",
                75
              ],
              [
                "2026-03-04 00:00:00",
                105
              ],
              [
                "2026-04-01 00:00:00",
                35
              ],
              [
                "2026-04-02 00:00:00",
                90
              ],
              [
                "2026-04-03 00:00:00",
                25
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT date_trunc('day',\n         placed_at AT TIME ZONE 'America/Lima') AS day,\n       SUM(total) AS revenue\nFROM orders\nGROUP BY day\nORDER BY day;",
          "hint": "The query reads from `orders`. Compare the “Count days where the shop is” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-group-by",
      "titleEn": "GROUP BY",
      "order": 19,
      "contentEn": "Module 03 · Aggregation. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total | placed_at |\n| --- | --- | --- | --- |\n| 101 | 1 | 40 | 2026-03-02 10:15 |\n| 102 | 3 | 120 | 2026-03-02 16:40 |\n| 103 | 1 | 75 | 2026-03-03 09:05 |\n| 104 | 3 | 45 | 2026-03-04 04:30 |\n| 105 | 2 | 60 | 2026-03-04 13:20 |\n| 106 | 2 | 35 | 2026-04-01 11:00 |\n| 107 | 1 | 90 | 2026-04-02 18:45 |\n| 108 | 3 | 25 | 2026-04-03 08:10 |\n\n## One total for the whole shop\n\n**Concept**\n\nThe revenue page should show one bar per customer. With just `SUM(total)`, every order falls into one big bucket, and the page gets a single number for the whole shop: $490.\n\nThat’s what an aggregate does on its own: all the rows become one. To get one number *per customer*, the rows need to be sorted into separate buckets first.\n\n```sql\nSELECT SUM(total) AS revenue\nFROM orders;\n```\n\nResult (1 row):\n\n| revenue |\n| --- |\n| 490 |\n\n## GROUP BY makes a bucket per customer\n\n**Query**\n\n`GROUP BY customers.name` sorts the joined rows into one bucket per name. Each order follows the key to its customer and drops into that customer’s bucket.\n\nThen `SUM` runs once per bucket, and each bucket collapses into one result row: Ava $205, Cleo $190, Ben $95. Dan never ordered, so he has no bucket at all.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name\nORDER BY customers.name;\n```\n\nResult (3 rows):\n\n| name | revenue |\n| --- | --- |\n| Ava | 205 |\n| Ben | 95 |\n| Cleo | 190 |\n\n## Grouped or aggregated, nothing else\n\n**Watch out**\n\nSomeone asks for `orders.total` as it is, without `SUM`. Postgres refuses. Ava’s bucket holds three totals, and the query hasn’t said which one to show.\n\nEvery column in a grouped query must either be something you grouped by, which has one value per bucket, or an aggregate, which turns a bucket into one value.\n\n```sql\nSELECT customers.name,\n       orders.total\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name\nORDER BY customers.name;\n```\n\nResult (3 rows):\n\n| name | total |\n| --- | --- |\n| Ava | 40 |\n| Ben | 60 |\n| Cleo | 120 |\n\n## Biggest first\n\n**Query**\n\nThe chart reads better biggest first. `ORDER BY revenue DESC` sorts the buckets’ results by their totals. Sorting happens after grouping, so it can use the `revenue` alias.\n\nBen drops to the bottom and Cleo moves up. The buckets haven’t changed, only the order their rows come out in.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name\nORDER BY revenue DESC;\n```\n\nResult (3 rows):\n\n| name | revenue |\n| --- | --- |\n| Ava | 205 |\n| Cleo | 190 |\n| Ben | 95 |\n\n## Two columns, smaller buckets\n\n**Query**\n\nGroup by two columns and each bucket holds one customer in one month. Every customer’s bucket splits in two, March and April, and the orders move into the smaller buckets.\n\nSix buckets, six rows, six bars. Each extra `GROUP BY` column makes the buckets smaller and the result longer.\n\n```sql\nSELECT customers.name,\n       date_trunc('month', orders.placed_at) AS month,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name, month\nORDER BY customers.name, month;\n```\n\nResult (6 rows):\n\n| name | month | revenue |\n| --- | --- | --- |\n| Ava | 2026-03-01 00:00:00 | 115 |\n| Ava | 2026-04-01 00:00:00 | 90 |\n| Ben | 2026-03-01 00:00:00 | 60 |\n| Ben | 2026-04-01 00:00:00 | 35 |\n| Cleo | 2026-03-01 00:00:00 | 165 |\n| Cleo | 2026-04-01 00:00:00 | 25 |\n",
      "labs": [
        {
          "id": "group-by-lab",
          "title": "Try it: GROUP BY",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Two columns, smaller buckets” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total, placed_at)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "month",
              "revenue"
            ],
            "rows": [
              [
                "Ava",
                "2026-03-01 00:00:00",
                115
              ],
              [
                "Ava",
                "2026-04-01 00:00:00",
                90
              ],
              [
                "Ben",
                "2026-03-01 00:00:00",
                60
              ],
              [
                "Ben",
                "2026-04-01 00:00:00",
                35
              ],
              [
                "Cleo",
                "2026-03-01 00:00:00",
                165
              ],
              [
                "Cleo",
                "2026-04-01 00:00:00",
                25
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT customers.name,\n       date_trunc('month', orders.placed_at) AS month,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name, month\nORDER BY customers.name, month;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Two columns, smaller buckets” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-row-explosion",
      "titleEn": "Row explosion",
      "order": 20,
      "contentEn": "Module 03 · Aggregation. This lesson works with `orders`, `customers`, `payments`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 1 | 75 |\n| 103 | 2 | 60 |\n| 104 | 3 | 120 |\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n\n**`payments`**\n\n| id | customer_id | amount |\n| --- | --- | --- |\n| 201 | 1 | 40 |\n| 202 | 1 | 50 |\n| 203 | 1 | 25 |\n| 204 | 2 | 60 |\n| 205 | 3 | 60 |\n| 206 | 3 | 60 |\n\n## What each customer ordered\n\n**Concept**\n\nThe balances page shows what each customer ordered and what they paid. Ordered is easy: join orders to customers and total them per customer.\n\nAva ordered $115, Ben $60 and Cleo $120. Every order lands in exactly one bucket, so every total is right.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS ordered\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.name;\n```\n\nResult (3 rows):\n\n| name | ordered |\n| --- | --- |\n| Ava | 115 |\n| Ben | 60 |\n| Cleo | 120 |\n\n## Join the payments as well\n\n**Watch out**\n\nTo add what they paid, the query joins `payments` too, before totalling anything. Look at what the join produces: every order is paired with every payment of the same customer.\n\nAva has 2 orders and 3 payments, so she gets 2 × 3 = 6 rows. Each of her orders now appears three times, and each payment twice.\n\n```sql\nSELECT customers.name, orders.total,\n       payments.amount\nFROM customers\nJOIN orders   ON orders.customer_id = customers.id\nJOIN payments ON payments.customer_id = customers.id;\n```\n\nResult (9 rows):\n\n| name | total | amount |\n| --- | --- | --- |\n| Ava | 40 | 25 |\n| Ava | 40 | 40 |\n| Ava | 40 | 50 |\n| Ava | 75 | 25 |\n| Ava | 75 | 40 |\n| Ava | 75 | 50 |\n| Ben | 60 | 60 |\n| Cleo | 120 | 60 |\n| Cleo | 120 | 60 |\n\n## The totals come out too big\n\n**Watch out**\n\nTotalling those rows counts every repeat. Ava’s orders are added up three times ($345 instead of $115) and her payments twice ($230 instead of $115), so the page says she owes $115 when she owes nothing. Cleo looks $120 in debt for the same reason.\n\nNo error, no warning: just confident, wrong numbers. This is the most common way a dashboard lies.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total)     AS ordered,\n       SUM(payments.amount)  AS paid,\n       SUM(orders.total) - SUM(payments.amount) AS owes\nFROM customers\nJOIN orders   ON orders.customer_id = customers.id\nJOIN payments ON payments.customer_id = customers.id\nGROUP BY customers.name;\n```\n\nResult (3 rows):\n\n| name | ordered | paid | owes |\n| --- | --- | --- | --- |\n| Ava | 345 | 230 | 115 |\n| Ben | 60 | 60 | 0 |\n| Cleo | 240 | 120 | 120 |\n\n## Total each side first\n\n**Pattern**\n\nThe fix is to total each side on its own *before* joining. Each subquery boils its table down to one row per customer, shown here as two small trays; then the join pairs one customer with one orders total and one payments total.\n\nOne row per customer on every side means nothing can multiply. Ava ordered $115, paid $115, and is settled.\n\n```sql\nSELECT customers.name, o.ordered, p.paid,\n       o.ordered - p.paid AS owes\nFROM customers\nJOIN (SELECT customer_id, SUM(total) AS ordered\n      FROM orders GROUP BY customer_id) AS o\n  ON o.customer_id = customers.id\nJOIN (SELECT customer_id, SUM(amount) AS paid\n      FROM payments GROUP BY customer_id) AS p\n  ON p.customer_id = customers.id;\n```\n\nResult (3 rows):\n\n| name | ordered | paid | owes |\n| --- | --- | --- | --- |\n| Ava | 115 | 115 | 0 |\n| Ben | 60 | 60 | 0 |\n| Cleo | 120 | 120 | 0 |\n",
      "labs": [
        {
          "id": "row-explosion-lab",
          "title": "Try it: Row explosion",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Total each side first” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: orders(id, customer_id, total); customers(id, name); payments(id, customer_id, amount)\n\n",
          "setupSql": "CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER);\nINSERT INTO orders (id, customer_id, total) VALUES (101, 1, 40);\nINSERT INTO orders (id, customer_id, total) VALUES (102, 1, 75);\nINSERT INTO orders (id, customer_id, total) VALUES (103, 2, 60);\nINSERT INTO orders (id, customer_id, total) VALUES (104, 3, 120);\nCREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO customers (id, name) VALUES (1, 'Ava');\nINSERT INTO customers (id, name) VALUES (2, 'Ben');\nINSERT INTO customers (id, name) VALUES (3, 'Cleo');\nCREATE TABLE payments (id INTEGER PRIMARY KEY, customer_id INTEGER, amount INTEGER);\nINSERT INTO payments (id, customer_id, amount) VALUES (201, 1, 40);\nINSERT INTO payments (id, customer_id, amount) VALUES (202, 1, 50);\nINSERT INTO payments (id, customer_id, amount) VALUES (203, 1, 25);\nINSERT INTO payments (id, customer_id, amount) VALUES (204, 2, 60);\nINSERT INTO payments (id, customer_id, amount) VALUES (205, 3, 60);\nINSERT INTO payments (id, customer_id, amount) VALUES (206, 3, 60);",
          "expected": {
            "columns": [
              "name",
              "ordered",
              "paid",
              "owes"
            ],
            "rows": [
              [
                "Ava",
                115,
                115,
                0
              ],
              [
                "Ben",
                60,
                60,
                0
              ],
              [
                "Cleo",
                120,
                120,
                0
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT customers.name, o.ordered, p.paid,\n       o.ordered - p.paid AS owes\nFROM customers\nJOIN (SELECT customer_id, SUM(total) AS ordered\n      FROM orders GROUP BY customer_id) AS o\n  ON o.customer_id = customers.id\nJOIN (SELECT customer_id, SUM(amount) AS paid\n      FROM payments GROUP BY customer_id) AS p\n  ON p.customer_id = customers.id;",
          "hint": "The query reads from `orders`, `customers`, `payments`. Compare the “Total each side first” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-where-having",
      "titleEn": "WHERE vs HAVING",
      "order": 21,
      "contentEn": "Module 03 · Aggregation. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## Revenue per customer\n\n**Concept**\n\nThe admin wants a **VIP list**: customers who have spent more than $150. Start from the familiar query: orders grouped into one bucket per customer, totalled, biggest first.\n\nThere are two ways to cut this down, and they work at different moments: one before the rows reach the buckets, one after.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name\nORDER BY revenue DESC;\n```\n\nResult (3 rows):\n\n| name | revenue |\n| --- | --- |\n| Ava | 205 |\n| Cleo | 190 |\n| Ben | 95 |\n\n## WHERE filters rows, before the buckets\n\n**Query**\n\n`WHERE orders.total >= 50` looks at one row at a time, before any grouping. The four small orders are struck out and never reach a bucket.\n\nEvery customer still has a bucket, just with fewer orders in it, so the totals shrink: Ava $165, Cleo $120, Ben $60. WHERE changes *what gets added up*.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.total >= 50\nGROUP BY customers.name\nORDER BY revenue DESC;\n```\n\nResult (3 rows):\n\n| name | revenue |\n| --- | --- |\n| Ava | 165 |\n| Cleo | 120 |\n| Ben | 60 |\n\n## HAVING filters buckets, after\n\n**Query**\n\n`HAVING SUM(orders.total) > 150` runs *after* the buckets are totalled, and judges each bucket as a whole. All the orders arrive; then Ben’s bucket, at $95, is crossed out.\n\nThat’s the VIP list: Ava and Cleo. HAVING can test aggregates because, by the time it runs, they exist.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY customers.name\nHAVING SUM(orders.total) > 150\nORDER BY revenue DESC;\n```\n\nResult (2 rows):\n\n| name | revenue |\n| --- | --- |\n| Ava | 205 |\n| Cleo | 190 |\n\n## WHERE can’t see totals\n\n**Watch out**\n\nPutting the condition in `WHERE` instead fails outright. WHERE runs on single rows before any buckets exist, so there is no sum for it to compare yet.\n\nA test on one row’s values goes in WHERE; a test on a group’s totals goes in HAVING.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE SUM(orders.total) > 150\nGROUP BY customers.name\nORDER BY revenue DESC;\n```\n\n```text\nError: misuse of aggregate: SUM()\n```\n\n## Both, each in its place\n\n**Pattern**\n\nTogether: WHERE first throws away the small orders, then the buckets are totalled, then HAVING throws away buckets of $150 or less.\n\nAva still clears $150 with her big orders alone ($165). Cleo’s bucket falls to $120 without her small orders, so this time she is crossed out too.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.total >= 50\nGROUP BY customers.name\nHAVING SUM(orders.total) > 150\nORDER BY revenue DESC;\n```\n\nResult (1 row):\n\n| name | revenue |\n| --- | --- |\n| Ava | 165 |\n",
      "labs": [
        {
          "id": "where-having-lab",
          "title": "Try it: WHERE vs HAVING",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Both, each in its place” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "revenue"
            ],
            "rows": [
              [
                "Ava",
                165
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.total >= 50\nGROUP BY customers.name\nHAVING SUM(orders.total) > 150\nORDER BY revenue DESC;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Both, each in its place” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-count-null",
      "titleEn": "COUNT(*) vs COUNT(column)",
      "order": 22,
      "contentEn": "Module 03 · Aggregation. This lesson works with `reviews`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`reviews`**\n\n| id | author | stars |\n| --- | --- | --- |\n| 1 | Ava | 5 |\n| 2 | Ben | 4 |\n| 3 | Cleo | NULL |\n| 4 | Dan | 5 |\n| 5 | Eve | NULL |\n| 6 | Finn | 4 |\n\n## COUNT(*) counts rows\n\n**Query**\n\nThe product page shows a review summary. Six people reviewed the desk lamp; two of them wrote a comment but left no star rating, so their `stars` are `NULL`.\n\n`COUNT(*)` counts rows, whatever is in them. Every review is counted: 6.\n\n```sql\nSELECT COUNT(*) AS reviews\nFROM reviews;\n```\n\nResult (1 row):\n\n| reviews |\n| --- |\n| 6 |\n\n## COUNT(stars) skips NULLs\n\n**Query**\n\n`COUNT(stars)` counts only the rows where `stars` has a value. Cleo’s and Eve’s NULLs are skipped, so it says 4.\n\nSame table, same rows, two different counts. `COUNT(*)` answers “how many rows?”; `COUNT(column)` answers “how many rows have this filled in?”.\n\n```sql\nSELECT COUNT(*)     AS reviews,\n       COUNT(stars) AS rated\nFROM reviews;\n```\n\nResult (1 row):\n\n| reviews | rated |\n| --- | --- |\n| 6 | 4 |\n\n## AVG skips them too\n\n**Query**\n\n`AVG(stars)` works the same way: it adds up the stars that exist, 18, and divides by how many there are, 4. The rating is ★ 4.50.\n\nEvery aggregate except `COUNT(*)` ignores NULLs. That’s usually what you want: a review with no stars says nothing about the rating.\n\n```sql\nSELECT COUNT(*)     AS reviews,\n       COUNT(stars) AS rated,\n       AVG(stars)   AS avg_stars\nFROM reviews;\n```\n\nResult (1 row):\n\n| reviews | rated | avg_stars |\n| --- | --- | --- |\n| 6 | 4 | 4.5 |\n\n## A hand-made average\n\n**Watch out**\n\nSomeone computes the average by hand: total stars divided by `COUNT(*)`. The two comment-only reviews now count as zeros, and the lamp drops to ★ 3.00.\n\nNothing errors; the number is just lower than it should be. Whenever you divide by a count, check which count you mean.\n\n```sql\nSELECT COUNT(*)     AS reviews,\n       COUNT(stars) AS rated,\n       SUM(stars)::numeric / COUNT(*) AS naive\nFROM reviews;\n```\n\nResult (1 row):\n\n| reviews | rated | naive |\n| --- | --- | --- |\n| 6 | 4 | 3 |\n",
      "labs": [
        {
          "id": "count-null-lab",
          "title": "Try it: COUNT(*) vs COUNT(column)",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “A hand-made average” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: reviews(id, author, stars)\n\n",
          "setupSql": "CREATE TABLE reviews (id INTEGER PRIMARY KEY, author TEXT, stars INTEGER);\nINSERT INTO reviews (id, author, stars) VALUES (1, 'Ava', 5);\nINSERT INTO reviews (id, author, stars) VALUES (2, 'Ben', 4);\nINSERT INTO reviews (id, author, stars) VALUES (3, 'Cleo', NULL);\nINSERT INTO reviews (id, author, stars) VALUES (4, 'Dan', 5);\nINSERT INTO reviews (id, author, stars) VALUES (5, 'Eve', NULL);\nINSERT INTO reviews (id, author, stars) VALUES (6, 'Finn', 4);",
          "expected": {
            "columns": [
              "reviews",
              "rated",
              "naive"
            ],
            "rows": [
              [
                6,
                4,
                3
              ]
            ]
          },
          "orderMatters": false,
          "solution": "SELECT COUNT(*)     AS reviews,\n       COUNT(stars) AS rated,\n       SUM(stars)::numeric / COUNT(*) AS naive\nFROM reviews;",
          "hint": "The query reads from `reviews`. Compare the “A hand-made average” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-pivot",
      "titleEn": "Pivoting",
      "order": 23,
      "contentEn": "Module 03 · Aggregation. This lesson works with `sales`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`sales`**\n\n| id | product | month | units |\n| --- | --- | --- | --- |\n| 1 | Lamp | Jan | 30 |\n| 2 | Lamp | Feb | 45 |\n| 3 | Lamp | Mar | 40 |\n| 4 | Mug | Jan | 12 |\n| 5 | Mug | Feb | 20 |\n| 6 | Mug | Mar | 18 |\n| 7 | Rug | Jan | 8 |\n| 8 | Rug | Mar | 15 |\n\n## One row per product per month\n\n**Concept**\n\nThe sales table stores one row per product per month, which is the right way to store it: a new month is just new rows. The quarterly report shows it the same way, as a long list.\n\nWhat the shop actually wants is a grid: products down the side, months across the top. Turning rows into columns like that is called **pivoting**.\n\n```sql\nSELECT product, month, units\nFROM sales\nORDER BY product;\n```\n\nResult (8 rows):\n\n| product | month | units |\n| --- | --- | --- |\n| Lamp | Jan | 30 |\n| Lamp | Feb | 45 |\n| Lamp | Mar | 40 |\n| Mug | Jan | 12 |\n| Mug | Feb | 20 |\n| Mug | Mar | 18 |\n| Rug | Jan | 8 |\n| Rug | Mar | 15 |\n\n## FILTER makes one column per month\n\n**Query**\n\nGroup by product, then build each month’s column with its own aggregate: `SUM(units) FILTER (WHERE month = 'Jan')` only adds up the January rows in the bucket.\n\nWatch each value leave its row and swing into its month’s column. Three rows per product become one row with three columns. (Without FILTER, `SUM(CASE WHEN month = 'Jan' THEN units END)` does the same.)\n\n```sql\nSELECT product,\n  SUM(units) FILTER (WHERE month = 'Jan') AS jan,\n  SUM(units) FILTER (WHERE month = 'Feb') AS feb,\n  SUM(units) FILTER (WHERE month = 'Mar') AS mar\nFROM sales\nGROUP BY product\nORDER BY product;\n```\n\nResult (3 rows):\n\n| product | jan | feb | mar |\n| --- | --- | --- | --- |\n| Lamp | 30 | 45 | 40 |\n| Mug | 12 | 20 | 18 |\n| Rug | 8 | NULL | 15 |\n\n## A month with no rows is NULL\n\n**Watch out**\n\nThe rug sold nothing in February, so it has no February row at all. Its `feb` column sums an empty set and comes back `NULL`, not 0.\n\nThe report shows a hole in the grid. In a pivot, a missing combination of row and column always turns into NULL.\n\n## Fill the holes, add a total\n\n**Pattern**\n\n`COALESCE(…, 0)` turns the empty February into a 0, because for units sold, nothing really is zero. A plain `SUM(units)` with no filter adds a total column, since it sees every row in the bucket.\n\nThe report is a proper grid now. The table underneath hasn’t changed at all: pivoting only reshapes the result.\n\n```sql\nSELECT product,\n  COALESCE(SUM(units) FILTER (WHERE month = 'Jan'), 0) AS jan,\n  COALESCE(SUM(units) FILTER (WHERE month = 'Feb'), 0) AS feb,\n  COALESCE(SUM(units) FILTER (WHERE month = 'Mar'), 0) AS mar,\n  SUM(units) AS total\nFROM sales\nGROUP BY product\nORDER BY product;\n```\n\nResult (3 rows):\n\n| product | jan | feb | mar | total |\n| --- | --- | --- | --- | --- |\n| Lamp | 30 | 45 | 40 | 115 |\n| Mug | 12 | 20 | 18 | 50 |\n| Rug | 8 | 0 | 15 | 23 |\n",
      "labs": [
        {
          "id": "pivot-lab",
          "title": "Try it: Pivoting",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Fill the holes, add a total” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: sales(id, product, month, units)\n\n",
          "setupSql": "CREATE TABLE sales (id INTEGER PRIMARY KEY, product TEXT, month TEXT, units INTEGER);\nINSERT INTO sales (id, product, month, units) VALUES (1, 'Lamp', 'Jan', 30);\nINSERT INTO sales (id, product, month, units) VALUES (2, 'Lamp', 'Feb', 45);\nINSERT INTO sales (id, product, month, units) VALUES (3, 'Lamp', 'Mar', 40);\nINSERT INTO sales (id, product, month, units) VALUES (4, 'Mug', 'Jan', 12);\nINSERT INTO sales (id, product, month, units) VALUES (5, 'Mug', 'Feb', 20);\nINSERT INTO sales (id, product, month, units) VALUES (6, 'Mug', 'Mar', 18);\nINSERT INTO sales (id, product, month, units) VALUES (7, 'Rug', 'Jan', 8);\nINSERT INTO sales (id, product, month, units) VALUES (8, 'Rug', 'Mar', 15);",
          "expected": {
            "columns": [
              "product",
              "jan",
              "feb",
              "mar",
              "total"
            ],
            "rows": [
              [
                "Lamp",
                30,
                45,
                40,
                115
              ],
              [
                "Mug",
                12,
                20,
                18,
                50
              ],
              [
                "Rug",
                8,
                0,
                15,
                23
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT product,\n  COALESCE(SUM(units) FILTER (WHERE month = 'Jan'), 0) AS jan,\n  COALESCE(SUM(units) FILTER (WHERE month = 'Feb'), 0) AS feb,\n  COALESCE(SUM(units) FILTER (WHERE month = 'Mar'), 0) AS mar,\n  SUM(units) AS total\nFROM sales\nGROUP BY product\nORDER BY product;",
          "hint": "The query reads from `sales`. Compare the “Fill the holes, add a total” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    },
    {
      "slug": "sql-query-order",
      "titleEn": "The order a query runs in",
      "order": 24,
      "contentEn": "Module 03 · Aggregation. This lesson works with `customers`, `orders`, linked by `orders.customer_id` → `customers.id`. Every query below was run against exactly the rows shown, so what you read is what the database returns.\n\n## The data\n\n**`customers`**\n\n| id | name |\n| --- | --- |\n| 1 | Ava |\n| 2 | Ben |\n| 3 | Cleo |\n| 4 | Dan |\n\n**`orders`**\n\n| id | customer_id | total |\n| --- | --- | --- |\n| 101 | 1 | 40 |\n| 102 | 3 | 120 |\n| 103 | 1 | 75 |\n| 104 | 3 | 45 |\n| 105 | 2 | 60 |\n| 106 | 2 | 35 |\n| 107 | 1 | 90 |\n| 108 | 3 | 25 |\n\n## Written top to bottom, run in another order\n\n**Concept**\n\nHere’s a complete query for the dashboard’s “top customer” card. You write it starting with `SELECT`, but Postgres doesn’t run it in that order. The rows ride a conveyor through the clauses in the order on the left.\n\nFirst stop: `FROM … JOIN` builds the rows to work on, all 8 orders, each paired with its customer. The page is still waiting; it only ever sees what comes off the end.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.total >= 40\nGROUP BY customers.name\nHAVING SUM(orders.total) > 100\nORDER BY revenue DESC\nLIMIT 1;\n```\n\nResult (1 row):\n\n| name | revenue |\n| --- | --- |\n| Ava | 205 |\n\n## WHERE filters single rows\n\n**Query**\n\nNext, `WHERE` tests each row on its own and drops the orders under $40. Six rows go on.\n\nNothing is grouped yet and nothing is named yet: WHERE only sees columns that exist in the tables.\n\n## GROUP BY fills the buckets\n\n**Query**\n\n`GROUP BY` sorts the six rows into one bucket per customer, and the sums are worked out per bucket. Three groups go on.\n\nFrom here on, the query deals in buckets, not rows: every later step sees one row per customer.\n\n## HAVING filters whole buckets\n\n**Query**\n\n`HAVING` drops the buckets whose total is $100 or less. Ben’s $60 goes; Ava and Cleo go on.\n\nIt runs after grouping, which is why it can test `SUM(…)`, and before `SELECT`, which is why it has to spell the sum out instead of using a name for it.\n\n## SELECT shapes and names the columns\n\n**Query**\n\nOnly now does `SELECT` run. It picks the output columns and gives them their names: the sum becomes `revenue`.\n\nAlthough it’s written first, SELECT is nearly the last thing to happen. Any name it invents doesn’t exist for the clauses that ran before it.\n\n## ORDER BY, then LIMIT\n\n**Result**\n\n`ORDER BY revenue DESC` sorts what’s left, and it *can* use the name `revenue`, because SELECT has already run. `LIMIT 1` keeps the top row.\n\nOne row comes off the end of the conveyor, and the page finally gets its answer: Ava, $205.\n\n## Why WHERE can’t use the alias\n\n**Watch out**\n\nA tempting shortcut: filter with `WHERE revenue > 100`. Postgres stops at the WHERE station: `revenue` doesn’t exist yet. It’s defined at SELECT, four stations further down the line.\n\nThat’s the rule behind many confusing errors. WHERE and HAVING can’t use SELECT’s names; ORDER BY can. When in doubt, walk the conveyor.\n\n```sql\nSELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE revenue > 100\nGROUP BY customers.name\nORDER BY revenue DESC\nLIMIT 1;\n```\n\n```text\nError: misuse of aggregate: SUM()\n```\n",
      "labs": [
        {
          "id": "query-order-lab",
          "title": "Try it: The order a query runs in",
          "kind": "sql",
          "instructions": "Write a query that returns exactly the result table on the right. It builds on “Written top to bottom, run in another order” above — but write it yourself, then press Run Code or Submit Answer to compare.",
          "starterCode": "-- Tables: customers(id, name); orders(id, customer_id, total)\n\n",
          "setupSql": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ava', 'Paris');\nINSERT INTO customers (id, name, city) VALUES (2, 'Ben', 'Oslo');\nINSERT INTO customers (id, name, city) VALUES (3, 'Cleo', 'Lima');\nINSERT INTO customers (id, name, city) VALUES (4, 'Dan', 'Rome');\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER, placed_at TEXT);\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (101, 1, 40, '2026-03-02 10:15');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (102, 3, 120, '2026-03-02 16:40');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (103, 1, 75, '2026-03-03 09:05');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (104, 3, 45, '2026-03-04 04:30');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (105, 2, 60, '2026-03-04 13:20');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (106, 2, 35, '2026-04-01 11:00');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (107, 1, 90, '2026-04-02 18:45');\nINSERT INTO orders (id, customer_id, total, placed_at) VALUES (108, 3, 25, '2026-04-03 08:10');",
          "expected": {
            "columns": [
              "name",
              "revenue"
            ],
            "rows": [
              [
                "Ava",
                205
              ]
            ]
          },
          "orderMatters": true,
          "solution": "SELECT customers.name,\n       SUM(orders.total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nWHERE orders.total >= 40\nGROUP BY customers.name\nHAVING SUM(orders.total) > 100\nORDER BY revenue DESC\nLIMIT 1;",
          "hint": "The query reads from `customers`, `orders`. Compare the “Written top to bottom, run in another order” step above with the expected columns."
        }
      ],
      "sectionEn": "03 Aggregation"
    }
  ]
};

export default course;
