# Formatters Lib

## What is this?

- It gives you types which help you format any typescript value/object into a string. This could be used for converting typescript values to other languages.
    - For example, when parsing a `JSON` into a typescript object, you could use this library to convert that `JSON` object into another language.
- Additionally, it has built-in formatters. Currently, the only available one is a `lua` formatter, which transforms typescript values/objects to `lua` values/tables.

## Usage:

- If you want to see an example of how to use the `Formatter` interface, or use the built-in formatters, look in the `builtin/` folder for examples/readily available implementations.

## Building:

- Add the package to your project by doing `pnpm add "https://github.com/bob448/formatters.git"` from the git repo. It will be automatically built.
- Or if you want to build it only, run `pnpm build.`
