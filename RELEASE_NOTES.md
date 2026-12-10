# Changelog

## \[10.16.0\] - TBD

## Changed

- move `react`, `react-dom`, `react-router-dom`, `react-router-hash-link`, `@codesandbox/sandpack-react`, `classnames` and `normalize.css` from `dependencies` to `devDependencies`. They are only used by the documentation site and are no longer installed for consumers of the package. This removes the known `react-router` 6.x vulnerabilities from consumer projects
  - the shipped CSS, Less and JavaScript (`dist/designguide`, `src/less`, `src/scripts`) are unchanged. The design guide scripts never used React
  - **action may be needed:** if your project imports any of these packages without listing them in its own `package.json`, add them there. Until now they may have been installed only because the design guide depended on them
  - `core-js` stays in `dependencies`, because some build setups (e.g. Vue CLI's babel preset) need it without declaring it

## \[10.15.1\] - 09/12/2026

This release does not include any user-facing changes to the components.

## Technical chores

- Dependencies
  - `js-beautify` is moved from `dependencies` to `devDependencies`, since only the documentation site uses it. It and its transitive packages (`editorconfig`, `glob`, `minimatch`) are no longer installed for consumers, which removes their known vulnerabilities
  - `moment` (used by `chart.js`) is updated to `2.31.0`. The prebuilt `dist/designguide/scripts/dg-dashboard.js` bundles this version
  - development and transitive dependencies in `package-lock.json` are updated to patch/minor versions that fix known vulnerabilities. This only affects this repository

- Dependabot
  - npm updates are now grouped: security updates in one pull request, weekly minor/patch updates in one pull request each for production and development dependencies, and development major updates in one pull request
