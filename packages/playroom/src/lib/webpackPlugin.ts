import { createRequire } from 'node:module';
import path from 'node:path';

import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import type { Compiler, EntryNormalized, RuleSetRule } from 'webpack';

// Only used for playroom development. Resolves to a stub during packaging.
import applyWebpackDevConfig from '#webpack/devConfig';

import { toClientConfig } from './clientConfig.ts';
import { type PlayroomOptions, resolveOptions } from './core/options.ts';
import { pages, renderPage } from './core/pages.ts';
import { resolvePlayroomModule } from './core/resolvePlayroomModule.ts';
import { createStaticTypesService } from './core/staticTypesService.ts';
import { resolveUserModulePaths } from './core/userModules.ts';
import { playroomPath } from './playroomPath.ts';

const require = createRequire(import.meta.url);
const distPath = path.resolve(playroomPath, 'dist');
const faviconPath = resolvePlayroomModule('#static/favicon.png');
const pluginName = 'PlayroomWebpackPlugin';

const playroomRules: RuleSetRule[] = [
  {
    test: /\.m?js$/,
    include: [distPath],
    use: [
      {
        loader: require.resolve('babel-loader'),
        options: {
          presets: [
            [require.resolve('@babel/preset-env'), { shippedProposals: true }],
          ],
        },
      },
    ],
  },
  {
    test: /\.css$/i,
    include: [
      distPath,
      path.dirname(require.resolve('codemirror/package.json')),
    ],
    use: [
      MiniCssExtractPlugin.loader,
      {
        loader: require.resolve('css-loader'),
        options: {
          url: false,
        },
      },
    ],
  },
  {
    test: /\.png$/i,
    include: [playroomPath],
    type: 'asset/resource',
  },
];

const playroomEntries = Object.fromEntries(
  pages.map((page) => [
    page.name,
    { import: [resolvePlayroomModule(page.entry)] },
  ]),
);

type StaticEntry = Exclude<EntryNormalized, () => unknown>;

const withPlayroomEntries = (entry: StaticEntry): StaticEntry => {
  // Without an `import`, `main` is webpack's implicit `./src` default
  const { main, ...userEntries } = entry;

  return {
    ...(main?.import ? { main } : {}),
    ...userEntries,
    ...playroomEntries,
  };
};

type Aliases = Compiler['options']['resolve']['alias'];

const withDefaultAliases = (
  aliases: Aliases,
  defaults: Record<string, string | false>,
): Aliases =>
  Array.isArray(aliases)
    ? [
        ...aliases,
        ...Object.entries(defaults).map(([name, alias]) => ({ name, alias })),
      ]
    : { ...defaults, ...aliases };

export type PlayroomWebpackPluginOptions = PlayroomOptions;

export class PlayroomWebpackPlugin {
  private readonly options: PlayroomWebpackPluginOptions;

  constructor(options: PlayroomWebpackPluginOptions) {
    this.options = options;
  }

  apply(compiler: Compiler) {
    const { webpack, options: webpackOptions } = compiler;
    const options = resolveOptions(this.options, compiler.context);
    const resolveUserPath = (userPath: string) =>
      require.resolve(userPath, { paths: [options.cwd] });

    const { entry } = webpackOptions;
    webpackOptions.entry =
      typeof entry === 'function'
        ? async () => withPlayroomEntries(await entry())
        : withPlayroomEntries(entry);
    // 'auto' resolves asset URLs from the script location, so they also work from `preview/`
    webpackOptions.output.publicPath ??= options.baseUrl || 'auto';

    const { resolve } = webpackOptions;
    resolve.alias = withDefaultAliases(
      resolve.alias,
      resolveUserModulePaths(options, resolveUserPath),
    );
    resolve.fallback = withDefaultAliases(resolve.fallback, {
      path: false,
      fs: false,
    });

    webpackOptions.module.rules.push(...playroomRules);

    const staticTypesService = createStaticTypesService(options);
    let staticTypes = '';

    compiler.hooks.beforeCompile.tapPromise(pluginName, async () => {
      staticTypes = JSON.stringify(await staticTypesService.get());
    });

    new webpack.DefinePlugin({
      __PLAYROOM_GLOBAL__CONFIG__: JSON.stringify(toClientConfig(options)),
      __PLAYROOM_GLOBAL__STATIC_TYPES__: webpack.DefinePlugin.runtimeValue(
        () => staticTypes,
        { version: () => staticTypes },
      ),
    }).apply(compiler);

    for (const page of pages) {
      new HtmlWebpackPlugin({
        chunksSortMode: 'none',
        chunks: [page.name],
        filename: page.filename,
        templateContent: renderPage(page, options),
        ...(page.name !== 'frame' && { favicon: faviconPath }),
      }).apply(compiler);
    }

    new MiniCssExtractPlugin({ ignoreOrder: true }).apply(compiler);

    applyWebpackDevConfig(compiler);
  }
}
