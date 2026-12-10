# Changelog

## \[10.16.0\] - TBD

This release does not include any changes to the CSS, Less or JavaScript in the package.

## Changed

- Dependencies
  - `react`, `react-dom`, `react-router-dom`, `react-router-hash-link`, `@codesandbox/sandpack-react`, `classnames` and `normalize.css` are moved from `dependencies` to `devDependencies`, since only the documentation site uses them. They are no longer installed for consumers, which removes the known `react-router` 6.x vulnerabilities
  - if your project imports any of these packages without listing them in its own `package.json`, add them there
  - `core-js` stays in `dependencies`, because some build setups (e.g. the Vue CLI babel preset) rely on it being installed

## \[10.15.1\] - 09/12/2026

This release does not include any user-facing changes to the components.

## Technical chores

- Dependencies
  - `js-beautify` is moved from `dependencies` to `devDependencies`, since only the documentation site uses it. It and its transitive packages (`editorconfig`, `glob`, `minimatch`) are no longer installed for consumers, which removes their known vulnerabilities
  - `moment` (used by `chart.js`) is updated to `2.31.0`. The prebuilt `dist/designguide/scripts/dg-dashboard.js` bundles this version
  - development and transitive dependencies in `package-lock.json` are updated to patch/minor versions that fix known vulnerabilities. This only affects this repository

- Dependabot
  - npm updates are now grouped: security updates in one pull request, weekly minor/patch updates in one pull request each for production and development dependencies, and development major updates in one pull request
