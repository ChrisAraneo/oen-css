# Commands

Every npm script is one TypeScript entry point, and every entry point is one
module under `scripts/`. No shell script is involved: the chaining is done in
the `check` and `storybook` modules, where it can be read and typechecked.

| Script                    | Runs                                | Does                                                                       |
| ------------------------- | ----------------------------------- | -------------------------------------------------------------------------- |
| `npm run build`           | `node scripts/build.ts`             | compiles, renames, prepends the banner, minifies, writes the package files |
| `npm run build:watch`     | `node scripts/build.ts --watch`     | the same, then rebuilds on every change under `src/`                       |
| `npm run check`           | `node scripts/check.ts`             | format, typecheck, build, verify, stories — in that order                  |
| `npm run check:stories`   | `node scripts/check.ts --stories`   | only the stories check                                                     |
| `npm run typecheck`       | `node scripts/check.ts --types`     | only `tsc --noEmit`                                                        |
| `npm run clean`           | `node scripts/clean.ts`             | removes the generated package files and `storybook-static/`                |
| `npm run format`          | `node scripts/format.ts`            | Prettier, writing                                                          |
| `npm run format:check`    | `node scripts/format.ts --check`    | Prettier, checking                                                         |
| `npm run storybook`       | `node scripts/storybook.ts`         | builds and verifies, then serves the gallery on port 6006                  |
| `npm run storybook:build` | `node scripts/storybook.ts --build` | builds and verifies, then writes `storybook-static/`                       |
| `npm run verify`          | `node scripts/verify.ts`            | the 17 assertions about the published files                                |

`prepack` runs `build` then `verify`, so a published tarball cannot contain an
unverified stylesheet. `prepublishOnly` runs the whole `check`.

## Through Nx

Every script in that table is also an Nx target, so each one can be run
cached:

```sh
npm run build   # the script, always
nx build        # the same script, through the cache
```

The scripts are the implementation either way — `nx build` runs
`npm run build`. What Nx adds is a hit when nothing the target reads has
changed, which turns the 1m13s `check` gate into about 30ms. Two names,
`format` and `format:check`, are shadowed by Nx commands of its own and need
the long form. See [NX.md](./NX.md).

## check

[`scripts/check/`](../scripts/check/) owns a registry of six steps, each with
a name, a flag and a runner:

| Step        | Flag        | Implementation                   |
| ----------- | ----------- | -------------------------------- |
| `format`    | `--format`  | `scripts/format/`, in check mode |
| `typecheck` | `--types`   | spawns `tsc --noEmit`            |
| `test`      | `--test`    | spawns Vitest                    |
| `build`     | `--build`   | `scripts/build/`                 |
| `verify`    | `--verify`  | `scripts/verify/`                |
| `stories`   | `--stories` | `scripts/check/stories/`         |

No flags runs all six. Any combination of flags runs that subset, which is
how `check:stories` and `typecheck` are expressed without separate entry
points. Steps run in order and **stop at the first failure**, because a failed
build makes verify and stories meaningless. The report ends with a tally:

```
5/6 steps passed
failed: verify
```

Four of the six steps are the other command modules, called in process.
`typecheck` and `test` have no module of their own, so their runners live in
`scripts/check/internal/`.

## Running the external CLIs

Prettier, `tsc`, and Storybook are spawned as child processes by
[`run-process.ts`](../scripts/common/run-process.ts), which runs
`node <cli> <args…>` with the working directory set to the repository root
and stdio inherited. The CLI paths are resolved from `node_modules` in each
module's `consts.ts`, so no `.bin` shim or shell is involved and the behavior
is the same on every platform.

Exit codes propagate: each module returns a boolean, the `-command` wrapper
turns `false` into exit code 1 via
[`patch-exit-code-on-failure.ts`](../scripts/common/patch-exit-code-on-failure.ts).

## storybook

The gallery renders against `oen.css`, so both Storybook commands build
and verify the stylesheet first — that is what the old
`npm run build && storybook …` chain did, now expressed in
[`run-verified-build.ts`](../scripts/storybook/internal/run-verified-build.ts).
If either step fails, Storybook is not started.

## CI

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) has two jobs:
`check` runs `npx nx check`, and `storybook` runs
`npx nx run oen-css:storybook:build` and uploads `storybook-static/` as an
artifact for seven days. Both restore the Nx task cache first — see
[NX.md](./NX.md#ci).

## Known local issue: CRLF

On Windows with `core.autocrlf=true`, the working tree has CRLF line endings
while Prettier expects LF, so `npm run format:check` reports every file as
unformatted. CI on Linux checks out LF and is unaffected. To check content
formatting locally, ignoring line endings:

```bash
node node_modules/prettier/bin/prettier.cjs --check --end-of-line auto .
```

Adding `"endOfLine": "auto"` to `.prettierrc.json` would stop those reports
permanently; that is a project decision, not a bug in the command.
