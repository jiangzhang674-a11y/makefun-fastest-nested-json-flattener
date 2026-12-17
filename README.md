# Fast Nested JSON Flattener

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/jiangzhang674-a11y/makefun-fastest-nested-json-flattener/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/jiangzhang674-a11y/makefun-fastest-nested-json-flattener/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

A dependency-free Node.js 22 program for make.fun's Fastest Nested JSON Flattener to Dotted CSV bounty.

## Run

The grader supplies one `.in` file in `/input` and expects the matching `.out` file in `/output`:

```sh
node main.ts
```

Nested objects become dotted column names, arrays stay compact JSON cells, columns use JavaScript's default lexicographic sort, and CSV uses the bounty's exact UTF-8/LF rules.
