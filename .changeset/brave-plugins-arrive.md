---
'playroom': minor
---

Add `PlayroomWebpackPlugin` and deprecate the `playroom` CLI

Playroom can now be added to your own webpack config with `PlayroomWebpackPlugin` from `playroom/webpack`, then started and built with `webpack-cli`. You can add it to an existing webpack config, or use a separate webpack config if you want to keep Playroom isolated from the rest of your build. The plugin takes the same options as `playroom.config.js`, apart from the CLI-only `outputPath`, `port`, `openBrowser` and `webpackConfig` options.

`playroom/webpack` is ESM-only, so your webpack config needs to be an ES module. A CommonJS config can still load it with `await import('playroom/webpack')` inside an async config function.

The `playroom` CLI otherwise works as before, but is now deprecated and prints a deprecation warning when run. It will be removed in a future major version.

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

Unlike the CLI, the plugin doesn't merge your loader rules into Playroom's own. Your rules are never applied to Playroom's own files, so you don't need to scope them with `include` or `exclude`.

Your `playroom start` and `playroom build` scripts become `webpack serve --mode development` and `webpack build --mode production`, respectively.

See the [Migrating from the Playroom CLI](https://github.com/seek-oss/playroom#migrating-from-the-playroom-cli) section of the README for more details.
