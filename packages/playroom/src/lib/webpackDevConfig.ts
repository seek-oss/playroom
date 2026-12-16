import { createRequire } from 'node:module';
import path from 'node:path';

import { VanillaExtractPlugin } from '@vanilla-extract/webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import type { Compiler } from 'webpack';

import { playroomPath } from './playroomPath.ts';

const require = createRequire(import.meta.url);
const srcPath = path.resolve(playroomPath, 'src');

export default (compiler: Compiler) => {
  const { resolve, module } = compiler.options;

  resolve.conditionNames = [
    ...(resolve.conditionNames ?? ['...']),
    '@playroom/dev',
  ];
  resolve.extensions = [
    ...new Set([...(resolve.extensions ?? ['...']), '.tsx', '.ts']),
  ];

  module.rules.push(
    {
      test: /\.tsx?$/,
      include: [srcPath],
      use: [
        {
          loader: require.resolve('babel-loader'),
          options: {
            presets: [
              [
                require.resolve('@babel/preset-env'),
                { shippedProposals: true },
              ],
              [
                require.resolve('@babel/preset-react'),
                { runtime: 'automatic' },
              ],
              require.resolve('@babel/preset-typescript'),
            ],
          },
        },
      ],
    },
    {
      test: /\.vanilla\.css$/i,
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
  );

  new VanillaExtractPlugin().apply(compiler);
};
