import * as json5 from "#core/json5";
import PoFile from "#core/locale/po-file";
import * as yaml from "#core/yaml";

export default Super =>
    class extends ( Super || class {} ) {

        // protected
        _getJsonLoader () {
            return {
                "test": /\.json$/v,
                "loader": "@corejslib/webpack/loaders/json",
                "options": { json5 },
            };
        }

        _getYamlLoader () {
            return {
                "test": /\.yaml$/v,
                "loader": "@corejslib/webpack/loaders/yaml",
                "options": { yaml },
            };
        }

        _getPoLoader () {
            return {
                "test": /\.po$/v,
                "loader": "@corejslib/webpack/loaders/po",
                "options": { PoFile },
            };
        }
    };
