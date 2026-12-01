const path = require('node:path')
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = (_environment, argv) => ({
  entry: './src/main.js',
  output: {
    filename: 'bundle.[contenthash:8].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  devtool: argv.mode === 'production' ? false : 'eval-source-map',
  devServer: {
    static: path.resolve(__dirname, 'dist'),
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: 'The Experiment',
      template: './src/index.html',
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        type: 'asset/resource',
        generator: { filename: 'assets/images/[name][ext]' },
      },
      {
        test: /\.(mp3|ogg|wav)$/i,
        type: 'asset/resource',
        generator: { filename: 'assets/sounds/[name][ext]' },
      },
    ],
  },
})
