# Fast Nested JSON Flattener

A dependency-free Node.js 22 program for make.fun's Fastest Nested JSON Flattener to Dotted CSV bounty.

## Run

The grader supplies one `.in` file in `/input` and expects the matching `.out` file in `/output`:

```sh
node main.ts
```

Nested objects become dotted column names, arrays stay compact JSON cells, columns use JavaScript's default lexicographic sort, and CSV uses the bounty's exact UTF-8/LF rules.