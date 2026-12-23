import { createRequire } from 'node:module';
import path from 'node:path';

import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import type { RuleSetRule } from 'webpack';

import type { ResolvedPlayroomOptions } from './core/options.ts';
import { pages, renderPage } from './core/pages.ts';
import { resolvePlayroomModule } from './core/resolvePlayroomModule.ts';
import { playroomPath } from './playroomPath.ts';

const require = createRequire(import.meta.url);

const playroomDistPath = path.resolve(playroomPath, 'dist');

const faviconPath = resolvePlayroomModule('#static/favicon.png');

export const createPlayroomRules = (): RuleSetRule[] => [
  {
    test: /\.m?js$/,
    include: [playroomDistPath],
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
      playroomDistPath,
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
];

export const createPagePlugins = (options: ResolvedPlayroomOptions) =>
  pages.map(
    (page) =>
      new HtmlWebpackPlugin({
        chunksSortMode: 'none',
        chunks: [page.name],
        filename: page.filename,
        templateContent: renderPage(page, options),
        ...(page.name !== 'frame' && { favicon: faviconPath }),
      }),
  );
