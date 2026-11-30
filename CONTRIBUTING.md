# Working agreement

Even as a solo project, work the way a team does.

## Branches

- `main` is always deployable and protected. Never commit to it directly.
- Branch from `main`: `type/issue-number-short-slug`, e.g. `feat/12-hero-section`.
- Types: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`.

## Commits (Conventional Commits)

`type(scope): short imperative summary`
Examples: `feat(hero): add resume download button`, `fix(nav): close menu on route change`.

## Pull requests

- One issue per PR. Keep it small enough to review in 10 minutes.
- Put `Closes #<issue>` in the description.
- CI must pass. Review your own diff before merging.
- Squash-merge, then delete the branch.

## Definition of done

- Acceptance criteria in the issue are met.
- Lint, type check and tests pass.
- Checked at mobile and desktop width, in light and dark theme.
- Docs or README updated if behaviour changed.

## Releases

Semantic versioning. Tag from `main` (`v0.1.0`, `v1.0.0`) and publish a GitHub Release with a short changelog.
