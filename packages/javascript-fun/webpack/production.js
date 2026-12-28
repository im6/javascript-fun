const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

const { clientBaseConfig, serverBaseConfig, tailwindRule } = require('./base');

const outputDirectory = '../dist';
const prodBase = {
  mode: 'production',
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        extractComments: false,
      }),
    ],
  },
};

const client = Object.assign(clientBaseConfig, prodBase, {
  output: {
    path: path.join(__dirname, outputDirectory, 'public'),
    filename: '[name].js',
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      tailwindRule,
    ],
  },
  plugins: [
    new CleanWebpackPlugin(),
    new MiniCssExtractPlugin({
      filename: '[name].css',
    }),
    new CssMinimizerPlugin(),
  ],
});

const server = Object.assign(serverBaseConfig, prodBase, {
  entry: {
    server: {
      import: path.join(__dirname, '../src/server'),
      library: { type: 'module' },
    },
    render: path.join(__dirname, '../src/render'),
  },
  output: {
    path: path.join(__dirname, outputDirectory, 'node'),
    filename: '[name].js',
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  // plugins: [new CleanWebpackPlugin()],
});

module.exports = [client, server];
