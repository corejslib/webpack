export default Super =>
    class extends ( Super || class {} ) {

        // protected
        _getWebpackPreprocessorLoader () {
            return {
                "loader": "webpack-preprocessor-loader",
                "options": this._getWebpackPreprocessorLoaderOptions(),
            };
        }

        _getWebpackPreprocessorLoaderOptions () {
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
