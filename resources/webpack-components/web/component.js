import WebpackComponent from "#lib/component";

export default class extends WebpackComponent {

    // static
    static get location () {
        return import.meta.dirname;
    }

    // properties
    get isEnabled () {
        return super.isEnabled;
    }

    // protected
    _buildWebpackConfig () {
        return {

            // "target": "web", "browserslist",
            "mode": this.mode,
            "context": this.context,
            "devtool": this.isDevelopment
                ? "eval-source-map"
                : undefined,
            "experiments": {
                "asyncWebAssembly": true,
                "layers": true,
            },
            "cache": this.webpackCacheOptions,

            "entry": {
                "app": "@",
            },

            "output": {
                "path": this.outputPath,
                "publicPath": "/",
                "filename": `${ this.assetsPath }/js/[name].[contenthash].js`,
                "chunkFilename": `${ this.assetsPath }/js/[name].[contenthash].js`,
                "hashDigestLength": 8,
                "environment": {
                    "asyncFunction": true,
                },
            },

            "resolve": {
                "alias": this.webpackResolveAlias,

                // required by froala, can be replaced with crypto-browserify
                "fallback": {
                    "crypto": false,
                },

                "extensions": [ ".js", ".mjs", ".cjs", ".json", ".yaml", ".po", ".wasm", ".jsx" ],

                "modules": this.webpackResolveModules,
            },

            "resolveLoader": { "modules": this.webpackResolveLoaderModules },

            "optimization": {
                "splitChunks": {
                    "cacheGroups": {
                        "vendors": {
                            "name": "vendors",
                            "test": /[\/\\]node_modules[\/\\]/v,
                            "priority": -10,
                            "chunks": "initial",
                        },
                        "corejslib": {
                            "name": "corejslib",
                            "test": /[\/\\]node_modules[\/\\]@corejslib[\/\\]/v,
                            "priority": -9,
                            "chunks": "initial",
                        },
                        "firebase": {
                            "name": "firebase",
                            "test": /@firebase[\/\\]/v,
                            "priority": -9,
                            "chunks": "all",
                        },
                        "common": {
                            "name": "common",
                            "minChunks": 2,
                            "priority": -20,
                            "chunks": "initial",
                            "reuseExistingChunk": true,
                        },
                    },
                },

                "minimizer": [

                    //
                    this._getTerserPlugin(),
                    this._getCssMinimizerPlugin(),
                ],
                "runtimeChunk": true,
            },

            "module": {
                "rules": [

                    // web-worker
                    this._getWebWorkerLoaders(),

                    // javascript
                    this._getJavascriptLoaders(),

                    // css
                    this._getCssLoaders(),

                    // images
                    this._getImagesLoaders(),

                    // media
                    this._getMediaLoaders(),

                    // fonts
                    this._getFontsLoaders(),

                    // .po
                    this._getPoLoaders(),

                    // .json
                    this._getJsonLoaders(),

                    // .yaml
                    this._getYamlLoaders(),
                ],
            },

            "plugins": [

                //
                this._getMiniCssExtractPlugin(),
                this._getDefinePlugin(),
                this._getHtmlPlugin(),
                this._getCopyPlugin(),
            ],
        };
    }
}
