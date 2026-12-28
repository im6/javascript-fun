const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ServerStartPlugin = require('./plugins/ServerStartPlugin');

const { clientBaseConfig, serverBaseConfig, tailwindRule } = require('./base');

const outputDirectory = '../local';
const devBase = {
  watch: true,
  mode: 'development',
  devtool: 'inline-source-map',
  watchOptions: {
    ignored: /node_modules/,
  },
  stats: {
    errorDetails: true,
  },
};

const client = Object.assign(clientBaseConfig, devBase, {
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
  ],
});

const server = Object.assign(serverBaseConfig, devBase, {
  entry: path.join(__dirname, '../src/server'),
  output: {
    path: path.join(__dirname, outputDirectory, 'server'),
    filename: 'index.js',
    library: { type: 'module' },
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
  plugins: [
    new CleanWebpackPlugin(),
    new ServerStartPlugin(
      path.join(__dirname, outputDirectory, 'server/index.js')
    ),
  ],
});

module.exports = [client, server];
