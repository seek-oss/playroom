[![npm](https://img.shields.io/npm/v/playroom.svg?style=for-the-badge)](https://www.npmjs.com/package/playroom) [![Build Status](https://img.shields.io/github/actions/workflow/status/seek-oss/playroom/validate.yml?branch=master&style=for-the-badge)](https://github.com/seek-oss/playroom/actions?query=workflow%3AValidate+branch%3Amaster)

<img src="packages/playroom/images/logo.png" alt="Playroom" title="Playroom" height="80" />

<br/>

Simultaneously design across a variety of themes and screen sizes, powered by JSX and your own component library.

Playroom allows you to create a zero-install code-oriented design environment, built into a standalone bundle that can be deployed alongside your existing design system documentation.

- Iterate on your designs in the final medium.
- Create quick mock-ups and interactive prototypes with real code.
- Exercise and evaluate the flexibility of your design system.
- Share your work with others by simply copying the URL.

## Demos

[Braid Design System](https://seek-oss.github.io/braid-design-system/playroom/#?code=N4Igxg9gJgpiBcIA8BBANjATgFwATYgDsYBeAHRAEtCAzCCgPiQBUYAPbBgdRjUgFsY%2BCLgAKaAIYBPTBAj8AhEgD0rDk2XosnEABoQ2ABYxBAZwQBtEBIAOEsCAC6%2BgO6UoR8-AsB2AGwAHI4AvkA) (Themed)

[Cubes](https://cubes.trampoline.cx/) (Themed)

[Mesh Design System](https://www.meshdesignsystem.com/playroom/) (Themed)

[Mística Design System](https://mistica-web.vercel.app/playroom) (Themed)

[Shopify Polaris](https://polaris.shopify.com/sandbox?code=N4Igxg9gJgpiBcIA8BhAhgJygHQHYAJ8BnGSXKTATwDEIIAXGDAQTHoEsJciBeYAbWBlGuevHwByACLsiAW1lEJAXwC6yvIQAOGdnKq0GTVhy58hXEWMkBRAB5aIGevgBKMR85UbcAPk34qJhQAHQAEjBosBj4aGyc3HyC%2BMIwouISACoMaAA2%2BADKeTBK%2BGrK%2BBz0uTA82CBFNUT1-gSEgQAKEI4AbkwB7bHxfXwAZnkkPoOEcRw9aPROfAPTSABCAK70iwRQsmC5EEQbGDD4Wrlo7H4r0-gAauwwAO6Fxc1td0gA9JvbXK07lNplwUIcSHwABQASnwPF8%2BGAymBhEBqxMCQAMrIXOxGHJeAILKI0tYJABxDBHIhvJoqAA0iNS6UkADkYC5GiUVOp8N80YQfl1ekw0T90FhwpFomKJaECqRTDdPoFMjA7PQUJYrrhRbd8ABNCAbFJoAgbEjEd74U6eeg0xbEGBna6jJz6JWxABGxpclGNMTAFsWciYREAmAT6pzRGletAkKD4LgpXSMXRoYgbMAAC1iNKI1ogfRiHFDjK9lBS2bNutyjKc%2BAr%2BqI9DQo1GIRWPzVGq1oh1era4uCIQV8QBASCkrHnqqNTqIGyrfyXJpa1OaAA1lAIM9cC0u%2B4iAGwDBsS39adjydT6y0KHzERrgBzDaXDAZAs1CSMi4nPKfu83j6niMAEkk%2BqEMAkHtF%2BJQZAA8lgYY-jBMxyMaLISAAqgUUgACQAAwhIRhGoSqdwnLkGS2k49rfNGKH0jByjMRR7TQexgxwUQGTuPQJzcORdyDPemFkgAtLhBEAEwAKzEaRwkiYQVE0R4dFEN8pwCRgQlsSprH6uol5pNEACS%2BJQqBciwvCiIwWQLaIjxjJiRsoiMlRFQ8PgNkANwwTpgn4JCaGBEeJ5njiISWWB4WqRguR8N5CVDKeRBPl67C5HilCYmgXowMlwAAAaPC8tIlPgboxPhwA8copUoip%2BACq1SAFK2YCbu1rWBF1cSbrF%2BI1TluS%2BA17zKD8g09SNYF9R1c3DXFciTe5ogzd8K0LetaWzd1vXhT8kU3tFLZ7UthDQoF7HIvq-KTt8cqjoqCSyiOM4JJUeLzvUUiRMMCwwImtHOM0ICZl6UAbKD7VIOe9BLYjMVrb4HRoP6WxED8SNXfqqOXejS55FVa6Vig1a4LWeNo-iCPfEjYovV970TkOr3fcmc61PUrJGAeKpID2mratcg53Jk2ZnDxNoaRDsSnLE8w5YVNRJrguSVuwoz4NjMQtk4Lo0jzMuFNm3S65Q%2BoXGaSYxNm7DPjLGCdsL3yi32rYSxgLNc%2BzyrDlgvggPSID0DLoZEAg-AgIcYDFPAaQgKo4fPOwUCRzH8D8OoQA)

[Agriculture Design System](https://design-system.agriculture.gov.au/playroom/#?code=N4Igxg9gJgpiBcIA8AhCAPABFAhgJwGsA%2BAHQDtNMkAJGHWPTAIxzAIHM8IBXMqAXhIgm0AJ4BBADYAXIZkkR2EfsCQAZRREwB6IgF9MACzpQAlmXaCQAUXQAHCHmmYAyjDwA3U2Bhzd5SiQAWRxzADkcDwDKTFNpGABbAGcVAG1geRwmGEl4TCFqCATfEAAaIzwYADM8oW05PQBdPWjKJJhIPnxRAEl45LSMySyc2pAXU3YKcyFymD5rSUT56TykcQ8caXwezp0iTCaWin3yJG00dFIyJAAFHHYYAGEIMni3zBwUoQTQsiFroFblx2oCYkhDABGIj3R5GEzmdjnKFgwJ2VExDSVBKxOxJbg4qAQBSMJJxT7FaTlTrtMDxaTcRj0Ux2UxJMCIzA5OIAOkwtxySzeMCSAEduDBPrITjFPngwNwuUtTFV5lByps8KZuEkuWRTDiyK85srVXxMPqmIY%2BQBFbhs8WS1iZDn6nBK3mtGIAeXlpkwmu1urIWwgjswdnmW1MTB1XOcvymbOwybs%2BAZWpWmASr3iSXKIfZMAzXsoWrMCskcYSOr5PWFj1JPiWWrFEql8km3GGmH6DkYORgKrVfIAaiLpDHuwTSwHidxpGmqdhiY4uYq8AvNziaTBxVtypIY%2B4tAArHXSLTDV2md2XpyOcqmKCzwNx%2B-3z7CzBk5w4SkWmykh8uI8x0BQWzYPaKb-nyTx4F8nyduw3bujgs44N%2BOBHvuOLXuYt58gAqs4RIkpguHlJwkTPu6MCKlA0Himy5Q5ksSSTr4MoxPhboriSfIAGI6j4LrVqY5R2IY%2BDFgh2bEhOpiSh%2Ba70eUVQEbGSSzrxt6dtkXA8l65zosZpncZQLg6pGfBsu0mCqtw7C3s4eCGK8Cq6omIZKkOZpQJ8OHcLBmBBI4TD%2BvRbI5gFMDoLOnSbJIR66l4HjuHJg7DnwfJhN2ww4ulkgOZpcZHgZEB8iEHRRrqSxaO0CSlAlry0vSjI-uS-7Fri%2BKFTk1JFDFWj9tIk6frhuX5f%2B%2BknrOZDTdSjL4rqd6MqyurFuU00JJAeCRowCgiE4yaUrWmBSKYuGBVdwUJLOSTQNhIrZs9%2BL0DgfK3NJ7TJXGv4Uj15UnpgC4WtNEaONsmCOCGlR1v8Fkes4Sx0jqT6sN2yY9R486LpBMCPMufZrrDMlciCCPxHgjE4sWs6-OxwW4A53WrWAX7xL1BIRlqCTJuYrPcByWl8lZSQ2WYST2Y9uDsQzxZxsxqXdnYC5bJKiXYSlVXhf6nQoZKqMMptROvdL7oaZaOo6cLJtfYKKwiuGfZxox-pFZ8dtrjte0HUZ3EmWC5zAhAoJnNosLPLmKzXKgGDYPgxDREggkQBA1PMKwHBcLwAhCCIUASDIALGSGHhyreAC0wzZJIVhVOn1Ol0j6jmAQahstKsqyu5WoAF65ths6UEeZAECkwCpCPMQZIYlQ1PkIAAMSzJkddjIUxQNM1SOynPC9jKvZTr6MS8ACruMkX4BZ0ZiTq1O8z5QB-VEfa%2B12fQjAqYmxgKIkMjz-yfnvWeFQ35L2PoeEYuQl7iEwJUbWACFAWE7OPXscQlggJ7jEZos5-CB20OXYO2g04Z3cHHC4GBrggD0EAA)

Send us a PR if you'd like to be in this list!

## Getting Started

Playroom is added to a webpack build with `PlayroomWebpackPlugin`, then started and built with `webpack-cli`.

```bash
$ npm install --save-dev playroom webpack webpack-cli webpack-dev-server
```

Add a `webpack.config.js` file to the root of your project:

```js
import { fileURLToPath } from 'node:url';

import { PlayroomWebpackPlugin } from 'playroom/webpack';

export default {
  output: {
    path: fileURLToPath(new URL('./dist/playroom', import.meta.url)),
    filename: '[name].[contenthash].js',
  },
  module: {
    rules: [
      // Loaders for your own components go here, e.g. `babel-loader` for JSX or TypeScript
    ],
  },
  plugins: [
    new PlayroomWebpackPlugin({
      components: './src/components',

      // Optional:
      title: 'My Awesome Library',
      themes: './src/themes',
      widths: [320, 768, 1024],
      snippets: './playroom/snippets.js',
      frameComponent: './playroom/FrameComponent.js',
      frameSettings: [{ id: 'rtl', label: 'RTL Layout', defaultValue: false }],
      exampleCode: `
        <Button>
          Hello World!
        </Button>
      `,
      cwd: './playroom',
      scope: './playroom/useScope.js',
      paramType: 'search', // default is 'hash'
      baseUrl: '/playroom/',
      iframeSandbox: 'allow-scripts',
      defaultVisibleWidths: [
        // subset of widths to display on first load
      ],
      defaultVisibleThemes: [
        // subset of themes to display on first load
      ],
      defaultEditorPosition: 'left', // default is 'bottom'
    }),
  ],
};
```

> [!NOTE]
> `playroom/webpack` is ESM-only, so your webpack config needs to be an ES module, e.g. a `.mjs` file or a `.js` file in a package with `"type": "module"`.
> A CommonJS config can still load it with `await import('playroom/webpack')` inside an async config function.

Playroom adds its own entries, HTML pages and loaders for its own files.
Your webpack config is responsible for compiling your components, e.g. with `babel-loader`, and for any other loaders, plugins or `devServer` settings your project needs.

The plugin can be added to an existing webpack config, or to a separate one (e.g. `webpack.playroom.config.js`, run with `webpack serve --config webpack.playroom.config.js`) if you want to keep Playroom isolated from the rest of your build.

Paths in the plugin options are resolved relative to `cwd`, which defaults to webpack's [`context`](https://webpack.js.org/configuration/entry-context/#context).
`baseUrl` is also used as webpack's [`output.publicPath`](https://webpack.js.org/configuration/output/#outputpublicpath), unless you have set one yourself.

Your `components` file is expected to export a single object or a series of named exports. For example:

```js
export { default as Text } from '../Text'; // Re-exporting a default export
export { Button } from '../Button'; // Re-exporting a named export
// etc...
```

The `iframeSandbox` option can be used to set the [`sandbox` attribute](https://www.html5rocks.com/en/tutorials/security/sandboxed-iframes/) on Playroom's iframe. A minimum of `allow-scripts` is required for Playroom to work.
When using it with `webpack serve`, set `devServer.allowedHosts` to `'all'` so that hot reloading keeps working inside sandboxed frames.

The `defaultEditorPosition` option sets where the code editor sits on first load, matching the "Editor Position" menu: `'left'` or `'bottom'` (default). Once a user picks a position from the menu, their own preference is remembered and takes precedence over this option.

Now that your project is configured, you can start a local development server:

```bash
$ npx webpack serve --mode development
```

To build your assets for production:

```bash
$ npx webpack build --mode production
```

### Migrating from the Playroom CLI

To migrate from the `playroom` CLI to the webpack plugin:

- Move your `playroom.config.js` options into the `PlayroomWebpackPlugin` options, apart from the CLI-only options below.
- Replace `outputPath` with webpack's [`output.path`](https://webpack.js.org/configuration/output/#outputpath).
- Replace `port` and `openBrowser` with [`devServer.port`](https://webpack.js.org/configuration/dev-server/#devserverport) and [`devServer.open`](https://webpack.js.org/configuration/dev-server/#devserveropen).
- Replace `playroom start` with `webpack serve --mode development` and `playroom build` with `webpack build --mode production`.
- Review your `webpackConfig`, if you have one, and merge only what you still need into your webpack config.

The CLI merged `webpackConfig` into Playroom's own webpack config, so it applied to both your components and Playroom's own code.
The plugin keeps Playroom's loaders isolated from yours, and never applies your rules to Playroom's own files.
This means you only need configuration that your components depend on, such as loaders, `resolve` settings and aliases.
You can drop anything that only existed to work around Playroom's own files, such as rules that overrode Playroom's own CSS rule, or `include` and `exclude` conditions added to avoid clashing with it.

If you didn't provide a `webpackConfig`, the CLI compiled `.js` and `.jsx` files with `babel-loader`, `@babel/preset-env` and `@babel/preset-react`. The plugin doesn't, so add an equivalent rule.

### Playroom CLI (deprecated)

> [!WARNING]
> The `playroom` CLI and its `playroom.config.js` file are deprecated and will be removed in a future major version.
> See [Migrating from the Playroom CLI](#migrating-from-the-playroom-cli) to move to the webpack plugin.

The CLI reads a `playroom.config.js` file from the root of your project.
It accepts the plugin options above, plus:

```js
export default {
  // ...plugin options
  outputPath: './dist/playroom',

  // Optional:
  port: 9000,
  openBrowser: true,
  webpackConfig: () => ({
    // Custom webpack config goes here...
  }),
};
```

> [!NOTE]
> The `port` and `openBrowser` options will be set to `9000` and `true` (respectively) by default whenever they are omitted from the config above.

Playroom supports loading [ESM](https://nodejs.org/api/esm.html#introduction) configuration files. By default, Playroom will look for a playroom config file with either a `.js`, `.mjs` or `.cjs` file extension.

Add the following scripts to your `package.json`:

```json
{
  "scripts": {
    "playroom:start": "playroom start",
    "playroom:build": "playroom build"
  }
}
```

## Snippets

Playroom allows you to quickly insert predefined snippets of code, providing live previews across themes and viewports as you navigate the list. These snippets can be configured via a `snippets` file that looks like this:

```js
export default [
  {
    group: 'Components',
    name: 'Button',
    description: 'Strong weight',
    code: `
      <Button weight="strong">
        Button
      </Button>
    `,
  },
  // etc...
];
```

The `group` property is optional, but if provided, snippets will be grouped together in the UI under the specified group name.
The `description` property is also optional and can be used to help differentiate similar snippets.

## Custom Frame Component

If your components need to be nested within custom provider components, you can provide a custom React component file via the `frameComponent` option, which is a path to a file that exports a component. For example, if your component library has multiple themes:

```js
import React from 'react';
import { ThemeProvider } from '../path/to/your/theming-system';

export default function FrameComponent({ theme, children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

The `FrameComponent` receives the following props:

- `theme` - The currently selected theme (if themes are configured)
- `themeName` - The name of the currently selected theme
- `frameSettings` - An object containing the current values of frame settings (if configured)
- `children` - The rendered playroom code

## Custom Scope

You can provide extra variables within the scope of your JSX via the `scope` option, which is a path to a file that exports a `useScope` Hook that returns a scope object. For example, if you wanted to expose a context-based `theme` variable to consumers of your Playroom:

```js
// scope.js

import { useTheme } from '../path/to/your/theming-system';

export default function useScope() {
  return {
    theme: useTheme(),
  };
}
```

## Embedded CSS Formatting

CSS authored inside `style` tags with a `jsx` attribute will be formatted as CSS. This takes advantage of [prettier's embedded language formatting capabilities].

For example:

```jsx
<style jsx>
  {`
    .foo {
      color: red;
    }
  `}
</style>
```

[prettier's embedded language formatting capabilities]: https://prettier.io/docs/options#embedded-language-formatting

## Theme Support

If your component library has multiple themes, you can customise Playroom to render every theme simultaneously via the `themes` configuration option.

Similar to your `components` file, your `themes` file is expected to export a single object or a series of named exports. For example:

```js
export { themeA } from './themeA';
export { themeB } from './themeB';
// etc...
```

## Frame Settings

Playroom allows you to define configurable boolean toggles that users can control for each frame independently. This is useful for testing components under different conditions (e.g., RTL layout, debugging touch targets, etc).

You can configure frame settings via the `frameSettings` option:

```js
new PlayroomWebpackPlugin({
  // ...
  frameSettings: [
    {
      id: 'rtl',
      label: 'RTL Layout',
      defaultValue: false,
    },
    {
      id: 'showTouchTargets',
      label: 'Show Touch Targets',
      defaultValue: false,
    },
  ],
});
```

When frame settings are configured, a settings icon will appear in each frame's action bar enabling users to toggle individual settings.

### Using Frame Settings in Your Frame Component

Frame settings are passed to your custom `FrameComponent` as the `frameSettings` prop, which is an object mapping setting IDs to their boolean values:

```js
import React from 'react';
import { ThemeProvider } from '../path/to/your/theming-system';

export default function FrameComponent({ theme, frameSettings, children }) {
  return (
    <ThemeProvider theme={theme} rtl={frameSettings?.rtl}>
      <div
        className={
          frameSettings?.showTouchTargets ? 'showTouchTargets' : undefined
        }
      >
        {children}
      </div>
    </ThemeProvider>
  );
}
```

### Frame Settings Behavior

- **Per-frame state**: Each frame (theme/width combination) maintains independent settings
- **Session-only**: Settings are stored in memory and reset on page refresh
- **Not persisted**: Settings are not included in shared URLs or local storage

This allows users to quickly compare how components behave under different configurations across multiple frames simultaneously.

## TypeScript Support

If a `tsconfig.json` file is present in your project, static prop types are parsed using [react-docgen-typescript](https://github.com/styleguidist/react-docgen-typescript) to provide better autocompletion in the Playroom editor.

> [!WARNING]
> Hints derived from runtime React `propTypes` are deprecated and will be removed in the next major version.
> Playroom logs a warning in the editor console listing any components whose hints still come from `propTypes`.
> Migrate these components to TypeScript to keep receiving hints.

> [!NOTE]
> By default, all `.ts` and `.tsx` files in `cwd` are included, excluding `node_modules`.

If you need to customise this behaviour, you can set the `typeScriptFiles` option.
This property accepts an array of [`tinyglobby`]-compatible globs.

```js
new PlayroomWebpackPlugin({
  // ...
  typeScriptFiles: ['src/components/**/*.{ts,tsx}', '!**/node_modules'],
});
```

If you need to customise the [parser options](https://github.com/styleguidist/react-docgen-typescript#options), you can set the `reactDocgenTypescriptConfig` option.

For example:

```js
new PlayroomWebpackPlugin({
  // ...
  reactDocgenTypescriptConfig: {
    propFilter: (prop, component) => {
      // ...
    },
  },
});
```

[`tinyglobby`]: https://github.com/SuperchupuDev/tinyglobby

## Storybook Integration

If you are interested in integrating Playroom into Storybook, check out [storybook-addon-playroom](https://github.com/rbardini/storybook-addon-playroom).

## Browser Support

Playroom is built to work on the latest stable versions of all major browsers. Some features may not work as expected in older browsers.

## Contributing

This repository is a pnpm workspace. The public package lives in `packages/playroom`, and private test apps live in `fixtures`.

Start a dev server with `pnpm start` (or any of the other `start:`-prefixed scripts).
Changes made to source code will be reflected in the local app.

Run unit tests with `pnpm test` and cypress tests with either `cypress` (headless) or `cypress:dev` (headful, useful for debugging).

## License

MIT.
