---
name: release
description: Release a new NativeWeather version end to end - bump versions, build the macOS DMG, publish it on the site, deploy site and web, tag, push and create the GitHub release. Use when the user types /release or asks to cut a release.
argument-hint: "[X.Y.Z | patch | minor | major]"
disable-model-invocation: true
---

# Release

Argument: `$ARGUMENTS`. It is an exact version (`2.2.0`) or a bump (`patch`, `minor`, `major`). If empty, pick the bump from the changes since the last tag (PATCH fixes, MINOR features, MAJOR redesigns) and say which one you chose.

Run every step from the repo root. Stop and report if any step fails. Do not continue past a failed build or deploy.

## 1. Preflight

- Be on `main` with a clean tree. If there are uncommitted changes, ask whether to commit them first.
- `PREV=$(git tag --sort=-v:refname | head -1)` is the previous release.
- `pnpm lint` and `pnpm typecheck` must pass.

## 2. Bump the version

Replace `PREV_VERSION` with `NEW_VERSION` (both without `v`) in:

- `package.json`
- `apps/expo/package.json`
- `apps/expo/app.json` (this is the version shown in Settings → About)
- `apps/tauri/package.json` (`tauri.conf.json` reads it from here)
- `apps/tauri/src-tauri/Cargo.toml` (`version = "..."`)
- `apps/site/src/components/DownloadModal.tsx` (`const version = '...'`)

Check with `git grep -n "PREV_VERSION"` that no other app version was missed. Ignore dependency versions.

## 3. Build the DMG

- Run `pnpm build:tauri` in the background. It takes about 2 minutes and also updates `Cargo.lock`.
- The output is `apps/tauri/src-tauri/target.noindex/release/bundle/dmg/NativeWeather_NEW_VERSION_aarch64.dmg`.
- While it builds, write the release notes (step 6).

## 4. Publish the DMG on the site

- `git rm apps/site/public/downloads/NativeWeather_PREV_VERSION_aarch64.dmg`
- `mkdir -p apps/site/public/downloads`, then copy the new DMG there.
- `pnpm deploy:site`
- Verify: `curl -sI https://nativeweather.pages.dev/downloads/NativeWeather_NEW_VERSION_aarch64.dmg` returns 200.

## 5. Deploy the web

- `pnpm deploy:web`
- Verify: `grep -rl "NEW_VERSION" apps/expo/dist --include='*.js'` finds the bundle.

## 6. Release notes

- Write them from the net diff `git diff PREV..HEAD -- apps packages`, not from commit subjects. A later commit may have reverted an earlier one.
- Use sections `## New`, `## Design` and `## Fixes`, and drop the empty ones. Use short bullets, each starting with a bold area (`- **Favorites:** ...`).
- Write in English and for users. Leave out internal refactors.
- Do not add a Claude Code footer.
- Save the notes in the scratchpad, not in the repo.

## 7. Commit, tag, push, release

```sh
git add -A
git commit -m "chore: release NEW_VERSION"
git tag vNEW_VERSION
git push && git push origin vNEW_VERSION
gh release create vNEW_VERSION --title "NEW_VERSION" --notes-file <notes> apps/site/public/downloads/NativeWeather_NEW_VERSION_aarch64.dmg
```

The commit message is a subject line only. The title is the bare version, with no `v` and no product name.

## 8. Report

Report the new version, the release URL, both deploy results and anything you skipped. Do not build or submit iOS or Android. Those are distributed separately.
