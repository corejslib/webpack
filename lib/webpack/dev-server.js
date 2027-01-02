import crypto from "node:crypto";
import fs from "node:fs";
import net from "node:net";
import stream from "node:stream";
import tls from "node:tls";
import WebpackDevServer from "webpack-dev-server";
import * as certificates from "#core/certificates";
import { pathExists } from "#core/fs";
import GlobPatterns from "#core/glob/patterns";
import { mergeObjects } from "#core/utils";

const websocketPath = "/webpack-dev-server",
    domainRegExp = /^(?:[\da-z](?:[\-\da-z]*[\da-z])?\.)*[\da-z](?:[\-\da-z]*[\da-z])?$/iv,
    subjectAltNameRegExp = /(?:^|, )DNS:(?<domain>[^,]+)/gv,
    defaultOptions = {
        "server": {
            "type": "https",
            "options": {
                "cert": null,
                "key": null,
                "dhparam": null,
            },
        },
        "host": "0.0.0.0",
        "port": 443,
        "allowedHosts": "all",
        "allowedOrigins": "all",
        "hot": true,
        "compress": false,
        "historyApiFallback": false,
        "setupExitSignals": true,
        "client": {
            "logging": "none",
            "progress": true,
            "overlay": {
                "errors": true,
                "warnings": false,
                "runtimeErrors": true,
            },
            "webSocketURL": `auto://0.0.0.0:0${ websocketPath }`,
        },
        "headers": {
            "Service-Worker-Allowed": "/",
        },
        "webSocketServer": {
            "type": "ws",
            "options": {
                "path": websocketPath,
            },
        },
    };

export default class DevServer {
    #webpack;
    #options;
    #backendUrl;
    #httpUrl;
    #httpsUrl;
    #httpsDomainUrl;
    #httpsDomain;

    constructor ( webpack ) {
        this.#webpack = webpack;
    }

    // proporties
    get httpUrl () {
        this.#httpUrl ??= new URL( `http://${ this.#options.host }:${ this.#webpack.env.devServer.httpPort }/` ).href;

        return this.#httpUrl;
    }

    get httpsUrl () {
        this.#httpsUrl ??= new URL( `https://${ this.#options.host }:${ this.#options.port }/` ).href;

        return this.#httpsUrl;
    }

    get httpsDomainUrl () {
        if ( this.#httpsDomainUrl === undefined ) {
            this.#httpsDomainUrl = null;

            if ( this.#httpsDomain ) {
                this.#httpsDomainUrl = new URL( `https://${ this.#httpsDomain }:${ this.#options.port }/` ).href;
            }
        }

        return this.#httpsDomainUrl;
    }

    get backendUrl () {
        return this.#backendUrl;
    }

    // public
    async start ( compiler ) {
        const options = this.#webpack.env.devServer;

        this.#options = mergeObjects( {}, defaultOptions, {
            "host": options.listen || "0.0.0.0",
            "port": options.httpsPort ?? 443,
            "client": {
                "overlay": {
                    "runtimeErrors": !this.#webpack.isProduction,
                },
            },
            "historyApiFallback": options.historyApiFallback == null
                ? undefined
                : options.historyApiFallback,
        } );

        // proxy
        if ( options.backendUrl ) {
            this.#backendUrl = new URL( options.backendUrl ).href;

            const historyApiFallback = this.#options.historyApiFallback,
                historyApiBypassPatterns = new GlobPatterns( {
                    "patterns": options.historyApiBypassPatterns,
                } );

            // add backend proxy
            this.#options.proxy = [
                {
                    "target": this.#backendUrl,
                    "changeOrigin": true,
                    "ws": true,
                    "secure": false, // do not verify TLS certificate
                    context ( pathname, req ) {
                        if ( historyApiFallback && req.method === "GET" && req.headers.accept?.includes( "text/html" ) ) {
                            if ( historyApiBypassPatterns.test( pathname ) ) {
                                return true;
                            }
                            else {
                                return false;
                            }
                        }
                        else {
                            return true;
                        }
                    },
                },
            ];
        }

        // add tls certificate
        if ( options.certificate && options.privateKey ) {
            if ( !( await pathExists( options.certificate ) ) ) {
                throw new Error( "Certificate file is not exists" );
            }

            if ( !( await pathExists( options.privateKey ) ) ) {
                throw new Error( "Private key file is not exists" );
            }

            this.#httpsDomain = await this.#getCertificateDomain( options.certificate );
            this.#options.server.options.cert = options.certificate;
            this.#options.server.options.key = options.privateKey;
        }
        else {
            this.#httpsDomain = certificates.localDomain;
            this.#options.server.options.cert = certificates.localCertificatePath;
            this.#options.server.options.key = certificates.localPrivateKeyPath;
            this.#options.server.options.dhparam = certificates.dhParamsPath;
        }

        // start https server
        const httpsServer = new WebpackDevServer( this.#options, compiler );
        await httpsServer.start();

        // start http proxy
        await this.#startHttpProxy();
    }

    // private
    async #getCertificateDomain ( certificatePath ) {
        const certificate = new crypto.X509Certificate( await fs.promises.readFile( certificatePath ) ),
            commonNames = [ certificate.toLegacyObject().subject?.CN ?? [] ].flat(),
            altNames = Array.from( certificate.subjectAltName?.matchAll( subjectAltNameRegExp ) ?? [], match => match.groups.domain );

        // wildcard names are skipped, because they can not be used in url
        return [ ...commonNames, ...altNames ].find( name => domainRegExp.test( name ) ) ?? null;
    }

    #startHttpProxy () {
        const server = new net.Server();

        server.on( "connection", async localSocket => {
            const remoteSocket = await this.#proxyConnect();

            if ( !remoteSocket ) return localSocket.destroy();

            stream.pipeline( localSocket, remoteSocket, () => {} );
            stream.pipeline( remoteSocket, localSocket, () => {} );
        } );

        // listen
        return new Promise( resolve => {
            server.listen( this.#webpack.env.devServer.httpPort, this.#options.host, resolve );
        } );
    }

    async #proxyConnect () {
        return new Promise( resolve => {
            const socket = tls.connect( {
                "host": this.#options.host,
                "port": this.#options.port,
                "rejectUnauthorized": false,
            } );

            socket.once( "error", e => resolve );

            socket.once( "secureConnect", () => {
                socket.off( "error", resolve );

                socket.once( "error", e => {} );

                resolve( socket );
            } );
        } );
    }
}
