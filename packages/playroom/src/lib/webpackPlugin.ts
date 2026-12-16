import { createRequire } from 'node:module';

import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import type { Compiler, EntryNormalized, RuleSetRule } from 'webpack';

// Only used for playroom development. Resolves to a stub during packaging.
import applyWebpackDevConfig from '#webpack/devConfig';

import { toClientConfig } from './clientConfig.ts';
import { type PlayroomOptions, resolveOptions } from './core/options.ts';
import { pages } from './core/pages.ts';
import { resolvePlayroomModule } from './core/resolvePlayroomModule.ts';
import { createStaticTypesService } from './core/staticTypesService.ts';
import { resolveUserModulePaths } from './core/userModules.ts';
import { playroomPath } from './playroomPath.ts';
import {
  createPagePlugins,
  createPlayroomRules,
} from './sharedWebpackConfig.ts';

const require = createRequire(import.meta.url);
const pluginName = 'PlayroomWebpackPlugin';

const faviconRule: RuleSetRule = {
  test: /\.png$/i,
  include: [playroomPath],
  type: 'asset/resource',
};

const playroomEntries = Object.fromEntries(
  pages.map((page) => [
    page.name,
    { import: [resolvePlayroomModule(page.entry)] },
  ]),
);

type StaticEntry = Exclude<EntryNormalized, () => unknown>;

const withPlayroomEntries = (entry: StaticEntry): StaticEntry => {
  // A config without an `entry` normalizes to an empty `main` (webpack's implicit `./src` default).
  // Drop it so Playroom doesn't build the consumer's `./src`.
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
  private readonly userOptions: PlayroomWebpackPluginOptions;

  constructor(options: PlayroomWebpackPluginOptions) {
    this.userOptions = options;
  }

  apply(compiler: Compiler) {
    const { webpack, options: webpackOptions } = compiler;
    const playroomOptions = resolveOptions(this.userOptions, compiler.context);
    const resolveUserPath = (userPath: string) =>
      require.resolve(userPath, { paths: [playroomOptions.cwd] });

    const { entry } = webpackOptions;
    webpackOptions.entry =
      typeof entry === 'function'
        ? async () => withPlayroomEntries(await entry())
        : withPlayroomEntries(entry);
    // 'auto' resolves asset URLs from the script location, so they also work from `preview/`
    webpackOptions.output.publicPath ??= playroomOptions.baseUrl || 'auto';

    const { resolve } = webpackOptions;
    resolve.alias = withDefaultAliases(
      resolve.alias,
      resolveUserModulePaths(playroomOptions, resolveUserPath),
    );
    resolve.fallback = withDefaultAliases(resolve.fallback, {
      path: false,
      fs: false,
    });

    // Playroom's own files are matched first, so user rules are never applied to them
    webpackOptions.module.rules = [
      {
        oneOf: [
          ...createPlayroomRules(),
          faviconRule,
          {
            rules: webpackOptions.module.rules.filter((rule) => rule !== '...'),
          },
        ],
      },
    ];

    const staticTypesService = createStaticTypesService(playroomOptions);
    let staticTypes = '';

    compiler.hooks.beforeCompile.tapPromise(pluginName, async () => {
      staticTypes = JSON.stringify(await staticTypesService.get());
    });

    new webpack.DefinePlugin({
      __PLAYROOM_GLOBAL__CONFIG__: JSON.stringify(
        toClientConfig(playroomOptions),
      ),
      __PLAYROOM_GLOBAL__STATIC_TYPES__: webpack.DefinePlugin.runtimeValue(
        () => staticTypes,
        { version: () => staticTypes },
      ),
    }).apply(compiler);

    for (const pagePlugin of createPagePlugins(playroomOptions)) {
      pagePlugin.apply(compiler);
    }

    new MiniCssExtractPlugin({ ignoreOrder: true }).apply(compiler);

    applyWebpackDevConfig(compiler);
  }
}
