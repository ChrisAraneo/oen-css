# Nx

The repository is an Nx workspace with one project, `oen-css`, rooted at the
repository root. Nx was added as a task runner, not as a restructuring: no
file moved, no script was rewritten, and the published package is byte for
byte what it was before. What Nx contributes is a cache around the commands
that already existed, and a declaration of what each of those commands reads
and writes.

## What did not change

`scripts/` is still the tooling, `src/` is still the declaration, and the
dependency rule between them is untouched — see
[ARCHITECTURE.md](./ARCHITECTURE.md). Every npm script still runs the same
TypeScript entry point:

```sh
npm run build        # node scripts/build.ts, exactly as before
```

Nx does not replace that. The inferred targets wrap it: `nx build` runs
`npm run build`, which runs `node scripts/build.ts`. The chaining inside
`check` and `storybook` is still done in TypeScript, where it can be read and
typechecked, and no `dependsOn` was declared for it. Nx is told what those
commands touch; it is not told how to sequence them, because they already
sequence themselves.

## The two files

| File                              | Holds                                                  |
| --------------------------------- | ------------------------------------------------------ |
| [`nx.json`](../nx.json)           | the named inputs — the vocabulary of what tasks read   |
| [`project.json`](../project.json) | the targets, each with its inputs, outputs and caching |

`project.json` is also what makes the root a project at all. Nx treats a
`package.json` as a project only when it sits inside package manager
workspaces or next to a `project.json`. This package is neither a workspace
member nor nested, so without `project.json` the workspace contains no
projects and every target is unknown.

## Running a target

```sh
nx build                      # cached
nx test
nx typecheck
nx check                      # the whole gate
nx run oen-css:storybook:build
```

Two target names cannot be reached by the short form, because Nx reserves
them as commands of its own:

| You type          | What runs                                | To run the target             |
| ----------------- | ---------------------------------------- | ----------------------------- |
| `nx format`       | Nx's own formatter, as `nx format:write` | `nx run oen-css:format`       |
| `nx format:check` | Nx's own formatter in checking mode      | `nx run oen-css:format:check` |

The shadowing is quiet: `nx format:check` exits 0 and prints nothing, having
checked Nx's idea of the workspace rather than running Prettier over this
repository. `npm run format:check` is unaffected and remains the shortest way
to run the real thing.

## What is cached, and what is not

| Target            | Cached | Writes                                       |
| ----------------- | ------ | -------------------------------------------- |
| `build`           | yes    | the six generated package files              |
| `check`           | yes    | the same six, by running `build` as one step |
| `storybook:build` | yes    | those six and `storybook-static/`            |
| `test:coverage`   | yes    | `coverage/`                                  |
| `check:stories`   | yes    | nothing                                      |
| `format:check`    | yes    | nothing                                      |
| `test`            | yes    | nothing                                      |
| `typecheck`       | yes    | nothing                                      |
| `verify`          | yes    | nothing                                      |
| `build:watch`     | no     | continuous                                   |
| `storybook`       | no     | continuous                                   |
| `test:watch`      | no     | continuous                                   |
| `format`          | no     | rewrites the sources in place                |
| `clean`           | no     | deletes the generated files                  |
| `prepack`         | no     | an npm lifecycle script                      |
| `prepublishOnly`  | no     | an npm lifecycle script                      |

`format` is deliberately uncached. It mutates the tree it reads, so a replay
from cache would reproduce its log and not its effect. `clean` is uncached
for the same reason in reverse: its whole purpose is to leave the working
tree in a state the cache would immediately undo.

A cached target declares its outputs, which is what lets a hit restore them.
Deleting `oen.css` and running `nx build` does not recompile Sass; it copies
the stylesheet back out of the cache in tens of milliseconds. The six
generated files are listed as outputs of `check` and `storybook:build` too,
because those targets also produce them — a hit that restored nothing would
leave the package files missing.

## Generated files as inputs

Two targets read files that no other target declares and that `.gitignore`
excludes: `verify` makes its 17 assertions about the built package files, and
`check:stories` reads the built `oen.css` to confirm every class the gallery
uses exists. Nx hashes the files it knows about from the workspace file map,
and a git-ignored file is not in it. Hashed that way, both targets would hit
cache whatever the state of the artifacts on disk — `verify` would report 17
passing checks over files that had been deleted.

The `builtPackageFiles` named input therefore sets `includeIgnored`, which
hashes those paths straight from disk, and counts a missing path as part of
the hash:

```jsonc
{ "fileset": "{workspaceRoot}/oen.css", "includeIgnored": true }
```

So `verify` caches honestly. Run it twice and the second run is a hit; delete
one artifact and it misses, re-runs, and fails — which is the correct answer,
because the file it asserts about is gone.

## Inputs worth knowing

`check` lists `default` among its inputs, meaning every tracked file in the
project. That is accurate — the gate formats, typechecks, tests, builds,
verifies and renders the gallery — but it means any committed change
invalidates it. The narrower targets are the ones that cache usefully across
edits: `build` ignores spec files, `test` ignores the Storybook configuration,
and `typecheck` ignores `stories/`.

Three inputs are not filesets:

- `buildToolchain` lists `bulma`, `@paper-design/shaders`, `sass`, `esbuild`
  and `clean-css` as external dependencies. The build embeds the Bulma and
  shader versions in the banner and the notices, so an upgrade of any of them
  has to invalidate it, and a lock file bump does.
- `packageManifest` is `package.json`, which the banner reads for the version
  and homepage and the build reads for `oen.bulmaVersion`.
- `typeConfig`, `testConfig` and `prettierConfig` are the single config files
  behind `typecheck`, `test` and `format:check`.

## The cache directory

`cacheDirectory` is set to `.nx/cache`, inside the repository. Nx 24 defaults
to a global directory keyed by a hash of the workspace path, which works
locally but is awkward to address from CI; a path in the repository is one
`actions/cache` entry. Both `.nx/cache/` and `.nx/workspace-data/` are
git-ignored.

`.nx/workspace-data/` holds the project graph in SQLite and is specific to
the machine and the path. It is not cached in CI, and a stale copy is worth
knowing about locally: changing `cacheDirectory` or `nx.json` under a running
daemon can leave it inconsistent, which surfaces as

```
NX   DB transaction error: SqliteFailure(ConstraintViolation) FOREIGN KEY constraint failed
```

`nx reset` clears the daemon, the cache and that directory, and is the fix.

## CI

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) still has two jobs
doing the same two things, now through Nx: `check` runs `npx nx check`, and
`storybook` runs `npx nx run oen-css:storybook:build` and uploads
`storybook-static/`. Each job restores `.nx/cache` under its own key, so a
re-run of an unchanged commit replays the cache instead of repeating the
work.

## Nx Cloud and analytics

`neverConnectToCloud` is `true` in `nx.json`. The cache is local and
per-machine. Remote caching would need that flag removed and an account
connected deliberately.

`analytics` sits beside it and is a separate switch, set to `false`. Nx
writes `"analytics": true` into `nx.json` itself the first time it decides
to ask, which turns on usage reporting without a commit of its own. The
flag is listed explicitly so that a silent flip back shows up in
`git diff` rather than only in what Nx reports.
