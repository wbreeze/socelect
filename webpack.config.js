const path = require("node:path");
const MinimizerPlugin = require("minimizer-webpack-plugin");

module.exports = {
  entry: "./src/index.js",
  output: {
    path: path.resolve(__dirname, "app/assets/javascripts/parceled"),
    filename: "main.js"
  },
  devtool: false,
  // Keep license notices in the file Sprockets includes in application.js.
  optimization: {
    minimizer: [new MinimizerPlugin({ extractComments: false })]
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        include: path.resolve(__dirname, "src"),
        use: {
          loader: "babel-loader",
          options: { presets: ["@babel/preset-env", "@babel/preset-react"] }
        }
      }
    ]
  },
  // The standalone demo uses poui's CSS. Rails has its own poui stylesheet.
  experiments: { css: true },
  devServer: {
    host: "127.0.0.1",
    static: path.resolve(__dirname, "src")
  }
};
