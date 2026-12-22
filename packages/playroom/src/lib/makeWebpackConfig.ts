import { createRequire } from 'node:module';
import path from 'node:path';

import FriendlyErrorsWebpackPlugin from '@soda/friendly-errors-webpack-plugin';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import TerserPlugin from 'terser-webpack-plugin';
import webpack, { type Configuration } from 'webpack';
import { merge, mergeWithRules } from 'webpack-merge';

// Only used for playroom development. Resolves to a stub during packaging.
import webpackDevConfig from '#webpack/devConfig';

import { toClientConfig } from './clientConfig.ts';
import { pages, renderPage } from './core/pages.ts';
import { resolvePlayroomModule } from './core/resolvePlayroomModule.ts';
import { createStaticTypesService } from './core/staticTypesService.ts';
import { resolveUserModulePaths } from './core/userModules.ts';
import makeDefaultWebpackConfig from './makeDefaultWebpackConfig.ts';
import { playroomPath } from './playroomPath.ts';
import type { ResolvedPlayroomConfig } from './provideDefaultConfig.ts';

const require = createRequire(import.meta.url);
const includePaths = [path.resolve(playroomPath, 'dist')];

const faviconPath = resolvePlayroomModule('#static/favicon.png');

interface MakeWebpackConfigOptions {
  production?: boolean;
}

export default async (
  playroomConfig: ResolvedPlayroomConfig,
  options: MakeWebpackConfigOptions,
): Promise<Configuration> => {
  const relativeResolve = (requirePath: string) =>
    require.resolve(requirePath, { paths: [playroomConfig.cwd] });

  const staticTypes = await createStaticTypesService(playroomConfig).get();

  const ourConfig: Configuration = {
    mode: options.production ? 'production' : 'development',
    entry: Object.fromEntries(
      pages.map((page) => [page.name, [resolvePlayroomModule(page.entry)]]),
    ),
    output: {
      filename: '[name].[contenthash].js',
      path: path.resolve(playroomConfig.cwd, playroomConfig.outputPath),
      // 'auto' resolves asset URLs from the script location, so they also work from `preview/`
      publicPath: playroomConfig.baseUrl || 'auto',
    },
    resolve: {
      fallback: {
        path: false,
        fs: false,
      },
      extensions: ['.mjs', '.tsx', '.ts', '.jsx', '.js', '.json'],
      alias: resolveUserModulePaths(playroomConfig, relativeResolve),
    },
    module: {
      rules: [
        {
          test: /\.m?js$/,
          include: includePaths,
          use: [
            {
              loader: require.resolve('babel-loader'),
              options: {
                presets: [
                  [
                    require.resolve('@babel/preset-env'),
                    { shippedProposals: true },
                  ],
                ],
              },
            },
          ],
        },
        {
          test: /\.css$/i,
          include: [
            ...includePaths,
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
          type: 'asset/resource',
        },
      ],
    },
    optimization: {
      // webpack's built-in minifier (default since 5.114) can emit invalid JS
      minimizer: [new TerserPlugin()],
      splitChunks: {
        chunks: 'all',
      },
      runtimeChunk: {
        name: 'runtime',
      },
    },
    plugins: [
      new webpack.DefinePlugin({
        __PLAYROOM_GLOBAL__CONFIG__: JSON.stringify(
          toClientConfig(playroomConfig),
        ),
        __PLAYROOM_GLOBAL__STATIC_TYPES__: JSON.stringify(staticTypes),
      }),
      ...pages.map(
        (page) =>
          new HtmlWebpackPlugin({
            chunksSortMode: 'none',
            chunks: [page.name],
            filename: page.filename,
            templateContent: renderPage(page, playroomConfig),
            ...(page.name !== 'frame' && { favicon: faviconPath }),
          }),
      ),
      new MiniCssExtractPlugin({ ignoreOrder: true }),
      ...(options.production ? [] : [new FriendlyErrorsWebpackPlugin()]),
    ],
    devtool: !options.production && 'eval-source-map',
  };

  const theirConfig = playroomConfig.webpackConfig
    ? await playroomConfig.webpackConfig()
    : makeDefaultWebpackConfig(playroomConfig);

  const mergedConfig = mergeWithRules({
    module: {
      rules: {
        test: 'match',
        use: 'replace',
      },
    },
  })(ourConfig, theirConfig as Configuration);

  return merge(mergedConfig, webpackDevConfig);
};
