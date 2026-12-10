# Changelog

## \[10.16.0\] - 10/12/2026

This release does not include any changes to the CSS, Less or JavaScript in the package.

## Changed

- Dependencies
  - `react`, `react-dom`, `react-router-dom`, `react-router-hash-link`, `@codesandbox/sandpack-react`, `classnames` and `normalize.css` are moved from `dependencies` to `devDependencies`, since only the documentation site uses them. They are no longer installed for consumers, which removes the known `react-router` 6.x vulnerabilities
  - if your project imports any of these packages without listing them in its own `package.json`, add them there
  - `core-js` stays in `dependencies`, because some build setups (e.g. the Vue CLI babel preset) rely on it being installed
