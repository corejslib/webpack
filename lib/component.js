import fs from "node:fs";
import path from "node:path";
import { createConfig } from "@corejslib/babel";
import CopyPlugin from "copy-webpack-plugin";
import CssMinimizerPlugin from "css-minimizer-webpack-plugin";
import HtmlPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import TerserPlugin from "terser-webpack-plugin";
import webpack from "webpack";
import Ajv from "#core/ajv";
import { readConfigSync } from "#core/config";
import { mergeObjects } from "#core/utils";

// directory of the emitted assets, relative to the output path
const ASSETS_PATH = "assets",

    // size limits are in bytes of uncompressed files, gzip makes them about 3 times smaller
    // total size of the files required to start an entrypoint
    MAX_ENTRYPOINT_SIZE = 750_000,

    // size of a single emitted asset
    MAX_ASSET_SIZE = 500_000;

export default class WebpackComponent {
    #webpack;
    #name;
    #path;
    #webpackProcessEnv;
    #webpackAppConfig;
    #webpackTemplateParams;
    #sharedPreprocessorDirectives;
    #sharedPreprocessorParams;
    #sharedResolveAlias;
    #preprocessorDirectives = {};
    #preprocessorParams = {};
    #webpackConfig;

    constructor ( webpack, name, componentPath, { sharedPreprocessorDirectives, sharedPreprocessorParams, sharedResolveAlias } = {} ) {
        this.#webpack = webpack;
        this.#name = name;
        this.#path = componentPath;
        this.#sharedPreprocessorDirectives = sharedPreprocessorDirectives;
        this.#sharedPreprocessorParams = sharedPreprocessorParams;
        this.#sharedResolveAlias = sharedResolveAlias;
    }

    // static
    static get location () {
        return import.meta.dirname;
    }

    // properties
    get name () {
        return this.#name;
    }

    get path () {
        return this.#path;
    }

    get buildOptions () {
        return this.#webpack.env.build;
    }

    get appConfig () {
        return this.#webpack.env.config;
    }

    get sharedPreprocessorDirectives () {
        return this.#sharedPreprocessorDirectives;
    }

    get sharedPreprocessorParams () {
        return this.#sharedPreprocessorParams;
    }

    get sharedResolveAlias () {
        return this.#sharedResolveAlias;
    }

    get buildLevel () {
        return 0;
    }

    get isEnabled () {
        return true;
    }

    get mode () {
        return this.#webpack.mode;
    }

    get isDevelopment () {
        return this.mode === "development";
    }

    get isProduction () {
        return !this.isDevelopment;
    }

    get context () {
        return this.#webpack.context;
    }

    get outputPath () {
        return this.#webpack.outputPath;
    }

    get isDevServer () {
        return this.#webpack.isDevServer;
    }

    get isCordova () {
        return this.#webpack.isCordova;
    }

    get preprocessorDirectives () {
        return this.#preprocessorDirectives;
    }

    get preprocessorParams () {
        return this.#preprocessorParams;
    }

    get webpackProcessEnv () {
        return this.#webpackProcessEnv;
    }

    get webpackAppConfig () {
        return this.#webpackAppConfig;
    }

    get webpackTemplateParams () {
        return this.#webpackTemplateParams;
    }

    get assetsPath () {
        return ASSETS_PATH;
    }

    get maxEntrypointSize () {
        return MAX_ENTRYPOINT_SIZE;
    }

    get maxAssetSize () {
        return MAX_ASSET_SIZE;
    }

    get webpackCacheOptions () {
        return {
            "type": "filesystem",
            "name": path.join( this.#webpack.buildTag, this.name ),
            "compression": "brotli",
            "maxMemoryGenerations": 1,
        };
    }

    get webpackBabelOptions () {
        return createConfig( {
            "polyfill": true,
        } );
    }

    get webpackResolveModules () {
        return [

            //
            path.join( this.context, "node_modules" ),
        ];
    }

    get webpackResolveLoaderModules () {
        return [

            //
            path.join( this.context, "node_modules" ),
        ];
    }

    get webpackResolveAlias () {
        return {
            ...this.sharedResolveAlias,
            "@": path.join( this.context, "src" ),
        };
    }

    get webpackConfig () {
        return this.#webpackConfig;
    }

    get webpackPreprocessorOptions () {
        return {
            "debug": this.isDevelopment,
            "verbose": this.isDevelopment,
            "directives": {
                ...this.sharedPreprocessorDirectives,
                ...this.preprocessorDirectives,
            },
            "params": {
                ...this.sharedPreprocessorParams,
                ...this.preprocessorParams,
                "isProduction": this.isProduction,
                "isDevelopment": this.isDevelopment,
                "isCordova": this.isCordova,
            },
        };
    }

    get webpackCssRules () {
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

    // public
    init () {
        this._init();
    }

    loadConfig ( env ) {
        const locations = [],
            config = {};

        for ( let target = this.constructor; target !== Function.prototype; target = Object.getPrototypeOf( target ) ) {
            if ( Object.hasOwn( target, "location" ) ) {
                locations.unshift( target.location );
            }
        }

        for ( const location of locations ) {
            const configPath = path.join( location, "config.yaml" );

            if ( !fs.existsSync( configPath ) ) continue;

            const locationConfig = readConfigSync( configPath );

            if ( locationConfig.env ) mergeObjects( process.env, locationConfig.env );

            config.build = mergeObjects( {}, config.build, locationConfig.build );
            config.config = mergeObjects( {}, config.config, locationConfig.config );
        }

        env.build = mergeObjects( {}, config.build, env.build );
        env.config = mergeObjects( {}, config.config, env.config );

        for ( const location of locations ) {

            // validate env schema
            const schemaPath = path.join( location, "config.schema.yaml" );

            if ( !fs.existsSync( schemaPath ) ) continue;

            const schema = readConfigSync( schemaPath ),
                ajv = new Ajv( {
                    "coerceTypes": false,
                } ).addSchema( schema );

            // validate build
            if ( ajv.getSchema( "build" ) && !ajv.validate( "build", env.build ) ) {
                return ajv.errors;
            }

            // validate config
            if ( ajv.getSchema( "config" ) && !ajv.validate( "config", env.config ) ) {
                return ajv.errors;
            }

            // validate env
            if ( ajv.getSchema( "env" ) && !ajv.validate( "env", process.env ) ) {
                return ajv.errors;
            }
        }

        return this._validateEnv( env );
    }

    buildWebpackConfig ( { webpackProcessEnv, webpackAppConfig, webpackTemplateParams } ) {
        if ( this.#webpackConfig ) return;

        this.#webpackProcessEnv = webpackProcessEnv;
        this.#webpackAppConfig = webpackAppConfig;
        this.#webpackTemplateParams = webpackTemplateParams;

        const config = this._buildWebpackConfig();

        // patch name
        config.name = this.name;

        // patch stats
        config.stats = "none";

        // patch performance
        if ( config.performance !== false ) {
            config.performance = {
                "maxEntrypointSize": this.maxEntrypointSize,
                "maxAssetSize": this.maxAssetSize,
                ...config.performance,
            };
        }

        this.#webpackConfig = config;
    }

    // protected
    _init () {}

    _validateEnv ( env ) {}

    _buildWebpackConfig () {
        throw new Error( 'Webpack component "_buildWebpackConfig" method is not implemented' );
    }

    _getTerserPlugin () {
        return new TerserPlugin( this._getTerserPluginOptions() );
    }

    _getTerserPluginOptions () {
        return {
            "terserOptions": {

                // "compress": {
                //     "arrows": false,
                //     "collapse_vars": false,
                //     "comparisons": false,
                //     "computed_props": false,
                //     "hoist_funs": false,
                //     "hoist_props": false,
                //     "hoist_vars": false,
                //     "inline": false,
                //     "loops": false,
                //     "negate_iife": false,
                //     "properties": false,
                //     "reduce_funcs": false,
                //     "reduce_vars": false,
                //     "switches": false,
                //     "toplevel": false,
                //     "typeofs": false,
                //     "booleans": true,
                //     "if_return": true,
                //     "sequences": true,
                //     "unused": true,
                //     "conditionals": true,
                //     "dead_code": true,
                //     "evaluate": true,
                // },
                "mangle": {
                    "safari10": true,
                },
                "format": {
                    "comments": false,
                },
            },
            "parallel": true,
            "extractComments": false,
        };
    }

    _getDefinePlugin () {
        return new webpack.DefinePlugin( this._getDefinePluginOptions() );
    }

    _getCssMinimizerPlugin () {
        return new CssMinimizerPlugin( this._getCssMinimizerPluginOptions() );
    }

    _getCssMinimizerPluginOptions () {
        return {
            "parallel": true,
            "minimizerOptions": {
                "preset": [
                    "default",
                    {
                        "discardComments": {
                            "removeAll": true,
                        },
                    },
                ],
            },
        };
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
}
