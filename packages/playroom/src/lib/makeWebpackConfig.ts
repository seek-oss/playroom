import path from 'node:path';

import FriendlyErrorsWebpackPlugin from '@soda/friendly-errors-webpack-plugin';
import type { Configuration } from 'webpack';
import { mergeWithRules } from 'webpack-merge';

import makeDefaultWebpackConfig from './makeDefaultWebpackConfig.ts';
import type { ResolvedPlayroomConfig } from './provideDefaultConfig.ts';
import { PlayroomWebpackPlugin } from './webpackPlugin.ts';

interface MakeWebpackConfigOptions {
  production?: boolean;
}

export default async (
  playroomConfig: ResolvedPlayroomConfig,
  options: MakeWebpackConfigOptions,
): Promise<Configuration> => {
  const ourConfig: Configuration = {
    mode: options.production ? 'production' : 'development',
    output: {
      filename: '[name].[contenthash].js',
      path: path.resolve(playroomConfig.cwd, playroomConfig.outputPath),
    },
    resolve: {
      extensions: ['.mjs', '.tsx', '.ts', '.jsx', '.js', '.json'],
    },
    module: {
      rules: [
        {
          test: /\.png$/i,
          type: 'asset/resource',
        },
      ],
    },
    optimization: {
      splitChunks: {
        chunks: 'all',
      },
      runtimeChunk: {
        name: 'runtime',
      },
    },
    plugins: [
      new PlayroomWebpackPlugin(playroomConfig),
      ...(options.production ? [] : [new FriendlyErrorsWebpackPlugin()]),
    ],
    devtool: !options.production && 'eval-source-map',
  };

  const theirConfig = playroomConfig.webpackConfig
    ? await playroomConfig.webpackConfig()
    : makeDefaultWebpackConfig(playroomConfig);

  return mergeWithRules({
    module: {
      rules: {
        test: 'match',
        use: 'replace',
      },
    },
  })(ourConfig, theirConfig as Configuration);
};
