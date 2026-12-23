import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';
import webpack, { type Configuration } from 'webpack';

import {
  PlayroomWebpackPlugin,
  type PlayroomWebpackPluginOptions,
} from './webpackPlugin.ts';

const createCompiler = (
  config: Configuration = {},
  options: Partial<PlayroomWebpackPluginOptions> = {},
) =>
  webpack({
    context: resolve(__dirname, '../../../../fixtures/typescript'),
    ...config,
    plugins: [
      new PlayroomWebpackPlugin({
        components: './components.ts',
        storageKey: 'test',
        ...options,
      }),
    ],
  });

describe('PlayroomWebpackPlugin', () => {
  it("should replace webpack's default entry with the playroom pages", () => {
    const { entry } = createCompiler().options;

    expect(Object.keys(entry)).toEqual(['index', 'frame', 'preview']);
  });

  it('should keep configured entries', () => {
    const { entry } = createCompiler({ entry: './snippets.ts' }).options;

    expect(Object.keys(entry)).toEqual(['main', 'index', 'frame', 'preview']);
  });

  it('should derive the public path from the base url', () => {
    expect(createCompiler().options.output.publicPath).toBe('auto');
    expect(
      createCompiler({}, { baseUrl: '/playroom/' }).options.output.publicPath,
    ).toBe('/playroom/');
    expect(
      createCompiler({ output: { publicPath: '/custom/' } }, { baseUrl: '/x/' })
        .options.output.publicPath,
    ).toBe('/custom/');
  });

  it('should add user module aliases and let configured fallbacks win', () => {
    const { resolve: resolveOptions } = createCompiler({
      resolve: {
        alias: { foo: 'bar' },
        fallback: { path: 'path-browserify' },
      },
    }).options;

    expect(resolveOptions.alias).toMatchObject({
      foo: 'bar',
      __PLAYROOM_ALIAS__COMPONENTS__: resolve(
        __dirname,
        '../../../../fixtures/typescript/components.ts',
      ),
    });
    expect(resolveOptions.fallback).toEqual({
      path: 'path-browserify',
      fs: false,
    });
  });
});
