export default Super =>
    class extends ( Super || class {} ) {

        // protected
        _getChunks () {
            return {
                "common": {
                    "name": "common",
                    "minChunks": 2,
                    "priority": -20,
                    "chunks": "initial",
                    "reuseExistingChunk": true,
                },
                "vendors": {
                    "name": "vendors",
                    "test": /[\/\\]node_modules[\/\\]/v,
                    "priority": -10,
                    "chunks": "initial",
                },
                "corejslib": {
                    "name": "corejslib",
                    "test": /[\/\\]node_modules[\/\\]@corejslib[\/\\]/v,
                    "priority": -9,
                    "chunks": "initial",
                },
                "firebase": {
                    "name": "firebase",
                    "test": /@firebase[\/\\]/v,
                    "priority": -9,
                    "chunks": "all",
                },
                "froala-editor": {
                    "name": "froala-editor",
                    "test": /froala-editor[\/\\]/v,
                    "priority": -9,
                    "chunks": "all",
                },
                "amcharts5": {
                    "name": "amcharts5",
                    "test": /@amcharts[\/\\]amcharts5[\/\\]/v,
                    "priority": -9,
                    "chunks": "all",
                },
                "pdfjs": {
                    "name": "pdfjs",
                    "test": /pdfjs-dist[\/\\]/v,
                    "priority": -9,
                    "chunks": "all",
                },
                "fontawesome": {
                    "name": "fontawesome",
                    "test": /@fortawesome[\/\\]/v,
                    "priority": -9,
                    "chunks": "all",
                },
            };
        }
    };
