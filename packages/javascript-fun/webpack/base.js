const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const nodeExternals = require('webpack-node-externals');

const resolve = {
  extensions: ['.ts', '.tsx'],
};

exports.clientBaseConfig = {
  resolve,
  entry: {
    main: path.join(__dirname, '../src/client/main'),
    site: path.join(__dirname, '../src/client/site'),
  },
};

exports.serverBaseConfig = {
  target: 'node',
  resolve,
  externals: [
    nodeExternals({
      modulesFromFile: true,
    }),
  ],
};

exports.tailwindRule = {
  test: /\.css$/,
  include: path.resolve(__dirname, '../src/client/tailwind.css'),
  use: [
    MiniCssExtractPlugin.loader,
    'css-loader',
    {
      loader: 'postcss-loader',
      options: {
        postcssOptions: {
          plugins: {
            '@tailwindcss/postcss': { optimize: { minify: false } },
          },
        },
      },
    },
  ],
};
