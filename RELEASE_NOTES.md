# Changelog

## \[10.15.1\] - 09/12/2026

This release does not include any user-facing changes to the components.

## Technical chores

- Dependencies
  - `js-beautify` is moved from `dependencies` to `devDependencies`, since only the documentation site uses it. It and its transitive packages (`editorconfig`, `glob`, `minimatch`) are no longer installed for consumers, which removes their known vulnerabilities
  - `moment` (used by `chart.js`) is updated to `2.31.0`. The prebuilt `dist/designguide/scripts/dg-dashboard.js` bundles this version
  - development and transitive dependencies in `package-lock.json` are updated to patch/minor versions that fix known vulnerabilities. This only affects this repository

- Dependabot
  - npm updates are now grouped: security updates in one pull request, weekly minor/patch updates in one pull request each for production and development dependencies, and development major updates in one pull request
