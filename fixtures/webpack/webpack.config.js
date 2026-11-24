import { PlayroomWebpackPlugin } from 'playroom/webpack';

export default {
  output: {
    filename: '[name].[contenthash].js',
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '...'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            babelrc: false,
            presets: [
              '@babel/preset-env',
              ['@babel/preset-react', { runtime: 'automatic' }],
              '@babel/preset-typescript',
            ],
          },
        },
      },
    ],
  },
  plugins: [
    new PlayroomWebpackPlugin({
      components: './components.ts',
      snippets: './snippets.ts',
      title: 'Webpack Plugin',
      storageKey: 'playroom-example-webpack',
    }),
  ],
  devServer: {
    port: 9003,
  },
};
