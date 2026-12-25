# vendor

`material-web.js` is Google's Material Web library (`@material/web` 2.5.0, Apache-2.0 licence; it contains parts of Lit under BSD-3-Clause), bundled into one file.
It is used only by the Material entries (see SPEC.md).

Rebuild: in an empty folder run `npm i @material/web esbuild`, then
`npx esbuild node_modules/@material/web/all.js --bundle --format=esm --minify --legal-comments=inline --outfile=<project>/vendor/material-web.js`
