# Graph Report - value  (2026-12-16)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1073 nodes · 2764 edges · 72 communities (53 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `68d8c15d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AppText
- Wechselkurs und App-Optionen
- identify.ts
- Sammlungs-Ansicht
- Darstellung und Theme
- Expo-App-Konfiguration
- Preisquelle PPT
- CI-Pipeline
- Katalog-Endpunkte
- Docker Compose
- App-Abhängigkeiten
- Server-Abhängigkeiten
- Server-TypeScript-Config
- Root-Workspace
- Server-Dev-Abhängigkeiten
- Server-Skripte
- TCGdex-Katalog
- mobile/package.json
- API-Vertrag Paket
- Tab-Navigation
- Abgleich-Tests
- Währungsanzeige
- Produktvision & Features
- API-Types-TS-Config
- App-TS-Config
- API-Abfragen der App
- Build-Config
- App-Skripte
- Lasttest
- Scan-Ergebnisblatt
- Docker-Compose (NAS)
- Paket: expo-font
- Scan-Endpunkte und Fehler
- Scanner-Oberfläche
- Karte im Foto finden
- Paket: expo-image-manipulator
- Paket: expo-image-picker
- Kamera und Zuschnitt
- Konfiguration und Abgleich-CLI
- Paket: expo-splash-screen
- ocr.ts
- Demo-Kartenmotive
- Cardmarket-Euro-Preise
- Kartendetail und Portfolio
- Scanner-Benchmark
- Zweite Stufe: Kartenmerkmale (Nummer, Jahr, Attacken, KP, Illustrator)
- Erfolge und Abzeichen
- Sammlung und Fortschritt
- Simulierte Fotos
- Visueller Suchindex
- CSS-Typen
- NAS-Update & Tailscale
- API-Vertrag Typen
- sync.ts
- PgBouncer (offen)
- Ungetestet auf Geräten
- Set-Ansicht
- Bildaufbereitung Scanner
- Paket: expo-camera
- Tab-Layout
- Paket: expo-constants
- Paket: react-native-reanimated
- profil/index.tsx
- Paket: react-native-svg
- Paket: api-types
- real-scan-benchmark.ts
- Systemkamera im Browser
- Web-Tableiste
- Paket: expo-system-ui
- Paket: pg
- Paket: Tesseract Japanisch

## God Nodes (most connected - your core abstractions)
1. `usePalette()` - 54 edges
2. `AppText()` - 47 edges
3. `KarteScreen()` - 31 edges
4. `react-native` - 27 edges
5. `HoloFill()` - 25 edges
6. `Db` - 22 edges
7. `ProfilScreen()` - 22 edges
8. `PortfolioScreen()` - 21 edges
9. `react` - 20 edges
10. `identifyImage()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `App ruft Anbieter nie direkt` --rationale_for--> `PriceSource`  [INFERRED]
  docs/ARCHITEKTUR.md → apps/server/src/sources/price-source.ts
- `Grading-Preise, Population & Elemente aus der Quelle` --implements--> `normalizeElement()`  [EXTRACTED]
  docs/ARCHITEKTUR.md → apps/server/src/domain/elements.ts
- `Darstellung Dunkel/Hell/System` --implements--> `AppearanceProvider()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/theme/appearance.tsx
- `Dollar ↔ Euro per Tipp (EZB-Kurs)` --implements--> `Price()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/components/currency.tsx
- `PPT-Preise über TCGdex-ID zugeordnet` --implements--> `applyPrices()`  [EXTRACTED]
  docs/SCANNER.md → apps/server/src/sync/store.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Katalog-Abgleich mit Pokemon Price Tracker** — arch_sync_process, arch_sync_mode, arch_credit_budget, arch_sync_runs, apps_server_src_sync_sync, apps_server_src_sources_price_source [EXTRACTED 1.00]
- **Skalierungsentscheidungen** — arch_stateless_api, arch_etag_cdn, arch_partition_collection, arch_partition_price_history, arch_batch_unnest, arch_server_only_provider [EXTRACTED 1.00]
- **Scan-Erkennungspipeline** — scan_fingerprint, scan_ocr_tesseract, scan_signal_weighting, apps_server_src_scan_identify, apps_server_src_scan_ocr, apps_server_src_scan_image [EXTRACTED 1.00]

## Communities (72 total, 19 thin omitted)

### Community 0 - "AppText"
Cohesion: 0.16
Nodes (26): useFavorites(), Direction, DIRECTIONS, MarktScreen(), PERIODS, styles, useDebounced(), APPEARANCE (+18 more)

### Community 1 - "Wechselkurs und App-Optionen"
Cohesion: 0.13
Nodes (16): createExchangeRates(), ECB_DAILY_URL, ExchangeRates, parseEcbUsdRate(), AppOptions, buildApp(), createAuthenticator(), CatalogVersion (+8 more)

### Community 2 - "identify.ts"
Cohesion: 0.23
Nodes (12): CandidateDetails, CandidateFacts, clamp(), decide(), Identification, scoreCandidate(), ScoredCandidate, SCORING (+4 more)

### Community 3 - "Sammlungs-Ansicht"
Cohesion: 0.24
Nodes (9): styles, View_, VIEWS, scrollProps, styles, MAX_CONTENT_WIDTH, Tab-Leiste Portfolio · Sammlung · Scan · Markt · Profil, expo-router (+1 more)

### Community 4 - "Darstellung und Theme"
Cohesion: 0.15
Nodes (17): expo-secure-store@~58.0.3, expo-status-bar@~58.0.5, @tanstack/react-query@^5.107.1, queryClient, RootLayout(), Themed(), AppearanceContext, AppearancePreference (+9 more)

### Community 5 - "Expo-App-Konfiguration"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, reactCompiler, typedRoutes (+17 more)

### Community 6 - "Preisquelle PPT"
Cohesion: 0.06
Nodes (54): CARDMARKET_PRICE_GUIDE_URL, CardmarketPrice, CardmarketPriceGuide, euro(), fetchPriceGuide(), firstPrice(), mapCardmarketEntry(), parsePriceGuide() (+46 more)

### Community 7 - "CI-Pipeline"
Cohesion: 0.08
Nodes (25): runs-on, services, steps, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, TEST_DATABASE_URL, jobs (+17 more)

### Community 8 - "Katalog-Endpunkte"
Cohesion: 0.11
Nodes (21): ALIASES, ELEMENTS, isElement(), byGradeDesc(), CARD_COLUMNS, CardRow, registerCatalogRoutes(), computeMovers() (+13 more)

### Community 9 - "Docker Compose"
Cohesion: 0.12
Nodes (16): environment, healthcheck, image, ports, volumes, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER (+8 more)

### Community 10 - "App-Abhängigkeiten"
Cohesion: 0.10
Nodes (20): dependencies, expo@~58.0.25, expo-glass-effect@~58.0.5, expo-haptics@~58.0.8, expo-image@~58.0.18, expo-linking@~58.0.17, expo-router@~58.0.31, expo-symbols@~58.0.5 (+12 more)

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
Cohesion: 0.12
Nodes (26): normalizeElement(), cardImageUrl(), cardmarketProductId(), cardText(), catalogId(), CatalogLanguage, isDigitalOnly(), LANGUAGE_NAMES (+18 more)

### Community 17 - "mobile/package.json"
Cohesion: 0.10
Nodes (21): expo-device@~58.0.5, @expo/ui@~58.0.28, expo-web-browser@~58.0.8, react-native-safe-area-context@~5.11.1, react-native-screens@~4.30.1, react-native-worklets@0.13.0, devDependencies, @types/react@~19.3.0 (+13 more)

### Community 18 - "API-Vertrag Paket"
Cohesion: 0.18
Nodes (11): description, devDependencies, typescript@~6.0.3, typescript, main, name, private, scripts (+3 more)

### Community 19 - "Tab-Navigation"
Cohesion: 0.33
Nodes (5): MarktLayout(), PortfolioLayout(), ProfilLayout(), SammlungLayout(), TabStack()

### Community 20 - "Abgleich-Tests"
Cohesion: 0.13
Nodes (10): PriceSource, runPopulationSync(), bumpCatalogVersion(), upsertGrades(), resetData(), db, options, sets (+2 more)

### Community 21 - "Währungsanzeige"
Cohesion: 0.18
Nodes (16): useExchangeRate(), AppTextProps, CurrencyContext, CurrencyProvider(), CurrencyState, Display, load(), PriceProps (+8 more)

### Community 22 - "Produktvision & Features"
Cohesion: 0.40
Nodes (6): Achievements & Profil-Schmuck (geplant), Anmeldung, Abo & Einmalkauf (geplant), Master-Set-Ansicht, Restkosten fehlender Karten, Sammelscore & Vintage-Score (XP), valUE (Sammel-App)

### Community 23 - "API-Types-TS-Config"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, noEmit, skipLibCheck, strict, target, include

### Community 24 - "App-TS-Config"
Cohesion: 0.25
Nodes (7): compilerOptions, paths, strict, extends, include, @/assets/*, expo/tsconfig.base

### Community 25 - "API-Abfragen der App"
Cohesion: 0.11
Nodes (28): API_URL, ApiRequestError, request(), RequestOptions, invalidateCollection(), keys, SetQuantityInput, useCard() (+20 more)

### Community 26 - "Build-Config"
Cohesion: 0.25
Nodes (7): compilerOptions, noEmit, outDir, rootDir, extends, include, ./tsconfig.json

### Community 27 - "App-Skripte"
Cohesion: 0.29
Nodes (7): scripts, android, ios, lint, start, typecheck, web

### Community 28 - "Lasttest"
Cohesion: 0.33
Nodes (5): autocannon@^8.0.0, authed(), etag, token(), autocannon

### Community 29 - "Scan-Ergebnisblatt"
Cohesion: 0.29
Nodes (9): defaultPrinting(), initialStep(), matchLabel(), PrimaryButton(), ResultSheet(), Step, styles, TextButton() (+1 more)

### Community 30 - "Docker-Compose (NAS)"
Cohesion: 0.05
Nodes (46): build, depends_on, environment, restart, context, dockerfile, build, command (+38 more)

### Community 32 - "Scan-Endpunkte und Fehler"
Cohesion: 0.26
Nodes (10): withTransaction(), Authenticator, badRequest(), HttpError, notFound(), unauthorized(), registerScanRoutes(), ScanDeps (+2 more)

### Community 33 - "Scanner-Oberfläche"
Cohesion: 0.24
Nodes (19): GuideOverlay(), AreaChart(), Ring(), RingProps, smoothPath(), Sparkline(), styles, thin() (+11 more)

### Community 34 - "Karte im Foto finden"
Cohesion: 0.43
Nodes (4): CardFrame, cropToCard(), findCardFrame(), sharp

### Community 37 - "Kamera und Zuschnitt"
Cohesion: 0.13
Nodes (19): useScanCard(), LIVE_CAMERA, messageFor(), Phase, RoundButton(), ScanScreen(), styles, TAB_BAR (+11 more)

### Community 38 - "Konfiguration und Abgleich-CLI"
Cohesion: 0.08
Nodes (30): Config, csv(), loadConfig(), schema, config, db, here, migrate() (+22 more)

### Community 40 - "ocr.ts"
Cohesion: 0.14
Nodes (11): createPool(), DIGIT_FIXES, foldJapanese(), japaneseSimilarity(), langPath(), LowerFacts, OcrResult, parseCardName() (+3 more)

### Community 41 - "Demo-Kartenmotive"
Cohesion: 0.38
Nodes (6): demoCardSvg(), demoNames, DemoTheme, demoThemes, escapeXml(), random()

### Community 42 - "Cardmarket-Euro-Preise"
Cohesion: 0.14
Nodes (14): cardPrice(), priceForPrinting(), CATALOG_LANGUAGES, createTcgdexClient(), CardmarketSyncOptions, runCardmarketSync(), config, db (+6 more)

### Community 43 - "Kartendetail und Portfolio"
Cohesion: 0.21
Nodes (24): useProfile(), GradeBlock(), KarteScreen(), Mode, styles, PortfolioScreen(), RANGES, Stat() (+16 more)

### Community 44 - "Scanner-Benchmark"
Cohesion: 0.31
Nodes (7): computeMissingFingerprints(), quantize(), fingerprintImageUrl(), db, difficulty, ocr, variants

### Community 45 - "Zweite Stufe: Kartenmerkmale (Nummer, Jahr, Attacken, KP, Illustrator)"
Cohesion: 0.22
Nodes (8): scoreDetails(), digitTokens(), matchPrintedNumber(), parseHp(), Scan-Benchmark mit simulierten Fotos, Messung mit echten Kartenbildern im 57.000er-Katalog, Echtes Foto: Venusaur Base Set 2, Messung mit allen Bisaflor-Varianten

### Community 46 - "Erfolge und Abzeichen"
Cohesion: 0.24
Nodes (8): ACHIEVEMENTS, CollectionStats, Definition, rankForLevel(), TIERS, Achievement, AchievementTier, Element

### Community 47 - "Sammlung und Fortschritt"
Cohesion: 0.13
Nodes (20): evaluateAchievements(), cardXp(), RARITY_TIERS, rarityTier(), scoreTrack(), VINTAGE_BEFORE, XP_BY_TIER, createAnonymousUser() (+12 more)

### Community 48 - "Simulierte Fotos"
Cohesion: 0.53
Nodes (5): loadImage(), clipToCanvas(), PhotoOptions, rng(), syntheticPhoto()

### Community 51 - "NAS-Update & Tailscale"
Cohesion: 0.24
Nodes (9): compose(), git_(), log(), PATH, update.sh script, Einrichten und aktualisieren, Katalog und Preise, valUE auf der Synology (Docker) und über Tailscale (+1 more)

### Community 52 - "API-Vertrag Typen"
Cohesion: 0.11
Nodes (25): Props, Props, ChartProps, Props, isRange(), RANGE_DAYS, registerPortfolioRoutes(), round2() (+17 more)

### Community 53 - "sync.ts"
Cohesion: 0.15
Nodes (27): DbClient, demoCards(), demoGrades(), demoSets, ELEMENT_CYCLE, RARITIES, seedDemo(), SourceCard (+19 more)

### Community 57 - "Set-Ansicht"
Cohesion: 0.11
Nodes (22): useOwnedInSet(), Filter, FILTERS, SetScreen(), styles, CardTile, shortNumber(), styles (+14 more)

### Community 58 - "Bildaufbereitung Scanner"
Cohesion: 0.31
Nodes (8): identifyImage(), adaptiveThreshold(), binarize(), fingerprint(), invert(), normalize(), ocrRegions(), Texterkennung Tesseract (Name & Nummer)

### Community 63 - "profil/index.tsx"
Cohesion: 0.12
Nodes (19): SetCard(), ACHIEVEMENT_SYMBOLS, ButtonProps, IconButton(), SecondaryButton(), styles, useAppearance(), changeTints() (+11 more)

### Community 66 - "real-scan-benchmark.ts"
Cohesion: 0.13
Nodes (12): FINGERPRINT_DIM, BenchCard, { cards, photos }, COMMON, db, difficulty, [dir, fillerArg, variantsArg, difficultyArg], fillers (+4 more)

### Community 70 - "Web-Tableiste"
Cohesion: 0.18
Nodes (16): StepButton(), AppTabs(), Bar(), Narrow, ScanButton(), styles, TabButton(), useNarrow() (+8 more)

## Knowledge Gaps
- **13 isolated node(s):** `expo/tsconfig.base`, `./tsconfig.json`, `PATH`, `Rate-Limit-Zähler in Redis (offen)`, `Achievements & Profil-Schmuck (geplant)` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 357 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Server-Skripte` to `Server-Dev-Abhängigkeiten`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base`, `./tsconfig.json`, `PATH` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Wechselkurs und App-Optionen` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Why does `fastify` connect `Wechselkurs und App-Optionen` to `Scan-Endpunkte und Fehler`, `identify.ts`, `Katalog-Endpunkte`, `Server-Abhängigkeiten`, `Server-Dev-Abhängigkeiten`, `Sammlung und Fortschritt`, `API-Vertrag Typen`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Darstellung und Theme` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Why does `Db` connect `Konfiguration und Abgleich-CLI` to `Scan-Endpunkte und Fehler`, `Wechselkurs und App-Optionen`, `identify.ts`, `real-scan-benchmark.ts`, `Katalog-Endpunkte`, `Cardmarket-Euro-Preise`, `Scanner-Benchmark`, `Sammlung und Fortschritt`, `TCGdex-Katalog`, `Visueller Suchindex`, `API-Vertrag Typen`, `sync.ts`, `Abgleich-Tests`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Expo-App-Konfiguration` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._