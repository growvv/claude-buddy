# Node Version Validation

## Goal

Validate the packaged tarball install and runtime flow on recent stable Node versions managed by `nvm`.

## Validated versions

- Node `20.20.2`
- Node `22.22.2`
- Node `24.14.0`

## Test path

For each version:

1. `nvm use <version>`
2. create a fresh temp project
3. `npm install <local-tarball>`
4. run CLI smoke:
   - `./node_modules/.bin/claude-buddy audit`
5. run ESM import smoke:
   - import `createCompanion`
   - import `findBuddyTriggerPositions`
6. read installed package metadata from `package.json`

## Result

All three versions passed:

- install succeeded
- CLI succeeded
- ESM import succeeded
- audit JSON output succeeded

The package is now published publicly, so these checks also reflect the real consumer path:

```bash
npm install @rogn/claude-buddy
```

## Commands used

```bash
source ~/.nvm/nvm.sh
nvm use 24
npm pack

for V in 20.20.2 22.22.2 24.14.0; do
  nvm use "$V"
  TMPDIR=$(mktemp -d)
  cd "$TMPDIR"
  npm init -y
  npm install /Users/rogn/Documents/code/buaa/VibeAnything/claude-buddy/rogn-claude-buddy-0.1.0.tgz
  ./node_modules/.bin/claude-buddy audit
  node --input-type=module -e 'import { createCompanion, findBuddyTriggerPositions } from "@rogn/claude-buddy"; console.log(createCompanion("demo-user", { name: "Mochi", personality: "dry", hatchedAt: 1 }).species); console.log(findBuddyTriggerPositions("hello /buddy world"));'
done
```

## Compatibility note

The package is ESM-first and is documented that way. The supported runtime floor is now declared as:

```json
{
  "engines": {
    "node": ">=20"
  }
}
```

## Related fixes made after validation

- added `engines.node >=20`
- added `.nvmrc` with the recommended local dev version
- added `prepack` so `npm pack` rebuilds before packaging
- corrected README install instructions to use local tarball instead of an unpublished registry package
