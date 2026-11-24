---
'playroom': minor
---

Add `PlayroomWebpackPlugin` and deprecate the `playroom` CLI

Playroom can now be added to your own webpack config with `PlayroomWebpackPlugin` from `playroom/webpack`, then started and built with webpack's own CLI.
The plugin takes the same options as `playroom.config.js`, apart from the CLI-only `outputPath`, `port`, `openBrowser` and `webpackConfig` options.
`playroom start` and `playroom build` now use the plugin internally.

The `playroom` CLI and the `PlayroomConfig` type are deprecated and will be removed in a future major version.

**MIGRATION GUIDE:**

```js
// webpack.config.js
import { fileURLToPath } from 'node:url';

import { PlayroomWebpackPlugin } from 'playroom/webpack';

export default {
  output: {
    path: fileURLToPath(new URL('./dist/playroom', import.meta.url)), // Previously `outputPath`
  },
  module: {
    rules: [
      // Loaders for your own components, previously provided by `webpackConfig` or the CLI's default `babel-loader` rule
    ],
  },
  plugins: [
    new PlayroomWebpackPlugin({
      components: './src/components',
      // ...the rest of your playroom.config.js options
    }),
  ],
  devServer: {
    port: 9000, // Previously `port`
    open: true, // Previously `openBrowser`
  },
};
```

Then replace `playroom start` with `webpack serve --mode development` and `playroom build` with `webpack build --mode production`.
See the [Getting Started](https://github.com/seek-oss/playroom#getting-started) section of the README for more details.
