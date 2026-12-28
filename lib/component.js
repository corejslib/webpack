import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "#core/ajv";
import { readConfig } from "#core/config";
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
    ASSETS_PATH = "assets",

    // size limits are in bytes of uncompressed files, gzip makes them about 3 times smaller
    // total size of the files required to start an entrypoint
    MAX_ENTRYPOINT_SIZE = 750_000,

    // size of a single emitted asset
    MAX_ASSET_SIZE = 500_000;

export default class WebpackComponent extends mixins( Chunks, Loaders, Minifiers, Plugins, Rules ) {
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
        super();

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

    get assetsPath () {
        return ASSETS_PATH;
    }

    get maxEntrypointSize () {
        return MAX_ENTRYPOINT_SIZE;
    }

    get maxAssetSize () {
        return MAX_ASSET_SIZE;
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
    init () {
        this._init();
    }

    async loadConfig ( env ) {
        console.log( `Validating config for the "${ this.name }" component` );

        if ( !this.isEnabled ) {
            console.log( `component "${ this.name }" is disabled` );

            return;
        }

        const locations = [],
            config = {};

        for ( let target = this.constructor; target !== Function.prototype; target = Object.getPrototypeOf( target ) ) {
            if ( Object.hasOwn( target, "location" ) ) {
                locations.unshift( target.location );
            }
        }

        locations.unshift( DEFAULT_CONFIG_DIR );

        for ( const location of locations ) {
            const configPath = path.join( location, "config.yaml" );

            if ( !( await pathExists( configPath ) ) ) continue;

            const locationConfig = await readConfig( configPath );

            if ( locationConfig.env ) mergeObjects( process.env, locationConfig.env );

            config.build = mergeObjects( {}, config.build, locationConfig.build );
            config.config = mergeObjects( {}, config.config, locationConfig.config );
        }

        env.build = mergeObjects( {}, config.build, env.build );
        env.config = mergeObjects( {}, config.config, env.config );

        try {
            let errors;

            errors = this.#validateConfig( env, DEFAULT_CONFIG_SCHEMA );
            if ( errors ) throw errors;

            for ( const location of locations ) {

                // validate env schema
                const schemaPath = path.join( location, "config.schema.yaml" );

                if ( !( await pathExists( schemaPath ) ) ) continue;

                const configSchema = new Ajv( {
                    "coerceTypes": false,
                } ).addSchema( await readConfig( schemaPath ) );

                errors = this.#validateConfig( env, configSchema );
                if ( errors ) throw errors;
            }

            errors = this._validateEnv( env );
            if ( errors ) throw errors;
        }
        catch ( e ) {
            console.log( `Config validation for the "${ this.name }" component failed, see errors below:\n${ e }` );

            process.exit( 1 );
        }

        console.log( `Config validation for the "${ this.name }" component completed: OK` );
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

    // private
    #validateConfig ( config, schema ) {

        // validate env
        if ( schema.getSchema( "env" ) && !schema.validate( "env", process.env ) ) {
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
