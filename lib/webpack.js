import "#core/result";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import webpack from "webpack";
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import ansi from "#core/ansi";
import env from "#core/env";
import { BULLET } from "#core/unicode";
import { mergeObjects } from "#core/utils";
import NodeProtocolWebpackPlugin from "#lib/plugins/node-protocol";
import WebpackDevServer from "#lib/webpack/dev-server";

const BUNDLE_ANALYZER_OPTIONS = {
        "analyzerMode": "static",
        "openAnalyzer": false,
        "logLevel": "warn",
    },
    CACHE_VERSION_FILES = [ "browserslist", ".browserslistrc", "package.json", "package-lock.json" ];

export default class WebpackRunner {
    #env;
    #mode;
    #command;
    #isDevServer;
    #isCordova;
    #useAnalyzer;
    #useCache;
    #clearCache;
    #buildTag;
    #components;
    #webpackConfigs;
    #context;
    #outputPath;
    #webpackDevServer;

    constructor ( command, { mode, configName, context, useAnalyzer, useCache, clearCache, buildCordova, listen, httpsPort, httpPort, backendUrl } = {} ) {
        this.#command = command;
        this.#context = context || process.cwd();
        this.#useAnalyzer = !!useAnalyzer;
        this.#useCache = !!useCache;
        this.#clearCache = !!clearCache;

        this.#env = env.loadEnvSync( {
            "location": this.context,
            "mode": this.mode,
            "name": configName,
            "mergeEnv": false,
        } );

        if ( listen ) this.#env.devServer.listen = listen;
        if ( httpPort != null ) this.#env.devServer.httpPort = httpPort;
        if ( httpsPort != null ) this.#env.devServer.httpsPort = httpsPort;
        if ( backendUrl ) this.#env.devServer.backendUrl = backendUrl;

        // mode
        if ( this.#command === "dev" ) {
            this.#mode = mode ?? "development";

            this.#isDevServer = true;

            this.#webpackDevServer = new WebpackDevServer( this );
        }
        else {
            this.#mode = mode ?? "production";

            this.#isDevServer = false;
        }

        // cordova
        if ( buildCordova ) {
            this.#isCordova = true;
        }
        else {
            this.#isCordova = false;
        }
    }

    // static
    static buildConfig ( configUrl ) {
        return async ( env, options ) => {
            const webpack = new this( "config", {
                ...options,
                "context": path.dirname( url.fileURLToPath( configUrl ) ),
            } );

            return webpack.run();
        };
    }

    // properties
    get env () {
        return this.#env;
    }

    get mode () {
        return this.#mode;
    }

    get isDevelopment () {
        return this.mode === "development";
    }

    get isProduction () {
        return !this.isDevelopment;
    }

    get isCordova () {
        return this.#isCordova;
    }

    get isDevServer () {
        return this.#isDevServer;
    }

    get context () {
        return this.#context;
    }

    get outputPath () {
        this.#outputPath ??= path.join( this.context, this.isCordova
            ? "cordova/www"
            : "www" );

        return this.#outputPath;
    }

    get buildTargets () {
        return `${ ansi.ok( ` ${ this.mode.toUpperCase() } ` ) }${ this.isCordova
            ? `, ${ ansi.ok( " CORDOVA " ) }`
            : "" }`;
    }

    get buildTag () {
        this.#buildTag ??= [ this.#command, this.mode, this.isCordova
            ? "cordova"
            : null ].filter( tag => tag ).join( "." );

        return this.#buildTag;
    }

    // public
    async run () {
        const webpackConfigs = await this.#buildWebpackConfigs();

        if ( this.#command === "config" ) {
            return webpackConfigs;
        }

        console.log();

        this.#printCompilationStart();

        // run
        if ( this.#command === "dev" ) {
            this.#runDevServer( webpackConfigs );
        }
        else if ( this.#command === "build" ) {
            const res = await this.#runBuild( webpackConfigs );

            process.exit( res.ok
                ? 0
                : 1 );
        }
        else if ( this.#command === "dump" ) {
            await this.#runDump( webpackConfigs );

            process.exit( 0 );
        }
    }

    // private
    // XXX cache
    async #buildWebpackConfigs () {
        if ( !this.#webpackConfigs ) {
            this.#components = [];
            this.#webpackConfigs = [];

            const buildVersion = await env.getBuildVersion( this.context ),
                sharedPreprocessorDirectives = {},
                sharedPreprocessorParams = {},
                sharedResolveAlias = {};

            // load webpack components
            for ( const dirent of await fs.promises.readdir( path.join( this.context, "resources/webpack-components" ), { "withFileTypes": true } ) ) {
                if ( !dirent.isDirectory() ) continue;

                const componentPath = path.join( this.context, "resources/webpack-components", dirent.name, "component.js" ),
                    { "default": Component } = await import( url.pathToFileURL( componentPath ) ),
                    component = new Component( this, dirent.name, componentPath, {
                        buildVersion,
                        sharedPreprocessorDirectives,
                        sharedPreprocessorParams,
                        sharedResolveAlias,
                    } );

                await component.init();

                if ( !component.isEnabled ) continue;

                this.#components.push( component );
            }

            this.#env.devServer = mergeObjects( {}, ...this.#components.map( component => component.env.devServer ?? {} ), this.#env.devServer ?? {} );

            // build webpack config
            for ( const component of this.#components ) {

                // generate webpack configs
                await component.buildWebpackConfig();

                const config = component.webpackConfig;

                if ( config.target !== "node" ) {
                    config.plugins.push( new NodeProtocolWebpackPlugin() );
                }

                // inject webpack bundle analyzer
                if ( this.#useAnalyzer ) {
                    config.plugins.push(
                        new BundleAnalyzerPlugin( {
                            ...BUNDLE_ANALYZER_OPTIONS,
                            "reportFilename": `report.${ component.name }.${ this.buildTag }.html`,
                            "reportTitle": `${ component.name } [${ this.mode }] ${ Temporal.Now.instant().toString() }`,
                        } )
                    );
                }

                // create dependencies
                for ( const dependency of this.#components ) {
                    if ( !dependency.isEnabled ) continue;

                    if ( dependency.buildLevel <= component.buildLevel ) continue;

                    config.dependencies ||= [];

                    config.dependencies.push( dependency.name );
                }

                // patch cache
                if ( !this.#useCache ) {
                    config.cache = false;
                }
                else {
                    config.cache = {
                        ...config.cache,
                        "version": this.#getCacheVersion( config ),
                        "buildDependencies": {},
                    };

                    // clear cache
                    if ( this.#clearCache ) {
                        const cacheDirectory = config.cache.cacheDirectory || "node_modules/.cache/webpack",
                            name = config.cache.name || `${ config.name }-${ config.mode }`,
                            cacheLocation = config.cache.cacheLocation || path.resolve( cacheDirectory, name );

                        fs.rmSync( cacheLocation, {
                            "force": true,
                            "recursive": true,
                        } );
                    }

                    // XXX this disables cache, when package deps are linked
                    // XXX https://github.com/webpack/webpack/discussions/17176
                    config.cache.buildDependencies._configs = this.#components.map( component => component.path );
                }

                this.#webpackConfigs.push( config );
            }
        }

        return this.#webpackConfigs;
    }

    #getCacheVersion ( config ) {
        const hash = crypto.createHash( "SHA3-512" ),
            data = [ this.#env, config.cache?.version, config.module?.rules ];

        hash.update(
            JSON.stringify( data, ( key, value ) => {
                return value instanceof RegExp || typeof value === "function"
                    ? String( value )
                    : value;
            } )
        );

        for ( const file of CACHE_VERSION_FILES ) {
            const filePath = path.join( this.context, file );

            if ( fs.existsSync( filePath ) ) hash.update( fs.readFileSync( filePath ) );
        }

        return hash.digest( "hex" );
    }

    async #runDevServer ( webpackConfigs ) {
        const plugin = {
            "apply": compiler => {
                compiler.hooks.compile.tap( "run", () => {
                    console.clear();

                    this.#printCompilationStart();
                } );
            },
        };

        // patch config
        for ( const config of webpackConfigs ) {

            // supress webpack-dev-server logging
            config.infrastructureLogging ??= {};
            config.infrastructureLogging.level = "none";

            config.plugins.push( plugin );
        }

        const compiler = webpack( webpackConfigs );

        compiler.hooks.done.tap( "run", stats => {
            console.clear();

            // error
            if ( stats.hasErrors() ) {
                console.log( stats.toString( { "preset": "errors-warnings", "colors": true } ) );

                this.#printCompilationReport( true );
            }

            // ok
            else {
                console.log( stats.toString( { "preset": "summary", "colors": true } ) );

                this.#printCompilationReport();
            }
        } );

        // start dev. server
        await this.#webpackDevServer.start( compiler );
    }

    async #runBuild ( webpackConfigs ) {

        // cleanup output directory
        this.#cleanOutputPath();

        return new Promise( resolve => {
            const compiler = webpack( webpackConfigs );

            compiler.run( ( error, stats ) => {
                const res = error || stats.hasErrors()
                    ? result( 500 )
                    : result( 200 );

                compiler.close( closeError => {
                    console.log( "\n" );

                    if ( error ) {
                        console.log( error.message );
                    }
                    else {
                        console.log( stats.toString( { "preset": "normal", "colors": true } ) );
                    }

                    this.#printCompilationReport( !res.ok );

                    resolve( res );
                } );
            } );
        } );
    }

    async #runDump ( webpackConfigs ) {
        console.log( JSON.stringify( webpackConfigs, null, 4 ) );
    }

    #printCompilationStart () {
        console.log( ansi.hl( BULLET + " Building for: " ) + ansi.rapidBlink( this.buildTargets + " ... " ) );
    }

    #printCompilationReport ( error ) {
        console.log();

        const info = [];

        // devserver info
        if ( this.#command === "dev" ) {
            info.push(

                //
                `Webpack dev. server listening at: ${ ansi.link( this.#webpackDevServer.httpUrl ) }`,
                `Webpack dev. server listening at: ${ ansi.link( this.#webpackDevServer.httpsUrl ) }`
            );

            if ( this.#webpackDevServer.httpsDomainUrl ) {
                info.push( `Webpack dev. server listening at: ${ ansi.link( this.#webpackDevServer.httpsDomainUrl ) }` );
            }

            if ( this.#webpackDevServer.backendUrl ) {
                info.push( `\nWebpack dev. server proxies requests to: ${ ansi.link( this.#webpackDevServer.backendUrl ) }` );
            }
        }

        // bundle analyzer info
        if ( !error && this.#useAnalyzer ) {
            info.push( "Webpack bundle analyzer reports were created in the output directory" );
        }

        // print info
        if ( info.length ) console.log( info.join( "\n" ), "\n" );

        // error
        if ( error ) {
            console.log( ansi.hl( BULLET + " Build targets: " ) + this.buildTargets + ", " + ansi.hl( "build status: " ) + ansi.error( " FAIL " ) );
        }

        // ok
        else {
            console.log( ansi.hl( BULLET + " Build targets: " ) + this.buildTargets + ", " + ansi.hl( "build status: " ) + ansi.ok( " SUCCESS " ) );
        }
    }

    #cleanOutputPath () {
        fs.rmSync( this.outputPath, { "force": true, "recursive": true } );
    }
}
