// webpack.config.js

const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

// Detectar modo de producción
const isProd = process.env.NODE_ENV === "production";

module.exports = {
  // Entrada de la app
  entry: "./src/index.js",

  // Salida del bundle
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    publicPath: '/',
    clean: true,
  },

  // Reglas para procesar archivos
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/,
        use: [
          "style-loader", // Inyecta CSS en el head
          "css-loader",
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
      },
    ],
  },

  // Extensiones que Webpack resuelve automáticamente
  resolve: {
    extensions: [".js", ".jsx"],
  },

  // Plugins
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      filename: "index.html",
    }),
  ],

  // Servidor de desarrollo
  devServer: {
    static: path.resolve(__dirname, "dist"),
    port: 3000,
    open: true,
    hot: true,
    historyApiFallback: true, // Para React Router
  },

  // Modo según variable de entorno
  mode: isProd ? "production" : "development",

  // Performance
  performance: {
    hints: isProd ? "warning" : false,
  },
};

