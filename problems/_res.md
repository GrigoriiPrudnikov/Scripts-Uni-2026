# Substring search — results

Run: `node +3_search_substring.js` and `node 4_boyer_moore.js` (Node.js + `jscript-runtime`). Text is lower-cased on read, so the search is case-insensitive.

## Test 1

Text: part 1. Target: `князь`.

All algorithms found **625** matches. First indexes: 489, 1613, 1921, 2889, 3207, 3516, 3774, 5878, 6501, 6865.

| Algorithm            | Collisions | Time, ms |
| -------------------- | ---------: | -------: |
| Brute force          |          0 |      184 |
| Check sum            |       1129 |      212 |
| Squared check sum    |          0 |      215 |
| Rabin-Karp check sum |         36 |      212 |
| Boyer-Moore          |          — |       27 |

## Test 2

Text: parts 1 + 2. Target: `князь`.

All algorithms found **1025** matches. First indexes: 489, 1613, 1921, 2889, 3207, 3516, 3774, 5878, 6501, 6865.

| Algorithm            | Collisions | Time, ms |
| -------------------- | ---------: | -------: |
| Brute force          |          0 |      392 |
| Check sum            |       2389 |      466 |
| Squared check sum    |          0 |      469 |
| Rabin-Karp check sum |         69 |      465 |
| Boyer-Moore          |          — |       53 |

## Test 3

Text: parts 1 + 2 + 3 + 4. Target: `князь андрей`.

All algorithms found **778** matches. First indexes: 28149, 29418, 29588, 30006, 30778, 36283, 39208, 39669, 43553, 45123.

| Algorithm            | Collisions | Time, ms |
| -------------------- | ---------: | -------: |
| Brute force          |          0 |     1721 |
| Check sum            |       8643 |     1586 |
| Squared check sum    |          9 |     1558 |
| Rabin-Karp check sum |         13 |     1540 |
| Boyer-Moore          |          — |      118 |

## Test 4

Text: parts 1 + 2 + 3 + 4. Target: `князь андрей болконский`.

All algorithms found **5** matches. First indexes: 28149, 287877, 582497, 704798, 2097564.

| Algorithm            | Collisions | Time, ms |
| -------------------- | ---------: | -------: |
| Brute force          |          0 |     2899 |
| Check sum            |       1680 |     2623 |
| Squared check sum    |          1 |     2711 |
| Rabin-Karp check sum |          0 |     2727 |
| Boyer-Moore          |          — |      144 |

## Test 5

Text: `"a" × 1 000 000`. Targets: t1 = `"a" × 100 + "b"` (5.1), t2 = `"b" + "a" × 100` (5.2).

No algorithm found any matches (count 0 for both targets).

| Algorithm            | t1 collisions | t1 time, ms | t2 collisions | t2 time, ms |
| -------------------- | ------------: | ----------: | ------------: | ----------: |
| Brute force          |             0 |         254 |             0 |         109 |
| Check sum            |             0 |         101 |             0 |         101 |
| Squared check sum    |             0 |         103 |             0 |         103 |
| Rabin-Karp check sum |             1 |         102 |             0 |         101 |
| Boyer-Moore          |             — |          61 |             — |         248 |

Boyer-Moore found the same matches (count and first indexes) as the other algorithms in every test. It does not use checksums, so it has no collisions (—).
