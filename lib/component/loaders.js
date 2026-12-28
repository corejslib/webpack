import { createConfig } from "@corejslib/babel";

export default Super =>
    class extends ( Super || class {} ) {

        // protected
        _getBabelLoader () {
            return {
                "loader": "babel-loader",
                "options": this._getBabelLoaderOptions(),
            };
        }

        _getBabelLoaderOptions () {
            return createConfig( {
                "polyfill": true,
            } );
        }

        _getPreprocessorLoader () {
            return {
                "loader": "webpack-preprocessor-loader",
                "options": this._getPreprocessorLoaderOptions(),
            };
        }

        _getPreprocessorLoaderOptions () {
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
    };
