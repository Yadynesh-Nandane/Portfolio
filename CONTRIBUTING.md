# Working agreement

Even as a solo project, work the way a team does.

## Branches

- `main` is stable and live. It is protected and only changes through release or hotfix pull requests.
- `dev` is the integration branch. It is protected, and all finished work merges here first.
- Feature branches start from `dev`. Release branches start from `dev`. Hotfix branches start from `main`.
- Types: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`.

## Branch naming

`type/issue-number-short-description`, lowercase with hyphens.

| type | Use for | Example
|
| ----------- | ------------------------------------------- | ----------------------
|
| `feat` | New feature | `feat/12-hero-section`
|
| `fix` | Bug fix | `fix/21-nav-overflow`
|
| `chore` | setup, tooling, dependencies | `chore/14-add-prettier`
|
| `docs` | Documentation | `docs/18-update-readme`
|
| `refactor` | Restructure without behaviour change | `refator/22-extract-card`
|
| `test` | Adding or changing tests | `test/25-hero-test`
|
| `release` | Preparing a version | `release/v0.2.0`
|
| `hotfix` | Urgent fix for the live site | `hotfix/30-fix-resume-link`
|

## Commits

Conventional Commite: `type(scope): short imperative summary`.
Examples: `feat(hero): add resume download button`, `fix(nav): close menu on route change`.
keep commits small and focused. One logical change per commit.

## Pull requests

- One issue per PR. Keep it small enough to review in 10 minutes.
- The base branch is `dev`, except for release and hotfix pull requests, which target `main`.
- Put `Closes #<issue>` in the description. Issues close when the change reaches `main`.
- Every pull request has one `type:*` label, one `area:*` label, a priority label, a milestone and the project.
- CI (`checks`) must pass. Review your own diff before merging.
- Delete the branch after merging.

## Merge methods

| Pull request                         | Method              |
| ------------------------------------ | ------------------- |
| Feature, fix, chore, docs into `dev` | Squash and merge    |
| `release/*` into `main`              | Create merge commit |
| `hotfix/*` into `main`               | Squash and merge    |
| `main` into `dev` (back-merge)       | Create merge commit |

## Board Statuses

Backlog, Ready, In progress, In review, Merged to dev, Done.
A card moves to Merged to dev when its pull request merges into `dev`, and to Done when the release reaches `main`.

## Releases

Semantic versioning: `MAJOR.MINOR.PATCH`.

1. Make sure every ticket in the milestone is Merged to dev and the `dev` preview works.
2. Create `release/vX.Y.Z` from `dev`.
3. Bump the version with `npm version X.Y.Z --no-git-tag-version` and update `CHANGELOG.md`.
4. Open a pull request into `main` titled `Release vX.Y.Z`, listing `Closes #n` for each ticket.
5. Merge with a merge commit, then publish a Github Release with the tag `vX.Y.Z` targetting `main`.
6. Check the live site, then open a pull request from `main` into `dev` to back-merge.
7. Delete the release branch and close the milestone.

## Hotfixes

1. Branch `hotfix/<n>-description` from `main` and fix the bug.
2. Open a pull request into `main`, squash-merge it, and publish a patch release.
3. Back-merge `main` into `dev` so the fix is not lost.

## Definition of done

- Acceptance criteria in the issue are met.
- Format check, Lint, type check and tests pass.
- Checked at mobile and desktop width, in light and dark theme.
- Docs or README updated if behaviour changed.

## Releases

Semantic versioning. Tag from `main` (`v0.1.0`, `v1.0.0`) and publish a GitHub Release with a short changelog.
