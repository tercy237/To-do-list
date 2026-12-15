const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';
  return {
    entry: './scr/index.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProd ? '[name].[contenthash].js' : '[name].js',
      clean: true,          // empties dist/ on every build
      publicPath: '/',
    },
    devtool: isProd ? false : 'source-map',   // easier debugging in dev
    module: {
      rules: [
        // JavaScript
        {
          test: /\.m?js$/,
          type: 'javascript/auto',
          exclude: /node_modules/,
          use: 'babel-loader',
        },
        // CSS
        {
          test: /\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
          ],
        },
        // Images
        {
          test: /\.(png|jpe?g|gif|svg|webp)$/i,
          type: 'asset',
        },
        // Fonts
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({ template: './public/index.html' }),
      isProd &&
        new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' }),
    ].filter(Boolean),
    devServer: {
      port: 3000,
      open: true,
      hot: true,
      historyApiFallback: true,   // needed for single-page apps with routing
    },
      };
};