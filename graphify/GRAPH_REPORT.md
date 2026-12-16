# Graph Report - value  (2026-12-16)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1084 nodes · 2798 edges · 76 communities (46 shown, 30 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1e17791`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Darstellung und Theme
- Server-Start
- identify.ts
- Scan-Endpunkte und Anmeldung
- Darstellung und Theme
- Expo-App-Konfiguration
- Preisquelle PPT
- CI-Pipeline
- Achievements und Ränge
- Docker Compose
- App-Abhängigkeiten
- Server-Abhängigkeiten
- Server-TypeScript-Config
- Root-Workspace
- Server-Dev-Abhängigkeiten
- Server-Skripte
- TCGdex-Katalog
- App-Pakete Expo
- API-Vertrag Paket
- Tab-Navigation
- Sitzung und API-Client
- Abgleich-Tests
- Nachfragen vor folgenreichen Aktionen
- API-Types-TS-Config
- App-TS-Config
- API-Typen und Client
- Build-Config
- App-Skripte
- Lasttest
- Kartendetail und Bausteine
- Docker-Compose (NAS)
- Paket: expo-font
- Paket: expo-camera
- Scanner-Oberfläche
- Karte im Foto finden
- Paket: expo-image-manipulator
- Paket: expo-image-picker
- API-Abfragen der App
- Konfiguration und Abgleich-CLI
- Paket: expo-splash-screen
- Pool
- Demo-Daten
- Paket: expo-system-ui
- routes/catalog.ts
- Scanner-Oberfläche
- Server-Tests
- Paket: react-native-web
- synthetic-photo.ts
- CSS-Typen
- NAS-Update & Tailscale
- Visueller Suchindex
- Preisabgleich
- PgBouncer (offen)
- Ungetestet auf Geräten
- Abgleich-Prozess
- Paket: expo
- Paket: expo-device
- Paket: pg
- Paket: Tesseract Japanisch
- [cardId].tsx
- Paket: expo-glass-effect
- Paket: expo-haptics
- real-scan-benchmark.ts
- Paket: expo-linking
- Paket: @expo/ui
- Systemkamera im Browser
- app-tabs.web.tsx
- Paket: expo-web-browser
- Paket: react-dom
- Texterkennung der Nummer
- Tab-Leiste
- Paket: react-native-gesture-handler
- Paket: react-native-safe-area-context
- Paket: react-native-screens
- Paket: react-native-worklets

## God Nodes (most connected - your core abstractions)
1. `usePalette()` - 54 edges
2. `AppText()` - 47 edges
3. `KarteScreen()` - 31 edges
4. `react-native` - 27 edges
5. `HoloFill()` - 25 edges
6. `Db` - 22 edges
7. `ProfilScreen()` - 22 edges
8. `PortfolioScreen()` - 21 edges
9. `identifyImage()` - 20 edges
10. `react` - 20 edges

## Surprising Connections (you probably didn't know these)
- `App ruft Anbieter nie direkt` --rationale_for--> `PriceSource`  [INFERRED]
  docs/ARCHITEKTUR.md → apps/server/src/sources/price-source.ts
- `Grading-Preise, Population & Elemente aus der Quelle` --implements--> `normalizeElement()`  [EXTRACTED]
  docs/ARCHITEKTUR.md → apps/server/src/domain/elements.ts
- `Dollar ↔ Euro per Tipp (EZB-Kurs)` --implements--> `Price()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/components/currency.tsx
- `PPT-Preise über TCGdex-ID zugeordnet` --implements--> `applyPrices()`  [EXTRACTED]
  docs/SCANNER.md → apps/server/src/sync/store.ts
- `Ergebnisse: eindeutig / unsicher / nichts` --implements--> `ScanOutcome`  [INFERRED]
  docs/SCANNER.md → apps/server/src/scan/identify.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Katalog-Abgleich mit Pokemon Price Tracker** — arch_sync_process, arch_sync_mode, arch_credit_budget, arch_sync_runs, apps_server_src_sync_sync, apps_server_src_sources_price_source [EXTRACTED 1.00]
- **Skalierungsentscheidungen** — arch_stateless_api, arch_etag_cdn, arch_partition_collection, arch_partition_price_history, arch_batch_unnest, arch_server_only_provider [EXTRACTED 1.00]
- **Scan-Erkennungspipeline** — scan_fingerprint, scan_ocr_tesseract, scan_signal_weighting, apps_server_src_scan_identify, apps_server_src_scan_ocr, apps_server_src_scan_image [EXTRACTED 1.00]

## Communities (76 total, 30 thin omitted)

### Community 0 - "Darstellung und Theme"
Cohesion: 0.18
Nodes (35): useProfile(), MarktScreen(), PortfolioScreen(), RANGES, Stat(), styles, APPEARANCE, levelProgress() (+27 more)

### Community 1 - "Server-Start"
Cohesion: 0.31
Nodes (7): createExchangeRates(), ECB_DAILY_URL, parseEcbUsdRate(), buildApp(), config, db, Dollar ↔ Euro per Tipp (EZB-Kurs)

### Community 2 - "identify.ts"
Cohesion: 0.12
Nodes (30): CandidateDetails, CandidateFacts, clamp(), decide(), Identification, identifyImage(), scoreCandidate(), ScoredCandidate (+22 more)

### Community 3 - "Scan-Endpunkte und Anmeldung"
Cohesion: 0.13
Nodes (24): withTransaction(), ExchangeRates, AppOptions, Authenticator, createAuthenticator(), hashToken(), badRequest(), HttpError (+16 more)

### Community 4 - "Darstellung und Theme"
Cohesion: 0.12
Nodes (24): queryClient, useExchangeRate(), RootLayout(), Themed(), AppTextProps, CurrencyContext, CurrencyProvider(), CurrencyState (+16 more)

### Community 5 - "Expo-App-Konfiguration"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, reactCompiler, typedRoutes (+17 more)

### Community 6 - "Preisquelle PPT"
Cohesion: 0.06
Nodes (59): CARDMARKET_PRICE_GUIDE_URL, CardmarketPrice, CardmarketPriceGuide, euro(), fetchPriceGuide(), firstPrice(), mapCardmarketEntry(), parsePriceGuide() (+51 more)

### Community 7 - "CI-Pipeline"
Cohesion: 0.08
Nodes (25): runs-on, services, steps, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, TEST_DATABASE_URL, jobs (+17 more)

### Community 8 - "Achievements und Ränge"
Cohesion: 0.18
Nodes (10): ACHIEVEMENTS, CollectionStats, Definition, TIERS, ALIASES, ELEMENTS, isElement(), Achievement (+2 more)

### Community 9 - "Docker Compose"
Cohesion: 0.12
Nodes (16): environment, healthcheck, image, ports, volumes, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER (+8 more)

### Community 10 - "App-Abhängigkeiten"
Cohesion: 0.13
Nodes (15): dependencies, expo-image@~58.0.18, expo-router@~58.0.31, expo-secure-store@~58.0.3, expo-symbols@~58.0.5, react@19.3.0, react-native@0.88.1, react-native-reanimated@4.7.1 (+7 more)

### Community 11 - "Server-Abhängigkeiten"
Cohesion: 0.12
Nodes (17): dependencies, fastify@^5.0.0, @fastify/compress@^8.0.0, @fastify/cors@^11.0.0, @fastify/rate-limit@^10.0.0, sharp@^0.35.5, tesseract.js@^7.0.0, @tesseract.js-data/eng@^1.0.0 (+9 more)

### Community 12 - "Server-TypeScript-Config"
Cohesion: 0.12
Nodes (15): compilerOptions, esModuleInterop, lib, module, moduleResolution, noEmit, noUncheckedIndexedAccess, outDir (+7 more)

### Community 13 - "Root-Workspace"
Cohesion: 0.13
Nodes (14): engines, node, name, private, scripts, db:migrate, db:up, dev:app (+6 more)

### Community 14 - "Server-Dev-Abhängigkeiten"
Cohesion: 0.17
Nodes (14): devDependencies, tsx@^4.19.0, @types/node@^22.0.0, @types/pg@^8.11.0, typescript@~6.0.3, vitest@^3.0.0, typescript, name (+6 more)

### Community 15 - "Server-Skripte"
Cohesion: 0.12
Nodes (16): scripts, build, cardmarket, catalog, dev, fingerprints, loadtest, migrate (+8 more)

### Community 16 - "TCGdex-Katalog"
Cohesion: 0.13
Nodes (25): normalizeElement(), cardImageUrl(), cardmarketProductId(), cardText(), CATALOG_LANGUAGES, catalogId(), CatalogLanguage, isDigitalOnly() (+17 more)

### Community 17 - "App-Pakete Expo"
Cohesion: 0.16
Nodes (13): expo-constants@~58.0.16, expo-status-bar@~58.0.5, devDependencies, @types/react@~19.3.0, typescript@~6.0.3, typescript, main, name (+5 more)

### Community 18 - "API-Vertrag Paket"
Cohesion: 0.18
Nodes (11): description, devDependencies, typescript@~6.0.3, typescript, main, name, private, scripts (+3 more)

### Community 19 - "Tab-Navigation"
Cohesion: 0.33
Nodes (5): MarktLayout(), PortfolioLayout(), ProfilLayout(), SammlungLayout(), TabStack()

### Community 20 - "Sitzung und API-Client"
Cohesion: 0.22
Nodes (7): API_URL, ApiRequestError, RequestOptions, getToken(), storage, AnonymousAuthResponse, ApiError

### Community 21 - "Abgleich-Tests"
Cohesion: 0.15
Nodes (6): PriceSource, runPopulationSync(), db, options, sets, Grading-Preise, Population & Elemente aus der Quelle

### Community 22 - "Nachfragen vor folgenreichen Aktionen"
Cohesion: 0.40
Nodes (3): ScanOutcome, Scanner-Ablauf (Foto → Vorschlag → Bestätigung), Ergebnisse: eindeutig / unsicher / nichts

### Community 23 - "API-Types-TS-Config"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, noEmit, skipLibCheck, strict, target, include

### Community 24 - "App-TS-Config"
Cohesion: 0.25
Nodes (7): compilerOptions, paths, strict, extends, include, @/assets/*, expo/tsconfig.base

### Community 25 - "API-Typen und Client"
Cohesion: 0.11
Nodes (24): evaluateAchievements(), rankForLevel(), cardXp(), RARITY_TIERS, rarityTier(), scoreTrack(), VINTAGE_BEFORE, XP_BY_TIER (+16 more)

### Community 26 - "Build-Config"
Cohesion: 0.25
Nodes (7): compilerOptions, noEmit, outDir, rootDir, extends, include, ./tsconfig.json

### Community 27 - "App-Skripte"
Cohesion: 0.29
Nodes (7): scripts, android, ios, lint, start, typecheck, web

### Community 28 - "Lasttest"
Cohesion: 0.33
Nodes (5): autocannon@^8.0.0, authed(), etag, token(), autocannon

### Community 29 - "Kartendetail und Bausteine"
Cohesion: 0.14
Nodes (29): useFavorites(), useOwnedInSet(), GradeBlock(), KarteScreen(), Mode, StepButton(), styles, CardRow() (+21 more)

### Community 30 - "Docker-Compose (NAS)"
Cohesion: 0.05
Nodes (46): build, depends_on, environment, restart, context, dockerfile, build, command (+38 more)

### Community 33 - "Scanner-Oberfläche"
Cohesion: 0.21
Nodes (21): GuideOverlay(), AreaChart(), Ring(), RingProps, smoothPath(), Sparkline(), styles, thin() (+13 more)

### Community 34 - "Karte im Foto finden"
Cohesion: 0.36
Nodes (5): CardFrame, cropToCard(), findCardFrame(), sharp, Echtes Foto: Venusaur Base Set 2

### Community 37 - "API-Abfragen der App"
Cohesion: 0.12
Nodes (25): request(), invalidateCollection(), keys, SetQuantityInput, useCard(), useCollectionProgress(), useConfirmScan(), useMovers() (+17 more)

### Community 38 - "Konfiguration und Abgleich-CLI"
Cohesion: 0.09
Nodes (23): Config, csv(), loadConfig(), schema, config, db, migrate(), createPool() (+15 more)

### Community 41 - "Demo-Daten"
Cohesion: 0.13
Nodes (20): demoCardSvg(), demoNames, DemoTheme, demoThemes, escapeXml(), random(), DbClient, demoCards() (+12 more)

### Community 43 - "routes/catalog.ts"
Cohesion: 0.09
Nodes (32): Props, Props, ChartProps, Props, CatalogVersion, byGradeDesc(), CARD_COLUMNS, CardRow (+24 more)

### Community 44 - "Scanner-Oberfläche"
Cohesion: 0.18
Nodes (16): LIVE_CAMERA, messageFor(), Phase, RoundButton(), ScanScreen(), styles, TAB_BAR, successFeedback() (+8 more)

### Community 45 - "Server-Tests"
Cohesion: 0.13
Nodes (8): createTcgdexClient(), db, fakeTcgdex(), fixture, resetData(), db, db, vitest

### Community 48 - "synthetic-photo.ts"
Cohesion: 0.19
Nodes (15): computeMissingFingerprints(), config, db, fingerprint(), loadImage(), normalize(), OCR_MAX_WIDTH, quantize() (+7 more)

### Community 51 - "NAS-Update & Tailscale"
Cohesion: 0.24
Nodes (9): compose(), git_(), log(), PATH, update.sh script, Einrichten und aktualisieren, Katalog und Preise, valUE auf der Synology (Docker) und über Tailscale (+1 more)

### Community 53 - "Preisabgleich"
Cohesion: 0.14
Nodes (25): seedDemo(), cardPrice(), priceForPrinting(), CardmarketSyncOptions, runCardmarketSync(), config, db, removeDemoCatalog() (+17 more)

### Community 63 - "[cardId].tsx"
Cohesion: 0.07
Nodes (52): Direction, DIRECTIONS, PERIODS, styles, useDebounced(), styles, View_, VIEWS (+44 more)

### Community 66 - "real-scan-benchmark.ts"
Cohesion: 0.09
Nodes (19): here, migrationsDir, Db, createCatalogVersion(), FINGERPRINT_DIM, BenchCard, { cards, photos }, COMMON (+11 more)

### Community 70 - "app-tabs.web.tsx"
Cohesion: 0.33
Nodes (8): AppTabs(), Bar(), Narrow, ScanButton(), styles, TabButton(), useNarrow(), WebSymbol

### Community 73 - "Texterkennung der Nummer"
Cohesion: 0.20
Nodes (9): preparePhoto(), createOcrPool(), createPool(), langPath(), Scan-Benchmark mit simulierten Fotos, Texterkennung Tesseract (Name & Nummer), Messung mit echten Kartenbildern im 57.000er-Katalog, Testsatz mit 200 Karten (PokéWiki, pokemontcg.io) (+1 more)

## Knowledge Gaps
- **13 isolated node(s):** `expo/tsconfig.base`, `./tsconfig.json`, `PATH`, `Erkennung auf dem Gerät (Apple Vision / ML Kit)`, `Rate-Limit-Zähler in Redis (offen)` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 363 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Server-Skripte` to `Server-Dev-Abhängigkeiten`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base`, `./tsconfig.json`, `PATH` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `identify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1241565452091768 - nodes in this community are weakly interconnected._
- **Why does `fastify` connect `Scan-Endpunkte und Anmeldung` to `identify.ts`, `routes/catalog.ts`, `Server-Abhängigkeiten`, `Server-Tests`, `Server-Dev-Abhängigkeiten`, `API-Typen und Client`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Scan-Endpunkte und Anmeldung` be split into smaller, more focused modules?**
  _Cohesion score 0.13277310924369748 - nodes in this community are weakly interconnected._
- **Why does `Db` connect `real-scan-benchmark.ts` to `Server-Start`, `identify.ts`, `Scan-Endpunkte und Anmeldung`, `Konfiguration und Abgleich-CLI`, `Demo-Daten`, `routes/catalog.ts`, `synthetic-photo.ts`, `TCGdex-Katalog`, `Visueller Suchindex`, `Preisabgleich`, `API-Typen und Client`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Darstellung und Theme` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._