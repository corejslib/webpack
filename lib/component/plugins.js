import CopyPlugin from "copy-webpack-plugin";
import HtmlPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import webpack from "webpack";

export default Super =>
    class extends ( Super || class {} ) {

        // protected
        _getDefinePlugin () {
            return new webpack.DefinePlugin( this._getDefinePluginOptions() );
        }

        _getDefinePluginOptions () {
            return {
                "process.env": this.webpackProcessEnv,
                "process._APP_CONFIG_PLACEHOLDER": this.webpackAppConfig,
            };
        }

        _getMiniCssExtractPlugin () {
            return new MiniCssExtractPlugin( this._getMiniCssExtractPluginOptions() );
        }

        _getMiniCssExtractPluginOptions () {
            return {
                "filename": `${ this.assetsPath }/css/[name].[contenthash].css`,
                "chunkFilename": `${ this.assetsPath }/css/[name].[contenthash].css`,
            };
        }

        _getHtmlPlugin () {
            return new HtmlPlugin( this._getHtmlPluginOptions() );
        }

        _getHtmlPluginOptions () {
            return {
                "scriptLoading": "defer",
                "template": "public/index.html",
                "templateParameters": this.webpackTemplateParams,
            };
        }

        _getCopyPlugin () {
            return new CopyPlugin( this._getCopyPluginOptions() );
        }

        _getCopyPluginOptions () {
            return {
                "patterns": [
                    {
                        "from": "public",
                        "globOptions": {
                            "ignore": [ "**/index.html" ],
                        },
                    },
                ],
            };
        }
    };
