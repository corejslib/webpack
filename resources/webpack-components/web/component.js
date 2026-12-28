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
                    "cacheGroups": this._getChunks(),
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
                    this._getWebWorkerRule(),

                    // javascript
                    this._getJavascriptRule(),

                    // css
                    this._getCssRule(),

                    // images
                    this._getImagesRule(),

                    // media
                    this._getMediaRule(),

                    // fonts
                    this._getFontsRule(),

                    // .po
                    this._getPoRule(),

                    // .json
                    this._getJsonRule(),

                    // .yaml
                    this._getYamlRule(),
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
