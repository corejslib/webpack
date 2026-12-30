import WebpackComponent from "#lib/component";

// import webpack from "webpack";
// import CopyPlugin from "copy-webpack-plugin";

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
    async _buildWebpackConfig () {
        return {
            "target": "node", // "browserslist"
            "mode": this.mode,
            "context": this.context,
            "devtool": false,
            "experiments": {
                "asyncWebAssembly": true,
                "layers": true,
                "topLevelAwait": true,
            },
            "cache": this.webpackCacheOptions,

            "entry": {
                "main": this.context + "/bin/main.js",
            },

            "output": {
                "path": this.outputPath,
                "publicPath": "auto",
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
                // "fallback": {
                //     "crypto": false,
                // },

                "extensions": [ ".js", ".mjs", ".cjs", ".json", ".yaml", ".po", ".wasm" ],

                "modules": this.webpackResolveModules,
            },

            "resolveLoader": { "modules": this.webpackResolveLoaderModules },

            "optimization": {
                "splitChunks": {
                    "cacheGroups": this._getChunks(),
                },

                "minimizer": [ this._getTerserPlugin() ],
                "runtimeChunk": true,
            },

            "module": {
                "rules": [

                    // javascript
                    this._getJavascriptRule(),

                    // node
                    this._getNodeRule(),
                ],
            },

            "plugins": [

                // this._getDefinePlugin(),
                // this._getCopyPlugin(),
            ],
        };
    }

    _getNodeRule () {
        return {
            "test": /\.node$/v,
            "loader": "node-loader",
        };
    }
}
