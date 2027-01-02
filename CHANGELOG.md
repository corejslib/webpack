# Changelog

### v1.14.0 (2027-01-02)

**New features**:

- \[MINOR] feat: add certificate domain detection (● [a3a2fa2](https://github.com/corejslib/webpack/commit/a3a2fa2); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix webpack config (● [7440e89](https://github.com/corejslib/webpack/commit/7440e89), [1f53fff](https://github.com/corejslib/webpack/commit/1f53fff); 👬 zdm)

Compare with the previous release: [v1.13.1...v1.14.0](https://github.com/corejslib/webpack/compare/v1.13.1...v1.14.0)

### v1.13.1 (2026-12-31)

**Bug fixes**:

- \[PATCH] fix: fix webpack config (● [ce9d48a](https://github.com/corejslib/webpack/commit/ce9d48a); 👬 zdm)

Compare with the previous release: [v1.13.0...v1.13.1](https://github.com/corejslib/webpack/compare/v1.13.0...v1.13.1)

### v1.13.0 (2026-12-31)

**New features**:

- \[MINOR] feat: add named environment config support (● [446cc97](https://github.com/corejslib/webpack/commit/446cc97); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix webpack config (● [0a913dc](https://github.com/corejslib/webpack/commit/0a913dc), [c6364d1](https://github.com/corejslib/webpack/commit/c6364d1), [c4f3e0c](https://github.com/corejslib/webpack/commit/c4f3e0c), [2c033b3](https://github.com/corejslib/webpack/commit/2c033b3), [956a966](https://github.com/corejslib/webpack/commit/956a966), and more...; 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: centralize webpack split chunk configuration (● [a4ff854](https://github.com/corejslib/webpack/commit/a4ff854); 👬 zdm)

Compare with the previous release: [v1.12.2...v1.13.0](https://github.com/corejslib/webpack/compare/v1.12.2...v1.13.0)

### v1.12.2 (2026-12-28)

**Code refactoring**:

- \[PATCH] refactor: extract node loader and standardize javascript loader naming (● [9e6ef82](https://github.com/corejslib/webpack/commit/9e6ef82); 👬 zdm)

- \[PATCH] refactor: reorder css loader configuration (● [474704c](https://github.com/corejslib/webpack/commit/474704c); 👬 zdm)

- \[PATCH] refactor: separate web worker loader configuration (● [a8a28f4](https://github.com/corejslib/webpack/commit/a8a28f4); 👬 zdm)

Compare with the previous release: [v1.12.1...v1.12.2](https://github.com/corejslib/webpack/compare/v1.12.1...v1.12.2)

### v1.12.1 (2026-12-28)

**Code refactoring**:

- \[PATCH] refactor: clean up webpack component plugin configuration (● [19f0b6e](https://github.com/corejslib/webpack/commit/19f0b6e); 👬 zdm)

- \[PATCH] refactor: extract CSS minimizer configuration helper (● [2f913c2](https://github.com/corejslib/webpack/commit/2f913c2); 👬 zdm)

- \[PATCH] refactor: extract html and copy plugin configuration (● [1e6ef0d](https://github.com/corejslib/webpack/commit/1e6ef0d); 👬 zdm)

- \[PATCH] refactor: extract MiniCssExtractPlugin configuration (● [a7d5696](https://github.com/corejslib/webpack/commit/a7d5696); 👬 zdm)

- \[PATCH] refactor: extract webpack loader configurations (● [aca323d](https://github.com/corejslib/webpack/commit/aca323d); 👬 zdm)

- \[PATCH] refactor: extract webpack loaders into reusable methods (● [da2d702](https://github.com/corejslib/webpack/commit/da2d702); 👬 zdm)

- \[PATCH] refactor: extract webpack plugin factories (● [849e271](https://github.com/corejslib/webpack/commit/849e271); 👬 zdm)

- \[PATCH] refactor: make DefinePlugin options method private (● [27f7089](https://github.com/corejslib/webpack/commit/27f7089); 👬 zdm)

- \[PATCH] refactor: make dev server asset writes asynchronous (● [8667540](https://github.com/corejslib/webpack/commit/8667540); 👬 zdm)

- \[PATCH] refactor: move css loader rules into the loaders mixin (● [835df9d](https://github.com/corejslib/webpack/commit/835df9d); 👬 zdm)

- \[PATCH] refactor: remove extra blank line in worker rule (● [e4dac44](https://github.com/corejslib/webpack/commit/e4dac44); 👬 zdm)

- \[PATCH] refactor: reuse shared javascript loader configuration (● [277f27e](https://github.com/corejslib/webpack/commit/277f27e); 👬 zdm)

- \[PATCH] refactor: split webpack component functionality into mixins (● [5aa5897](https://github.com/corejslib/webpack/commit/5aa5897); 👬 zdm)

Compare with the previous release: [v1.12.0...v1.12.1](https://github.com/corejslib/webpack/compare/v1.12.0...v1.12.1)

### v1.12.0 (2026-12-27)

**New features**:

- \[MINOR] feat: add corejslib webpack split chunk (● [9bbd009](https://github.com/corejslib/webpack/commit/9bbd009); 👬 zdm)

Compare with the previous release: [v1.11.0...v1.12.0](https://github.com/corejslib/webpack/compare/v1.11.0...v1.12.0)

### v1.11.0 (2026-12-27)

**New features**:

- \[MINOR] feat: add web worker asset handling (● [f4ef3b3](https://github.com/corejslib/webpack/commit/f4ef3b3); 👬 zdm)

- \[MINOR] feat: add webpack performance size limits (● [144dadf](https://github.com/corejslib/webpack/commit/144dadf); 👬 zdm)

- \[MINOR] feat: enable babel polyfill configuration (● [f8440c0](https://github.com/corejslib/webpack/commit/f8440c0); 👬 zdm)

- \[MINOR] feat: organize emitted webpack assets under assets directory (● [ede4c3f](https://github.com/corejslib/webpack/commit/ede4c3f); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: improve webpack cache versioning (● [e39b6ce](https://github.com/corejslib/webpack/commit/e39b6ce); 👬 zdm)

- \[PATCH] fix: increase css-loader importLoaders value (● [ccd165c](https://github.com/corejslib/webpack/commit/ccd165c); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: remove explicit terser compression settings (● [34059ed](https://github.com/corejslib/webpack/commit/34059ed); 👬 zdm)

Compare with the previous release: [v1.10.4...v1.11.0](https://github.com/corejslib/webpack/compare/v1.10.4...v1.11.0)

### v1.10.4 (2026-12-27)

**Code refactoring**:

- \[PATCH] refactor: use getDefinePluginOptions for webpack configs (● [508d60e](https://github.com/corejslib/webpack/commit/508d60e); 👬 zdm)

Compare with the previous release: [v1.10.3...v1.10.4](https://github.com/corejslib/webpack/compare/v1.10.3...v1.10.4)

### v1.10.3 (2026-12-27)

**Bug fixes**:

- \[PATCH] fix: correct production flag and css loader setup (● [fe5bca3](https://github.com/corejslib/webpack/commit/fe5bca3); 👬 zdm)

- \[PATCH] fix: process javascript modules consistently in the webpack loader chain (● [0862262](https://github.com/corejslib/webpack/commit/0862262); 👬 zdm)

- \[PATCH] fix: update webpack cache identity and build experiments (● [bed1f10](https://github.com/corejslib/webpack/commit/bed1f10); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: extract webpack define plugin options (● [d81114d](https://github.com/corejslib/webpack/commit/d81114d); 👬 zdm)

Compare with the previous release: [v1.10.2...v1.10.3](https://github.com/corejslib/webpack/compare/v1.10.2...v1.10.3)

### v1.10.2 (2026-12-27)

**Code refactoring**:

- \[PATCH] refactor: extract CSS webpack rule into component (● [2196214](https://github.com/corejslib/webpack/commit/2196214); 👬 zdm)

Compare with the previous release: [v1.10.1...v1.10.2](https://github.com/corejslib/webpack/compare/v1.10.1...v1.10.2)

### v1.10.1 (2026-12-26)

**Bug fixes**:

- \[PATCH] fix: change webpack public path to root-relative URL (● [0e07f16](https://github.com/corejslib/webpack/commit/0e07f16); 👬 zdm)

Compare with the previous release: [v1.10.0...v1.10.1](https://github.com/corejslib/webpack/compare/v1.10.0...v1.10.1)

### v1.10.0 (2026-12-25)

**New features**:

- \[MINOR] feat: allow all dev server origins (● [9684363](https://github.com/corejslib/webpack/commit/9684363); 👬 zdm)

Compare with the previous release: [v1.9.1...v1.10.0](https://github.com/corejslib/webpack/compare/v1.9.1...v1.10.0)

### v1.9.1 (2026-12-25)

**Bug fixes**:

- \[PATCH] fix: disable historyApiFallback by default (● [d07f7a9](https://github.com/corejslib/webpack/commit/d07f7a9); 👬 zdm)

- \[PATCH] fix: remove @resources alias (● [d8a3a5a](https://github.com/corejslib/webpack/commit/d8a3a5a); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: centralize component config loading (● [c648e14](https://github.com/corejslib/webpack/commit/c648e14); 👬 zdm)

- \[PATCH] refactor: replace var with let for errors (● [45605df](https://github.com/corejslib/webpack/commit/45605df); 👬 zdm)

Compare with the previous release: [v1.9.0...v1.9.1](https://github.com/corejslib/webpack/compare/v1.9.0...v1.9.1)

### v1.9.0 (2026-12-20)

**New features**:

- \[MINOR] feat: add configurable history api fallback (● [8ddd5b5](https://github.com/corejslib/webpack/commit/8ddd5b5); 👬 zdm)

Compare with the previous release: [v1.8.0...v1.9.0](https://github.com/corejslib/webpack/compare/v1.8.0...v1.9.0)

### v1.8.0 (2026-12-20)

**New features**:

- \[MINOR] feat: support history api bypass patterns (● [35a0a22](https://github.com/corejslib/webpack/commit/35a0a22); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: capture history API fallback option for proxy context (● [1f0e268](https://github.com/corejslib/webpack/commit/1f0e268); 👬 zdm)

- \[PATCH] fix: fix proxy context (● [943d635](https://github.com/corejslib/webpack/commit/943d635), [ffd1f64](https://github.com/corejslib/webpack/commit/ffd1f64); 👬 zdm)

- \[PATCH] fix: prevent navigation requests from proxying (● [e266e11](https://github.com/corejslib/webpack/commit/e266e11); 👬 zdm)

Compare with the previous release: [v1.7.12...v1.8.0](https://github.com/corejslib/webpack/compare/v1.7.12...v1.8.0)

### v1.7.12 (2026-12-19)

**Other changes**:

- chore: update webpack config (● [ec56d52](https://github.com/corejslib/webpack/commit/ec56d52); 👬 zdm)

Compare with the previous release: [v1.7.11...v1.7.12](https://github.com/corejslib/webpack/compare/v1.7.11...v1.7.12)

### v1.7.11 (2026-12-13)

**Bug fixes**:

- \[PATCH] fix: use async load env (● [7b5b8c1](https://github.com/corejslib/webpack/commit/7b5b8c1); 👬 zdm)

Compare with the previous release: [v1.7.10...v1.7.11](https://github.com/corejslib/webpack/compare/v1.7.10...v1.7.11)

### v1.7.10 (2026-11-30)

**Other changes**:

- chore: lint (● [3d45245](https://github.com/corejslib/webpack/commit/3d45245); 👬 zdm)

Compare with the previous release: [v1.7.9...v1.7.10](https://github.com/corejslib/webpack/compare/v1.7.9...v1.7.10)

### v1.7.9 (2026-11-24)

**Bug fixes**:

- \[PATCH] fix: fix cli config (● [8149c47](https://github.com/corejslib/webpack/commit/8149c47); 👬 zdm)

Compare with the previous release: [v1.7.8...v1.7.9](https://github.com/corejslib/webpack/compare/v1.7.8...v1.7.9)

### v1.7.8 (2026-11-21)

**Other changes**:

- style: use rapid blinking for build targets (● [c6f2781](https://github.com/corejslib/webpack/commit/c6f2781); 👬 zdm)

Compare with the previous release: [v1.7.7...v1.7.8](https://github.com/corejslib/webpack/compare/v1.7.7...v1.7.8)

### v1.7.7 (2026-11-03)

**Code refactoring:**

- \[PATCH] refactor: use Temporal for bundle report timestamps (● [07f95f5](https://github.com/corejslib/webpack/commit/07f95f5); 👬 zdm)

Compare with the previous release: [v1.7.6...v1.7.7](https://github.com/corejslib/webpack/compare/v1.7.6...v1.7.7)

### v1.7.6 (2026-10-20)

**Other changes:**

- style: improve component validation log messages (● [4482442](https://github.com/corejslib/webpack/commit/4482442); 👬 zdm)

Compare with the previous release: [v1.7.5...v1.7.6](https://github.com/corejslib/webpack/compare/v1.7.5...v1.7.6)

### v1.7.5 (2026-10-04)

**Other changes:**

- docs: correct escaped snake_case in md (● [996ab08](https://github.com/corejslib/webpack/commit/996ab08); 👬 zdm)

Compare with the previous release: [v1.7.4...v1.7.5](https://github.com/corejslib/webpack/compare/v1.7.4...v1.7.5)

### v1.7.4 (2026-09-20)

**Bug fixes:**

- \[PATCH] fix: remove short flag config from CLI options (● [6ea8249](https://github.com/corejslib/webpack/commit/6ea8249); 👬 zdm)

Compare with the previous release: [v1.7.3...v1.7.4](https://github.com/corejslib/webpack/compare/v1.7.3...v1.7.4)

### v1.7.3 (2026-09-15)

**Other changes:**

- build(deps): adjust peer dependencies (● [84a54c4](https://github.com/corejslib/webpack/commit/84a54c4); 👬 zdm)

Compare with the previous release: [v1.7.2...v1.7.3](https://github.com/corejslib/webpack/compare/v1.7.2...v1.7.3)

### v1.7.2 (2026-09-15)

**Bug fixes:**

- \[PATCH] fix: use websocket server path config in dev server (● [54883d8](https://github.com/corejslib/webpack/commit/54883d8); 👬 zdm)

    This updates the webpack dev server websocket configuration to use the ws server options object and adjusts proxy context handling to match the websocket path.

Compare with the previous release: [v1.7.1...v1.7.2](https://github.com/corejslib/webpack/compare/v1.7.1...v1.7.2)

### v1.7.1 (2026-09-13)

**Code refactoring:**

- \[PATCH] refactor: update dev-server options (● [e026ed0](https://github.com/corejslib/webpack/commit/e026ed0), [739aa35](https://github.com/corejslib/webpack/commit/739aa35); 👬 zdm)

Compare with the previous release: [v1.7.0...v1.7.1](https://github.com/corejslib/webpack/compare/v1.7.0...v1.7.1)

### v1.7.0 (2026-09-02)

**New features:**

- \[MINOR] feat: add optimization.runtimeChunk (● [9b54884](https://github.com/corejslib/webpack/commit/9b54884); 👬 zdm)

Compare with the previous release: [v1.6.45...v1.7.0](https://github.com/corejslib/webpack/compare/v1.6.45...v1.7.0)

### v1.6.45 (2026-09-02)

**Bug fixes:**

- \[PATCH] fix: fix proxy options (● [35ff3f5](https://github.com/corejslib/webpack/commit/35ff3f5); 👬 zdm)

Compare with the previous release: [v1.6.44...v1.6.45](https://github.com/corejslib/webpack/compare/v1.6.44...v1.6.45)

### v1.6.44 (2026-08-28)

**Bug fixes:**

- \[PATCH] fix: fix shebang (● [25e914e](https://github.com/corejslib/webpack/commit/25e914e); 👬 zdm)

Compare with the previous release: [v1.6.43...v1.6.44](https://github.com/corejslib/webpack/compare/v1.6.43...v1.6.44)

### v1.6.43 (2026-08-04)

**Other changes:**

- chore: rename ccli to zcli (● [92214bc](https://github.com/corejslib/webpack/commit/92214bc), [d7547ae](https://github.com/corejslib/webpack/commit/d7547ae), [16f29a7](https://github.com/corejslib/webpack/commit/16f29a7); 👬 zdm)

- chore: rename cwebpack to zwebpack (● [80dbb19](https://github.com/corejslib/webpack/commit/80dbb19), [0ac43fc](https://github.com/corejslib/webpack/commit/0ac43fc); 👬 zdm)

Compare with the previous release: [v1.6.42...v1.6.43](https://github.com/corejslib/webpack/compare/v1.6.42...v1.6.43)

### v1.6.42 (2026-08-01)

**Other changes:**

- chore: rename softvisio to corejslib (● [458cd2e](https://github.com/corejslib/webpack/commit/458cd2e); 👬 zdm)

Compare with the previous release: [v1.6.41...v1.6.42](https://github.com/corejslib/webpack/compare/v1.6.41...v1.6.42)

### v1.6.41 (2026-08-01)

**Bug fixes:**

- \[PATCH] fix: update package keywords (● [8162678](https://github.com/corejslib/webpack/commit/8162678), [c399e0b](https://github.com/corejslib/webpack/commit/c399e0b); 👬 zdm)

Compare with the previous release: [v1.6.40...v1.6.41](https://github.com/corejslib/webpack/compare/v1.6.40...v1.6.41)

### v1.6.40 (2026-07-06)

**Other changes:**

- build(deps): bunp @corejslib/core@^8.0.0 (● [73384f1](https://github.com/corejslib/webpack/commit/73384f1); 👬 zdm)

Compare with the previous release: [v1.6.39...v1.6.40](https://github.com/corejslib/webpack/compare/v1.6.39...v1.6.40)

### v1.6.39 (2026-07-03)

**Other changes:**

- build(deps): bunp webpack-dev-server@^6.0.0 (● [80eafe4](https://github.com/corejslib/webpack/commit/80eafe4); 👬 zdm)

Compare with the previous release: [v1.6.38...v1.6.39](https://github.com/corejslib/webpack/compare/v1.6.38...v1.6.39)

### v1.6.38 (2026-07-02)

**Bug fixes:**

- \[PATCH] fix: fix md \_ escape (● [978ff4c](https://github.com/corejslib/webpack/commit/978ff4c); 👬 zdm)

Compare with the previous release: [v1.6.37...v1.6.38](https://github.com/corejslib/webpack/compare/v1.6.37...v1.6.38)

### v1.6.37 (2026-06-21)

**Other changes:**

- style: lint (● [6d756db](https://github.com/corejslib/webpack/commit/6d756db); 👬 zdm)

Compare with the previous release: [v1.6.36...v1.6.37](https://github.com/corejslib/webpack/compare/v1.6.36...v1.6.37)

### v1.6.36 (2026-06-17)

**Bug fixes:**

- \[PATCH] fix: fix json loader (● [7152ce2](https://github.com/corejslib/webpack/commit/7152ce2); 👬 zdm)

Compare with the previous release: [v1.6.35...v1.6.36](https://github.com/corejslib/webpack/compare/v1.6.35...v1.6.36)

### v1.6.35 (2026-06-17)

**Bug fixes:**

- \[PATCH] fix: fix json loader (● [6fb70f1](https://github.com/corejslib/webpack/commit/6fb70f1); 👬 zdm)

Compare with the previous release: [v1.6.34...v1.6.35](https://github.com/corejslib/webpack/compare/v1.6.34...v1.6.35)

### v1.6.34 (2026-05-28)

**Other changes:**

- build: remove registries from .npmrc (● [6031c1f](https://github.com/corejslib/webpack/commit/6031c1f); 👬 zdm)

Compare with the previous release: [v1.6.33...v1.6.34](https://github.com/corejslib/webpack/compare/v1.6.33...v1.6.34)

### v1.6.33 (2026-05-16)

**Other changes:**

- docs: update (● [13fc2b0](https://github.com/corejslib/webpack/commit/13fc2b0); 👬 zdm)

Compare with the previous release: [v1.6.32...v1.6.33](https://github.com/corejslib/webpack/compare/v1.6.32...v1.6.33)

### v1.6.32 (2026-05-16)

**Other changes:**

- docs: update readme (● [04a131a](https://github.com/corejslib/webpack/commit/04a131a); 👬 zdm)

Compare with the previous release: [v1.6.31...v1.6.32](https://github.com/corejslib/webpack/compare/v1.6.31...v1.6.32)

### v1.6.31 (2026-05-07)

**Code refactoring:**

- \[PATCH] refactor: rename cli.config.yaml to scli.config.yaml (● [80866bd](https://github.com/corejslib/webpack/commit/80866bd); 👬 zdm)

Compare with the previous release: [v1.6.30...v1.6.31](https://github.com/corejslib/webpack/compare/v1.6.30...v1.6.31)

### v1.6.30 (2026-04-20)

**Code refactoring:**

- \[PATCH] refactor: update .editorconfig (● [ddd9ea1](https://github.com/corejslib/webpack/commit/ddd9ea1); 👬 zdm)

Compare with the previous release: [v1.6.29...v1.6.30](https://github.com/corejslib/webpack/compare/v1.6.29...v1.6.30)

### v1.6.29 (2026-04-16)

**Bug fixes:**

- \[PATCH] fix: fix plugin node-protocol usage (● [bebc7e1](https://github.com/corejslib/webpack/commit/bebc7e1); 👬 zdm)

Compare with the previous release: [v1.6.28](https://github.com/corejslib/webpack/compare/v1.6.28...v1.6.29)

### v1.6.28 (2026-04-16)

**Bug fixes:**

- \[PATCH] fix: externalize node: modules (● [dc3e6ca](https://github.com/corejslib/webpack/commit/dc3e6ca), [3c54de1](https://github.com/corejslib/webpack/commit/3c54de1); 👬 zdm)

Compare with the previous release: [v1.6.27](https://github.com/corejslib/webpack/compare/v1.6.27...v1.6.28)

### v1.6.27 (2026-03-18)

**Other changes:**

- chore(metadata): update package metadata (● [dfe1fba](https://github.com/corejslib/webpack/commit/dfe1fba); 👬 zdm)

Compare with the previous release: [v1.6.26](https://github.com/corejslib/webpack/compare/v1.6.26...v1.6.27)

### v1.6.26 (2026-03-06)

**Other changes:**

- chore(metadata): update package metadata (● [5fc6469](https://github.com/corejslib/webpack/commit/5fc6469); 👬 zdm)

Compare with the previous release: [v1.6.25](https://github.com/corejslib/webpack/compare/v1.6.25...v1.6.26)

### v1.6.25 (2026-03-04)

**Other changes:**

- build(deps): update (● [e77806c](https://github.com/corejslib/webpack/commit/e77806c); 👬 zdm)

Compare with the previous release: [v1.6.24](https://github.com/corejslib/webpack/compare/v1.6.24...v1.6.25)

### v1.6.24 (2026-02-09)

**Bug fixes:**

- \[PATCH] fix: fix func names (● [f1d80f3](https://github.com/corejslib/webpack/commit/f1d80f3); 👬 zdm)

Compare with the previous release: [v1.6.23](https://github.com/corejslib/webpack/compare/v1.6.23...v1.6.24)

### v1.6.23 (2026-02-05)

**Other changes:**

- chore: remove @zdm npm registry (● [10d1cc8](https://github.com/corejslib/webpack/commit/10d1cc8); 👬 zdm)

Compare with the previous release: [v1.6.22](https://github.com/corejslib/webpack/compare/v1.6.22...v1.6.23)

### v1.6.22 (2026-01-31)

**Other changes:**

- chore: rename package (● [3a4dbf6](https://github.com/corejslib/webpack/commit/3a4dbf6); 👬 zdm)

Compare with the previous release: [v1.6.21](https://github.com/corejslib/webpack/compare/v1.6.21...v1.6.22)

### v1.6.21 (2026-01-29)

No changes since the previous release.

Compare with the previous release: [v1.6.20](https://github.com/c0rejs/webpack/compare/v1.6.20...v1.6.21)

### v1.6.20 (2026-01-28)

**Other changes:**

- chore(metadata): update package metadata (● [54be65a](https://github.com/c0rejs/webpack/commit/54be65a); 👬 zdm)

Compare with the previous release: [v1.6.19](https://github.com/c0rejs/webpack/compare/v1.6.19...v1.6.20)

### v1.6.19 (2026-01-27)

**Other changes:**

- chore(metadata): update package metadata (● [bc6bc01](https://github.com/c0rejs/webpack/commit/bc6bc01); 👬 zdm)

Compare with the previous release: [v1.6.18](https://github.com/c0rejs/webpack/compare/v1.6.18...v1.6.19)

### v1.6.18 (2026-01-05)

**Other changes:**

- chore: remove npm @sencha:registry (● [cd74608](https://github.com/c0rejs/webpack/commit/cd74608); 👬 zdm)

Compare with the previous release: [v1.6.17](https://github.com/c0rejs/webpack/compare/v1.6.17...v1.6.18)

### v1.6.17 (2025-12-11)

**Bug fixes:**

- \[PATCH] fix: update npmrc (● [65411fb](https://github.com/c0rejs/webpack/commit/65411fb); 👬 zdm)

**Other changes:**

- build: migrate to c0rejs namespace (● [11c6c9a](https://github.com/c0rejs/webpack/commit/11c6c9a); 👬 zdm)

Compare with the previous release: [v1.6.16](https://github.com/c0rejs/webpack/compare/v1.6.16...v1.6.17)

### v1.6.16 (2025-12-10)

**Other changes:**

- build: migrate to c0rejs namespace (● [13ec87b](https://github.com/c0rejs/webpack/commit/13ec87b), [db6d1b8](https://github.com/c0rejs/webpack/commit/db6d1b8); 👬 zdm)

- chore(metadata): update package metadata (● [07a6a01](https://github.com/c0rejs/webpack/commit/07a6a01); 👬 zdm)

Compare with the previous release: [v1.6.15](https://github.com/c0rejs/webpack/compare/v1.6.15...v1.6.16)

### v1.6.15 (2025-11-19)

**Other changes:**

- build(deps): bump webpack-bundle-analyzer\@5.0.0 (● [40442af](https://github.com/c0rejs/webpack/commit/40442af); 👬 zdm)

Compare with the previous release: [v1.6.14](https://github.com/c0rejs/webpack/compare/v1.6.14...v1.6.15)

### v1.6.14 (2025-08-10)

**Other changes:**

- build(deps): bind webpack to ^5.100.2 (● [34a025e](https://github.com/c0rejs/webpack/commit/34a025e); 👬 zdm)

Compare with the previous release: [v1.6.13](https://github.com/c0rejs/webpack/compare/v1.6.13...v1.6.14)

### v1.6.13 (2025-08-10)

**Other changes:**

- build(deps): bind webpack to \~5.100.2 (● [8b500e8](https://github.com/c0rejs/webpack/commit/8b500e8); 👬 zdm)

Compare with the previous release: [v1.6.12](https://github.com/c0rejs/webpack/compare/v1.6.12...v1.6.13)

### v1.6.12 (2025-08-09)

**Code refactoring:**

- \[PATCH] refactor: update json5 api (● [c01d08e](https://github.com/c0rejs/webpack/commit/c01d08e); 👬 zdm)

- \[PATCH] refactor: update yaml api (● [019e68f](https://github.com/c0rejs/webpack/commit/019e68f), [ae13f25](https://github.com/c0rejs/webpack/commit/ae13f25); 👬 zdm)

Compare with the previous release: [v1.6.11](https://github.com/c0rejs/webpack/compare/v1.6.11...v1.6.12)

### v1.6.11 (2025-07-23)

**Other changes:**

- style: update .npmrc (● [3211e73](https://github.com/c0rejs/webpack/commit/3211e73); 👬 zdm)

Compare with the previous release: [v1.6.10](https://github.com/c0rejs/webpack/compare/v1.6.10...v1.6.11)

### v1.6.10 (2025-07-23)

**Bug fixes:**

- \[PATCH] fix: update editorconfig (● [782937b](https://github.com/c0rejs/webpack/commit/782937b); 👬 zdm)

Compare with the previous release: [v1.6.9](https://github.com/c0rejs/webpack/compare/v1.6.9...v1.6.10)

### v1.6.9 (2025-07-22)

**Bug fixes:**

- \[PATCH] fix: fix editorconfig (● [11c1bcf](https://github.com/c0rejs/webpack/commit/11c1bcf); 👬 zdm)

Compare with the previous release: [v1.6.8](https://github.com/c0rejs/webpack/compare/v1.6.8...v1.6.9)

### v1.6.8 (2025-07-16)

**Other changes:**

- style: lint (● [890c67e](https://github.com/c0rejs/webpack/commit/890c67e); 👬 zdm)

Compare with the previous release: [v1.6.7](https://github.com/c0rejs/webpack/compare/v1.6.7...v1.6.8)

### v1.6.7 (2025-07-16)

**Other changes:**

- docs: update (● [5b727ae](https://github.com/c0rejs/webpack/commit/5b727ae); 👬 zdm)

Compare with the previous release: [v1.6.6](https://github.com/c0rejs/webpack/compare/v1.6.6...v1.6.7)

### v1.6.6 (2025-07-14)

**Code refactoring:**

- \[PATCH] refactor: make build status blink (● [e7e5378](https://github.com/c0rejs/webpack/commit/e7e5378); 👬 zdm)

Compare with the previous release: [v1.6.5](https://github.com/c0rejs/webpack/compare/v1.6.5...v1.6.6)

### v1.6.5 (2025-07-09)

**Bug fixes:**

- \[PATCH] fix: destroy dev server proxy stream (● [f2e3f98](https://github.com/c0rejs/webpack/commit/f2e3f98); 👬 zdm)

Compare with the previous release: [v1.6.4](https://github.com/c0rejs/webpack/compare/v1.6.4...v1.6.5)

### v1.6.4 (2025-07-04)

**Bug fixes:**

- \[PATCH] fix: fix url format in schemas (● [7aaed61](https://github.com/c0rejs/webpack/commit/7aaed61); 👬 zdm)

Compare with the previous release: [v1.6.3](https://github.com/c0rejs/webpack/compare/v1.6.3...v1.6.4)

### v1.6.3 (2025-07-03)

**Code refactoring:**

- \[PATCH] refactor: add cli negated shorts (● [a4edbd5](https://github.com/c0rejs/webpack/commit/a4edbd5); 👬 zdm)

**Other changes:**

- build(deps): bump @c0rejs/core 7.172.0 (● [5c6857e](https://github.com/c0rejs/webpack/commit/5c6857e); 👬 zdm)

- build(deps): bump @c0rejs/core 7.172.0-alpha.0 (● [191fb4b](https://github.com/c0rejs/webpack/commit/191fb4b); 👬 zdm)

- build(deps): bump @c0rejs/core 7.172.0-alpha.1 (● [73eae03](https://github.com/c0rejs/webpack/commit/73eae03); 👬 zdm)

- style: use uppercase crypto constants (● [4006240](https://github.com/c0rejs/webpack/commit/4006240); 👬 zdm)

**Included pre-releases:**

- build(release): release v1.6.3-alpha.0 (● [aa7ec22](https://github.com/c0rejs/webpack/commit/aa7ec22); 👬 zdm)

- build(release): release v1.6.3-alpha.1 (● [9cb6a91](https://github.com/c0rejs/webpack/commit/9cb6a91); 👬 zdm)

- build(release): release v1.6.3-alpha.2 (● [2926244](https://github.com/c0rejs/webpack/commit/2926244); 👬 zdm)

Compare with the previous release: [v1.6.2](https://github.com/c0rejs/webpack/compare/v1.6.2...v1.6.3)

### v1.6.3-alpha.2 (2025-07-01)

**Other changes:**

- build(deps): bump @c0rejs/core 7.172.0-alpha.1 (● [73eae03](https://github.com/c0rejs/webpack/commit/73eae03); 👬 zdm)

Compare with the previous release: [v1.6.3-alpha.1](https://github.com/c0rejs/webpack/compare/v1.6.3-alpha.1...v1.6.3-alpha.2)

### v1.6.3-alpha.1 (2025-07-01)

**Other changes:**

- build(deps): bump @c0rejs/core 7.172.0-alpha.0 (● [191fb4b](https://github.com/c0rejs/webpack/commit/191fb4b); 👬 zdm)

Compare with the previous release: [v1.6.3-alpha.0](https://github.com/c0rejs/webpack/compare/v1.6.3-alpha.0...v1.6.3-alpha.1)

### v1.6.3-alpha.0 (2025-07-01)

**Code refactoring:**

- \[PATCH] refactor: add cli negated shorts (● [a4edbd5](https://github.com/c0rejs/webpack/commit/a4edbd5); 👬 zdm)

Compare with the previous release: [v1.6.2](https://github.com/c0rejs/webpack/compare/v1.6.2...v1.6.3-alpha.0)

### v1.6.2 (2025-06-18)

**Other changes:**

- style: fix empty console log (● [5611999](https://github.com/c0rejs/webpack/commit/5611999); 👬 zdm)

Compare with the previous release: [v1.6.1](https://github.com/c0rejs/webpack/compare/v1.6.1...v1.6.2)

### v1.6.1 (2025-06-11)

**Refactoring:**

- \[PATCH] refactor: rename ansi classs (● db8d403; 👬 zdm)

Compare with the previous release: [v1.6.0](https://github.com/c0rejs/webpack/compare/v1.6.0...v1.6.1)

### v1.6.0 (2025-06-09)

**Features:**

- \[MINOR] feat: rename GIT_ID to BUILD_VERSION (👬 zdm)

Compare with the previous release: [v1.5.13](https://github.com/c0rejs/webpack/compare/v1.5.13...v1.6.0)

### v1.5.13 (2025-06-07)

**Other changes:**

- \[PATCH] chore: update cli config (👬 zdm)

Compare with the previous release: [v1.5.12](https://github.com/c0rejs/webpack/compare/v1.5.12...v1.5.13)

### v1.5.12 (2025-06-01)

**Other changes:**

- \[PATCH] chore: update docs (👬 zdm)

Compare with the previous release: [v1.5.11](https://github.com/c0rejs/webpack/compare/v1.5.11...v1.5.12)

### v1.5.11 (2025-05-31)

**Other changes:**

- \[PATCH] chore: linkify devserver listen url (👬 zdm)

Compare with the previous release: [`v1.5.10...v1.5.11`](https://github.com/c0rejs/webpack/compare/v1.5.10...v1.5.11)

### 1.5.10 (2025-04-23)

Other changes:

- chore: update component constructor

Compare with the previous release: [`v1.5.9...v1.5.10`](https://github.com/c0rejs/webpack/compare/v1.5.9...v1.5.10)

### 1.5.9 (2025-04-04)

Other changes:

- chore: fix env config validation

Compare with the previous release: [`v1.5.8...v1.5.9`](https://github.com/c0rejs/webpack/compare/v1.5.8...v1.5.9)

### 1.5.8 (2025-03-26)

Other changes:

- chore: update markdown code tags

Compare with the previous release: [`v1.5.7...v1.5.8`](https://github.com/c0rejs/webpack/compare/v1.5.7...v1.5.8)

### 1.5.7 (2025-03-16)

Other changes:

- chore: enabled ajv strict mode

Compare with the previous release: [`v1.5.6...v1.5.7`](https://github.com/c0rejs/webpack/compare/v1.5.6...v1.5.7)

### 1.5.6 (2025-03-04)

Other changes:

- chore: update package metadata

Compare with the previous release: [`v1.5.5...v1.5.6`](https://github.com/c0rejs/webpack/compare/v1.5.5...v1.5.6)

### 1.5.5 (2025-03-04)

Other changes:

- chore: update package metadata

Compare with the previous release: [`v1.5.4...v1.5.5`](https://github.com/c0rejs/webpack/compare/v1.5.4...v1.5.5)

### 1.5.4 (2025-03-01)

Other changes:

- chore: bump dependencies

Compare with the previous release: [`v1.5.3...v1.5.4`](https://github.com/c0rejs/webpack/compare/v1.5.3...v1.5.4)

### 1.5.3 (2025-02-27)

Other changes:

- chore: add editorconfig yaml

Compare with the previous release: [`v1.5.2...v1.5.3`](https://github.com/c0rejs/webpack/compare/v1.5.2...v1.5.3)

### 1.5.2 (2025-02-26)

Other changes:

- chore: update editorconfig

Compare with the previous release: [`v1.5.1...v1.5.2`](https://github.com/c0rejs/webpack/compare/v1.5.1...v1.5.2)

### 1.5.1 (2025-02-19)

Other changes:

- chore: update cli config

Compare with the previous release: [`v1.5.0...v1.5.1`](https://github.com/c0rejs/webpack/compare/v1.5.0...v1.5.1)

### 1.5.0 (2025-02-03)

Features:

- feat: refactor read / write config

Compare with the previous release: [`v1.4.19...v1.5.0`](https://github.com/c0rejs/webpack/compare/v1.4.19...v1.5.0)

### 1.4.19 (2025-01-08)

Other changes:

- chore: update package metadata

[Compare with the previous release: v1.4.18 ... v1.4.19](https://github.com/c0rejs/webpack/compare/v1.4.18...v1.4.19)

### 1.4.18 (2024-12-27)

Other changes:

- chore: add tls dhparam
- chore: refactor certificates
- chore: update crypto module

[Compare with the previous release: v1.4.17 ... v1.4.18](https://github.com/c0rejs/webpack/compare/v1.4.17...v1.4.18)

### 1.4.17 (2024-12-07)

Other changes:

- chore: set yaml indent to 4 spaces

[Compare with the previous release: v1.4.16 ... v1.4.17](https://github.com/c0rejs/webpack/compare/v1.4.16...v1.4.17)

### 1.4.16 (2024-12-05)

Other changes:

- chore: update local certificates names

[Compare with the previous release: v1.4.15 ... v1.4.16](https://github.com/c0rejs/webpack/compare/v1.4.15...v1.4.16)

### 1.4.15 (2024-11-27)

Other changes:

- chore: update package metadata

[Compare with the previous release: v1.4.14 ... v1.4.15](https://github.com/c0rejs/webpack/compare/v1.4.14...v1.4.15)

### 1.4.14 (2024-11-27)

Other changes:

- chore: update package metadata

[Compare with the previous release: v1.4.13 ... v1.4.14](https://github.com/c0rejs/webpack/compare/v1.4.13...v1.4.14)

### 1.4.13 (2024-11-25)

Other changes:

- chore: update certificates resource

[Compare with the previous release: v1.4.12 ... v1.4.13](https://github.com/c0rejs/webpack/compare/v1.4.12...v1.4.13)

### 1.4.12 (2024-11-10)

Other changes:

- chore: chmod files

[Compare with the previous release: v1.4.11 ... v1.4.12](https://github.com/c0rejs/webpack/compare/v1.4.11...v1.4.12)

### 1.4.11 (2024-11-07)

Other changes:

- chore: update package metadata

[Compare with the previous release: v1.4.10 ... v1.4.11](https://github.com/c0rejs/webpack/compare/v1.4.10...v1.4.11)

### 1.4.10 (2024-10-29)

Other changes:

- chore: update docs

[Compare with the previous release: v1.4.9 ... v1.4.10](https://github.com/c0rejs/webpack/compare/v1.4.9...v1.4.10)

### 1.4.9 (2024-10-20)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/webpack/compare/v1.4.8...v1.4.9)

### 1.4.8 (2024-10-18)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/webpack/compare/v1.4.7...v1.4.8)

### 1.4.7 (2024-10-16)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/webpack/compare/v1.4.6...v1.4.7)

### 1.4.6 (2024-10-11)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/webpack/compare/v1.4.5...v1.4.6)

### 1.4.5 (2024-10-09)

Fixes:

- fix: dependabot
- fix: install script

### 1.4.4 (2024-10-03)

Fixes:

- fix: config builder

### 1.4.3 (2024-10-03)

No notable changes since the previous release.

### 1.4.2 (2024-10-01)

Fixes:

- fix: certs build moved to core
- fix: webpack config

### 1.4.1 (2024-09-24)

Fixes:

- fix: cache options
- fix: cli options

### 1.4.0 (2024-09-24)

Features:

- feat: clear cache option

Fixes:

- fix: build deps cache

### 1.3.3 (2024-09-20)

Fixes:

- fix: preserve symlinks env

### 1.3.2 (2024-09-19)

Fixes:

- fix: webpack config

### 1.3.1 (2024-09-19)

Fixes:

- fix: babel config

### 1.3.0 (2024-09-19)

Features:

- feat: node component
- feat: web component

### 1.2.14 (2024-09-17)

Fixes:

- fix: preserve symlinks

### 1.2.13 (2024-09-16)

Fixes:

- fix: dependencies update

### 1.2.12 (2024-09-16)

Fixes:

- fix: ajv ip-port format

### 1.2.11 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.10 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.9 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.8 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.7 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.6 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.5 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.4 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.3 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.2 (2024-09-15)

Fixes:

- fix: preserve symlinks

### 1.2.1 (2024-09-14)

No notable changes since the previous release.

### 1.2.0 (2024-09-14)

Features:

- feat: app

### 1.1.5 (2024-09-13)

No notable changes since the previous release.

### 1.1.4 (2024-09-11)

No notable changes since the previous release.

### 1.1.3 (2024-09-07)

Fixes:

- fix: editor config

### 1.1.2 (2024-09-02)

Fixes:

- fix: docs config

### 1.1.1 (2024-09-01)

Fixes:

- fix: top level await warning

### 1.1.0 (2024-09-01)

Features:

- feat: babel parser

### 1.0.74 (2024-08-31)

Fixes:

- fix: loaders

### 1.0.73 (2024-08-14)

No notable changes since the previous release.

### 1.0.72 (2024-08-14)

No notable changes since the previous release.

### 1.0.71 (2024-08-10)

Fixes:

- fix: .softvisio-cli.yaml renamed to .cli.yaml

### 1.0.70 (2024-08-04)

Fixes:

- fix: NODE_PRESERVE_SYMLINKS removed

### 1.0.69 (2024-08-01)

Fixes:

- fix: lint

### 1.0.68 (2024-07-25)

Fixes:

- fix: exports

### 1.0.67 (2024-06-23)

Fixes:

- fix: resources builder

### 1.0.66 (2024-06-22)

Fixes:

- fix: deps

### 1.0.65 (2024-06-22)

Fixes:

- fix: build

### 1.0.64 (2024-06-20)

Fixes:

- fix: build certificates

### 1.0.63 (2024-06-20)

Fixes:

- fix: build certificates

### 1.0.62 (2024-06-16)

Fixes:

- fix: vue flags

### 1.0.61 (2024-05-29)

Fixes:

- fix: email address

### 1.0.60 (2024-05-10)

Fixes:

- fix: deps

### 1.0.59 (2024-04-17)

Fixes:

- fix: dev cert update

### 1.0.58 (2024-04-15)

Fixes:

- fix: docs

### 1.0.57 (2024-04-08)

Fixes:

- fix: deps

### 1.0.56 (2024-02-13)

Fixes:

- fix: webpack-dev-server

### 1.0.55 (2024-01-24)

Fixes:

- fix: linted

### 1.0.54 (2024-01-23)

Fixes:

- fix: linted

### 1.0.53 (2024-01-17)

Fixes:

- fix: certificates

### 1.0.52 (2024-01-10)

Fixes:

- fix: deps

### 1.0.51 (2023-12-31)

Fixes:

- fix: acme

### 1.0.50 (2023-12-30)

Fixes:

- fix: ip port

### 1.0.49 (2023-12-08)

Fixes:

- fix: deps

### 1.0.48 (2023-12-06)

Fixes:

- fix: vue 3.3.9

### 1.0.47 (2023-12-01)

Fixes:

- fix: config

### 1.0.46 (2023-11-28)

Fixes:

- fix: unicode

### 1.0.45 (2023-11-28)

Fixes:

- fix: https

### 1.0.44 (2023-11-27)

Fixes:

- fix: https

### 1.0.43 (2023-11-26)

Fixes:

- fix: https

### 1.0.42 (2023-11-26)

Fixes:

- fix: ssl cert

### 1.0.41 (2023-11-13)

Fixes:

- fix: dev server

### 1.0.40 (2023-11-12)

Fixes:

- fix: dev server https

### 1.0.39 (2023-10-20)

Fixes:

- fix: package repo url

### 1.0.38 (2023-10-01)

Fixes:

- fix: cli

### 1.0.37 (2023-09-13)

Fixes:

- fix: json5 import

### 1.0.36 (2023-09-13)

Fixes:

- fix: parseJson removed

### 1.0.35 (2023-09-09)

Fixes:

- fix: yaml parse
- fix: yaml parser

### 1.0.34 (2023-07-30)

Fixes:

- fix: config validation

### 1.0.33 (2023-07-30)

Fixes:

- fix: .dockerignore

### 1.0.32 (2023-07-20)

Fixes:

- fix: overlay in ptoduction

### 1.0.31 (2023-07-16)

Fixes:

- fix: npm files

### 1.0.30 (2023-06-15)

Fixes:

- fix: migrate to the new glob

### 1.0.29 (2023-06-10)

Fixes:

- fix: app cli

### 1.0.28 (2023-06-06)

Fixes:

- fix: configs

### 1.0.27 (2023-06-06)

Fixes:

- fix: component config validator

### 1.0.26 (2023-06-05)

Fixes:

- fix: convig validation

### 1.0.25 (2023-06-05)

Fixes:

- fix: localization

### 1.0.24 (2023-06-04)

Fixes:

- fix: localizayion

### 1.0.23 (2023-05-31)

Fixes:

- fix: locales

### 1.0.22 (2023-05-12)

Fixes:

- fix: webpack compoent validator

### 1.0.21 (2023-05-11)

Fixes:

- fix: cache build dependencies
- fix: log

### 1.0.20 (2023-05-01)

Fixes:

- fix: build log

### 1.0.19 (2023-04-07)

Fixes:

- fix: deps

### 1.0.18 (2023-03-28)

Fixes:

- fix: preprocessor options

### 1.0.17 (2023-03-25)

Fixes:

- fix: preprocessor options

### 1.0.16 (2023-03-08)

Fixes:

- fix: fix cache build deps

### 1.0.15 (2023-03-08)

Fixes:

- fix: add cache build deps

### 1.0.14 (2023-03-08)

Fixes:

- fix: add cache build deps

### 1.0.13 (2023-03-04)

Fixes:

- fix: cache options

### 1.0.12 (2023-02-04)

Fixes:

- fix: devserver log

### 1.0.11 (2023-02-04)

Fixes:

- fix: webpack config options

### 1.0.10 (2023-02-04)

Fixes:

- fix: webpack config options

### 1.0.9 (2023-02-04)

Fixes:

- fix: webpack config options

### 1.0.8 (2023-01-30)

Fixes:

- fix: webpack components

### 1.0.7 (2023-01-29)

Fixes:

- fix: webpack components
- fix: webpack config depa
- fix: webpack config deps
- fix: webpack config options

### 1.0.6 (2023-01-27)

Fixes:

- fix: webpack config options

### 1.0.5 (2023-01-27)

Fixes:

- fix: peer deps

### 1.0.4 (2023-01-24)

Fixes:

- fix: webpack config options

### 1.0.3 (2023-01-24)

Fixes:

- fix: git repo relocated

### 1.0.2 (2023-01-18)

Fixes:

- fix: exports

### 1.0.1 (2023-01-18)

Fixes:

- fix: common schema location

### 1.0.0 (2023-01-18)

No notable changes since the previous release.

Migration:
