import CssMinimizerPlugin from "css-minimizer-webpack-plugin";
import TerserPlugin from "terser-webpack-plugin";

export default Super =>
    class extends ( Super || class {} ) {

        // protected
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
    };
