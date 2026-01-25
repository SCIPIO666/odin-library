import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  mode: 'development',
  entry: './src/js/app/main.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html', 
    }),
  ],
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader', 
          options: { presets: ['@babel/preset-env'] }
        }
      },
      {
        test: /\.css$/i, // THIS HANDLES THE CSS ERROR
        use: ["style-loader", "css-loader"],
      },
    ]
  },
  devServer: {
    static: './dist',
    hot: true,
    watchFiles: ['./src/**/*.html'],
  },
};