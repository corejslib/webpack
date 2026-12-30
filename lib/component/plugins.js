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
                "process.env": JSON.stringify( this.appEnv ),
                "process._APP_CONFIG_PLACEHOLDER": JSON.stringify( this.env.config ),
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
                "templateParameters": {
                    "env": this.appEnv,
                    "build": this.env.build,
                    "config": this.env.config,
                },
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
