import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "#core/ajv";
import { readConfig } from "#core/config";
import DigitalSize from "#core/digital-size";
import env from "#core/env";
import { pathExists } from "#core/fs";
import mixins from "#core/mixins";
import { mergeObjects } from "#core/utils";
import Chunks from "./component/chunks.js";
import Loaders from "./component/loaders.js";
import Minifiers from "./component/minifiers.js";
import Plugins from "./component/plugins.js";
import Rules from "./component/rules.js";

const DEFAULT_CONFIG_DIR = path.dirname( fileURLToPath( import.meta.resolve( "#resources/config.yaml" ) ) ),
    DEFAULT_CONFIG_SCHEMA = new Ajv().addSchema(
        await readConfig( "#resources/schemas/config.schema.yaml", {
            "resolve": import.meta.url,
        } )
    ),

    // directory of the emitted assets, relative to the output path
    ASSETS_PATH = "assets";

export default class WebpackComponent extends mixins( Chunks, Loaders, Minifiers, Plugins, Rules ) {
    #webpack;
    #name;
    #path;
    #buildVersion;
    #sharedPreprocessorDirectives;
    #sharedPreprocessorParams;
    #sharedResolveAlias;
    #preprocessorDirectives = {};
    #preprocessorParams = {};
    #env;
    #appEnv;
    #webpackConfig;

    constructor ( webpack, name, componentPath, { buildVersion, sharedPreprocessorDirectives, sharedPreprocessorParams, sharedResolveAlias } = {} ) {
        super();

        this.#webpack = webpack;
        this.#name = name;
        this.#path = componentPath;
        this.#buildVersion = buildVersion;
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

    get env () {
        return this.#env;
    }

    get appEnv () {
        return this.#appEnv;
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

    get isDevServer () {
        return this.#webpack.isDevServer;
    }

    get isCordova () {
        return this.#webpack.isCordova;
    }

    get context () {
        return this.#webpack.context;
    }

    get outputPath () {
        return this.#webpack.outputPath;
    }

    get assetsPath () {
        return ASSETS_PATH;
    }

    get preprocessorDirectives () {
        return this.#preprocessorDirectives;
    }

    get preprocessorParams () {
        return this.#preprocessorParams;
    }

    get webpackCacheOptions () {
        return {
            "type": "filesystem",
            "name": path.join( this.#webpack.buildTag, this.name ),
            "compression": "brotli",
            "maxMemoryGenerations": 1,
        };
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

    // public
    async init () {
        console.log( `Validating config for the "${ this.name }" component` );

        await this.#loadConfig();

        return this._init();
    }

    async buildWebpackConfig () {
        if ( this.#webpackConfig ) return;

        this.#appEnv = {
            ...this.#env.env,
            "NODE_ENV": this.mode,
            "WEBPACK_BUILD_DEVSERVER": this.isDevServer
                ? "true"
                : "",
            "WEBPACK_BUILD_CORDOVA": this.isCordova
                ? "true"
                : "",
            "BUILD_VERSION": this.#buildVersion,
        };

        const config = await this._buildWebpackConfig();

        // patch name
        config.name = this.name;

        // patch stats
        config.stats = "none";

        // patch performance
        if ( config.performance !== false ) {
            config.performance = {
                ...config.performance,
                "maxEntrypointSize": new DigitalSize( this.#env.build.maxEntrypointSize ).bytes,
                "maxAssetSize": new DigitalSize( this.#env.build.maxAssetSize ).bytes,
            };
        }

        this.#webpackConfig = config;
    }

    // protected
    async _init () {}

    _validateEnv ( env ) {}

    async _buildWebpackConfig () {
        throw new Error( 'Webpack component "_buildWebpackConfig" method is not implemented' );
    }

    // private
    async #loadConfig () {
        const userEnv = this.#webpack.env,
            locations = [];

        for ( let target = this.constructor; target !== Function.prototype; target = Object.getPrototypeOf( target ) ) {
            if ( Object.hasOwn( target, "location" ) ) {
                locations.unshift( target.location );
            }
        }

        locations.unshift( DEFAULT_CONFIG_DIR );

        let config = {};

        for ( const location of locations ) {
            const configPath = path.join( location, "config.yaml" );

            if ( !( await pathExists( configPath ) ) ) continue;

            const locationConfig = await readConfig( configPath );

            locationConfig.devServer ??= {};
            locationConfig.env ??= {};
            locationConfig.build ??= {};
            locationConfig.config ??= {};

            config = mergeObjects( {}, config, locationConfig );
        }

        userEnv.devServer = mergeObjects( {}, config.devServer, userEnv.devServer );

        config.env = mergeObjects( {}, config.env, userEnv.env );
        config.build = mergeObjects( {}, config.build, userEnv.build );
        config.config = mergeObjects( {}, config.config, userEnv.config );

        // add APP_ variables from process.env
        config.env = env.mergeEnv( process.env, {
            "prefix": "APP_",
            "target": config.env,
            "overwrite": true,
            "inteerpolate": true,
        } );

        this.#env = config;

        try {
            let errors;

            errors = this.#validateConfig( this.#env, DEFAULT_CONFIG_SCHEMA );
            if ( errors ) throw errors;

            for ( const location of locations ) {

                // validate env schema
                const schemaPath = path.join( location, "config.schema.yaml" );

                if ( !( await pathExists( schemaPath ) ) ) continue;

                const configSchema = new Ajv( {
                    "coerceTypes": false,
                } ).addSchema( await readConfig( schemaPath ) );

                errors = this.#validateConfig( this.#env, configSchema );
                if ( errors ) throw errors;
            }

            errors = this._validateEnv( this.#env );
            if ( errors ) throw errors;
        }
        catch ( e ) {
            console.log( `Config validation for the "${ this.name }" component failed, see errors below:\n${ e }` );

            process.exit( 1 );
        }

        console.log( `Config validation for the "${ this.name }" component completed: OK` );
    }

    #validateConfig ( config, schema ) {

        // validate devServer
        if ( schema.getSchema( "devServer" ) && !schema.validate( "devServer", config.devServer ) ) {
            return schema.errors;
        }

        // validate env
        if ( schema.getSchema( "env" ) && !schema.validate( "env", config.env ) ) {
            return schema.errors;
        }

        // validate build
        if ( schema.getSchema( "build" ) && !schema.validate( "build", config.build ) ) {
            return schema.errors;
        }

        // validate config
        if ( schema.getSchema( "config" ) && !schema.validate( "config", config.config ) ) {
            return schema.errors;
        }
    }
}
