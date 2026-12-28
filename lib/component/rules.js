import MiniCssExtractPlugin from "mini-css-extract-plugin";
import * as json5 from "#core/json5";
import PoFile from "#core/locale/po-file";
import * as yaml from "#core/yaml";

export default Super =>
    class extends ( Super || class {} ) {

        // protected
        _getWebWorkerRule () {
            return {
                "test": /\.worker\.[cm]?js$/v,
                "type": "asset/resource",
                "generator": {
                    "filename": "[name].[hash][ext][query]",
                },
            };
        }

        _getJavascriptRule () {
            return {
                "test": /\.[cm]?jsx?$/v,
                "exclude": /\.worker\.[cm]?js$/v,
                "resolve": {
                    "fullySpecified": false,
                },
                "use": [
                    {
                        "loader": "babel-loader",
                        "options": this.webpackBabelOptions,
                    },
                    {
                        "loader": "webpack-preprocessor-loader",
                        "options": this.webpackPreprocessorOptions,
                    },
                ],
            };
        }

        _getCssRule () {
            return {
                "test": /\.css$/v,
                "use": [
                    {
                        "loader": MiniCssExtractPlugin.loader,
                        "options": {
                            "esModule": false,
                        },
                    },
                    {
                        "loader": "css-loader",
                        "options": {
                            "sourceMap": false,
                            "importLoaders": 2,
                        },
                    },
                    {
                        "loader": "postcss-loader",
                        "options": {
                            "sourceMap": false,
                            "postcssOptions": {
                                "plugins": {
                                    "cssnano": {
                                        "preset": [ "default", { "normalizeWhitespace": false } ],
                                    },
                                },
                            },
                        },
                    },
                ],
            };
        }

        _getFontsRule () {
            return {
                "test": /\.(woff2?|eot|ttf|otf)(\?.*)?$/iv,
                "type": "asset/resource",
                "generator": {
                    "filename": `${ this.assetsPath }/fonts/[name].[hash][ext][query]`,
                },
            };
        }

        _getMediaRule () {
            return {
                "test": /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/v,
                "type": "asset/resource",
                "generator": {
                    "filename": `${ this.assetsPath }/media/[name].[hash][ext][query]`,
                },
            };
        }

        _getImagesRule () {
            return {
                "test": /\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/v,
                "type": "asset/resource",
                "generator": {
                    "filename": `${ this.assetsPath }/images/[name].[hash][ext][query]`,
                },
            };
        }

        _getJsonRule () {
            return {
                "test": /\.json$/v,
                "loader": "@corejslib/webpack/loaders/json",
                "options": { json5 },
            };
        }

        _getYamlRule () {
            return {
                "test": /\.yaml$/v,
                "loader": "@corejslib/webpack/loaders/yaml",
                "options": { yaml },
            };
        }

        _getPoRule () {
            return {
                "test": /\.po$/v,
                "loader": "@corejslib/webpack/loaders/po",
                "options": { PoFile },
            };
        }
    };
