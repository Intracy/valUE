# Graph Report - value  (2026-12-16)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1078 nodes · 2777 edges · 70 communities (51 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `61d7115a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Portfolio- und Profilansicht
- ecb.ts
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
- mobile/package.json
- API-Vertrag Paket
- Tab-Navigation
- Testdatenbank und Hilfen
- sync.test.ts
- Produktvision & Features
- API-Types-TS-Config
- App-TS-Config
- API-Typen und Client
- Build-Config
- App-Skripte
- Lasttest
- [cardId].tsx
- Docker-Compose (NAS)
- Paket: expo-font
- Währungsanzeige
- Scanner-Oberfläche
- Karte im Foto finden
- Paket: expo-image-manipulator
- Paket: expo-image-picker
- Kamera und Zuschnitt
- Konfiguration und Abgleich-CLI
- Paket: expo-splash-screen
- ocr.ts
- Demo-Kartenbilder
- queries.ts
- routes/catalog.ts
- [setId].tsx
- Zweite Stufe: Kartenmerkmale (Nummer, Jahr, Attacken, KP, Illustrator)
- react-native-reanimated@4.7.1
- portfolio.ts
- synthetic-photo.ts
- react-native-svg
- CSS-Typen
- NAS-Update & Tailscale
- Visueller Suchindex
- sync.ts
- PgBouncer (offen)
- Ungetestet auf Geräten
- Paket: expo-camera
- Paket: expo-constants
- @value/api-types@*
- Paket: expo-system-ui
- Paket: pg
- Paket: Tesseract Japanisch
- [cardId].tsx
- catalog-cli.ts
- real-scan-benchmark.ts
- Systemkamera im Browser
- app-tabs.web.tsx
- sync/cardmarket.ts
- Tab-Leiste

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
- `Dollar ↔ Euro per Tipp (EZB-Kurs)` --implements--> `Price()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/components/currency.tsx
- `Darstellung Dunkel/Hell/System` --implements--> `AppearanceProvider()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/theme/appearance.tsx
- `Grading-Preise, Population & Elemente aus der Quelle` --implements--> `runPopulationSync()`  [EXTRACTED]
  docs/ARCHITEKTUR.md → apps/server/src/sync/population.ts
- `PPT-Preise über TCGdex-ID zugeordnet` --implements--> `applyPrices()`  [EXTRACTED]
  docs/SCANNER.md → apps/server/src/sync/store.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Katalog-Abgleich mit Pokemon Price Tracker** — arch_sync_process, arch_sync_mode, arch_credit_budget, arch_sync_runs, apps_server_src_sync_sync, apps_server_src_sources_price_source [EXTRACTED 1.00]
- **Skalierungsentscheidungen** — arch_stateless_api, arch_etag_cdn, arch_partition_collection, arch_partition_price_history, arch_batch_unnest, arch_server_only_provider [EXTRACTED 1.00]
- **Scan-Erkennungspipeline** — scan_fingerprint, scan_ocr_tesseract, scan_signal_weighting, apps_server_src_scan_identify, apps_server_src_scan_ocr, apps_server_src_scan_image [EXTRACTED 1.00]

## Communities (70 total, 19 thin omitted)

### Community 0 - "Portfolio- und Profilansicht"
Cohesion: 0.19
Nodes (35): useProfile(), GradeBlock(), KarteScreen(), StepButton(), MarktScreen(), PortfolioScreen(), RANGES, Stat() (+27 more)

### Community 1 - "ecb.ts"
Cohesion: 0.32
Nodes (6): createExchangeRates(), ECB_DAILY_URL, ExchangeRates, parseEcbUsdRate(), Dollar ↔ Euro per Tipp (EZB-Kurs), ExchangeRateResponse

### Community 2 - "identify.ts"
Cohesion: 0.19
Nodes (21): CandidateDetails, CandidateFacts, clamp(), decide(), Identification, identifyImage(), scoreCandidate(), ScoredCandidate (+13 more)

### Community 3 - "Scan-Endpunkte und Anmeldung"
Cohesion: 0.13
Nodes (22): withTransaction(), AppOptions, buildApp(), Authenticator, createAnonymousUser(), createAuthenticator(), hashToken(), createCatalogVersion() (+14 more)

### Community 4 - "Darstellung und Theme"
Cohesion: 0.15
Nodes (17): expo-secure-store@~58.0.3, expo-status-bar@~58.0.5, @tanstack/react-query@^5.107.1, queryClient, RootLayout(), Themed(), AppearanceContext, AppearancePreference (+9 more)

### Community 5 - "Expo-App-Konfiguration"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, reactCompiler, typedRoutes (+17 more)

### Community 6 - "Preisquelle PPT"
Cohesion: 0.06
Nodes (58): ALIASES, ELEMENTS, normalizeElement(), CARDMARKET_PRICE_GUIDE_URL, CardmarketPrice, CardmarketPriceGuide, euro(), fetchPriceGuide() (+50 more)

### Community 7 - "CI-Pipeline"
Cohesion: 0.08
Nodes (25): runs-on, services, steps, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, TEST_DATABASE_URL, jobs (+17 more)

### Community 8 - "Achievements und Ränge"
Cohesion: 0.22
Nodes (9): ACHIEVEMENTS, CollectionStats, Definition, evaluateAchievements(), rankForLevel(), TIERS, Achievement, AchievementTier (+1 more)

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
Cohesion: 0.13
Nodes (25): cardImageUrl(), cardmarketProductId(), cardText(), catalogId(), CatalogLanguage, isDigitalOnly(), LANGUAGE_NAMES, mapTcgdexCard() (+17 more)

### Community 17 - "mobile/package.json"
Cohesion: 0.10
Nodes (21): expo-device@~58.0.5, @expo/ui@~58.0.28, expo-web-browser@~58.0.8, react-native-safe-area-context@~5.11.1, react-native-screens@~4.30.1, react-native-worklets@0.13.0, devDependencies, @types/react@~19.3.0 (+13 more)

### Community 18 - "API-Vertrag Paket"
Cohesion: 0.18
Nodes (11): description, devDependencies, typescript@~6.0.3, typescript, main, name, private, scripts (+3 more)

### Community 19 - "Tab-Navigation"
Cohesion: 0.33
Nodes (5): MarktLayout(), PortfolioLayout(), ProfilLayout(), SammlungLayout(), TabStack()

### Community 20 - "Testdatenbank und Hilfen"
Cohesion: 0.13
Nodes (11): createTcgdexClient(), db, fakeTcgdex(), fixture, setup(), resetData(), testDatabaseUrl(), testDb() (+3 more)

### Community 21 - "sync.test.ts"
Cohesion: 0.16
Nodes (7): Db, PriceSource, runPopulationSync(), upsertGrades(), db, options, sets

### Community 22 - "Produktvision & Features"
Cohesion: 0.40
Nodes (6): Achievements & Profil-Schmuck (geplant), Anmeldung, Abo & Einmalkauf (geplant), Master-Set-Ansicht, Restkosten fehlender Karten, Sammelscore & Vintage-Score (XP), valUE (Sammel-App)

### Community 23 - "API-Types-TS-Config"
Cohesion: 0.22
Nodes (8): compilerOptions, module, moduleResolution, noEmit, skipLibCheck, strict, target, include

### Community 24 - "App-TS-Config"
Cohesion: 0.25
Nodes (7): compilerOptions, paths, strict, extends, include, @/assets/*, expo/tsconfig.base

### Community 25 - "API-Typen und Client"
Cohesion: 0.10
Nodes (33): Props, Props, Props, isElement(), cardXp(), RARITY_TIERS, rarityTier(), scoreTrack() (+25 more)

### Community 26 - "Build-Config"
Cohesion: 0.25
Nodes (7): compilerOptions, noEmit, outDir, rootDir, extends, include, ./tsconfig.json

### Community 27 - "App-Skripte"
Cohesion: 0.29
Nodes (7): scripts, android, ios, lint, start, typecheck, web

### Community 28 - "Lasttest"
Cohesion: 0.33
Nodes (5): autocannon@^8.0.0, authed(), etag, token(), autocannon

### Community 29 - "[cardId].tsx"
Cohesion: 0.16
Nodes (20): styles, CardTile, shortNumber(), styles, isShiny(), rarityTier(), ElementBadge(), Stars() (+12 more)

### Community 30 - "Docker-Compose (NAS)"
Cohesion: 0.05
Nodes (46): build, depends_on, environment, restart, context, dockerfile, build, command (+38 more)

### Community 32 - "Währungsanzeige"
Cohesion: 0.23
Nodes (12): useExchangeRate(), AppTextProps, CurrencyContext, CurrencyProvider(), CurrencyState, Display, load(), PriceProps (+4 more)

### Community 33 - "Scanner-Oberfläche"
Cohesion: 0.20
Nodes (22): GuideOverlay(), AreaChart(), ChartProps, Ring(), RingProps, smoothPath(), Sparkline(), styles (+14 more)

### Community 34 - "Karte im Foto finden"
Cohesion: 0.43
Nodes (4): CardFrame, cropToCard(), findCardFrame(), sharp

### Community 37 - "Kamera und Zuschnitt"
Cohesion: 0.13
Nodes (19): useScanCard(), LIVE_CAMERA, messageFor(), Phase, RoundButton(), ScanScreen(), styles, TAB_BAR (+11 more)

### Community 38 - "Konfiguration und Abgleich-CLI"
Cohesion: 0.08
Nodes (26): Config, csv(), loadConfig(), schema, config, db, here, migrate() (+18 more)

### Community 40 - "ocr.ts"
Cohesion: 0.13
Nodes (11): createOcrPool(), createPool(), DIGIT_FIXES, langPath(), LowerFacts, OcrResult, parseJapaneseName(), Pool (+3 more)

### Community 41 - "Demo-Kartenbilder"
Cohesion: 0.38
Nodes (6): demoCardSvg(), demoNames, DemoTheme, demoThemes, escapeXml(), random()

### Community 42 - "queries.ts"
Cohesion: 0.14
Nodes (23): API_URL, ApiRequestError, request(), RequestOptions, invalidateCollection(), keys, SetQuantityInput, useCard() (+15 more)

### Community 43 - "routes/catalog.ts"
Cohesion: 0.13
Nodes (19): CatalogVersion, byGradeDesc(), CardRow, registerCatalogRoutes(), computeMovers(), SetRow, toCard(), toPrice() (+11 more)

### Community 44 - "[setId].tsx"
Cohesion: 0.22
Nodes (12): useOwnedInSet(), useSetQuantity(), Filter, FILTERS, SetScreen(), styles, successFeedback(), tapFeedback() (+4 more)

### Community 45 - "Zweite Stufe: Kartenmerkmale (Nummer, Jahr, Attacken, KP, Illustrator)"
Cohesion: 0.22
Nodes (8): scoreDetails(), digitTokens(), matchPrintedNumber(), parseHp(), Scan-Benchmark mit simulierten Fotos, Messung mit echten Kartenbildern im 57.000er-Katalog, Echtes Foto: Venusaur Base Set 2, Messung mit allen Bisaflor-Varianten

### Community 47 - "portfolio.ts"
Cohesion: 0.20
Nodes (11): CARD_COLUMNS, isRange(), RANGE_DAYS, registerPortfolioRoutes(), round2(), Portfolio-Tagesstände per Trigger (portfolio_snapshots), Currency, FavoriteResponse (+3 more)

### Community 48 - "synthetic-photo.ts"
Cohesion: 0.25
Nodes (9): loadImage(), db, difficulty, ocr, variants, clipToCanvas(), PhotoOptions, rng() (+1 more)

### Community 51 - "NAS-Update & Tailscale"
Cohesion: 0.24
Nodes (9): compose(), git_(), log(), PATH, update.sh script, Einrichten und aktualisieren, Katalog und Preise, valUE auf der Synology (Docker) und über Tailscale (+1 more)

### Community 53 - "sync.ts"
Cohesion: 0.16
Nodes (27): DbClient, demoCards(), demoGrades(), demoSets, ELEMENT_CYCLE, RARITIES, seedDemo(), SourceCard (+19 more)

### Community 63 - "[cardId].tsx"
Cohesion: 0.08
Nodes (53): useFavorites(), Mode, styles, Direction, DIRECTIONS, PERIODS, styles, useDebounced() (+45 more)

### Community 64 - "catalog-cli.ts"
Cohesion: 0.27
Nodes (7): computeMissingFingerprints(), quantize(), CATALOG_LANGUAGES, fingerprintImageUrl(), config, db, removeDemoCatalog()

### Community 66 - "real-scan-benchmark.ts"
Cohesion: 0.12
Nodes (12): FINGERPRINT_DIM, BenchCard, { cards, photos }, COMMON, db, difficulty, [dir, fillerArg, variantsArg, difficultyArg], fillers (+4 more)

### Community 70 - "app-tabs.web.tsx"
Cohesion: 0.33
Nodes (8): AppTabs(), Bar(), Narrow, ScanButton(), styles, TabButton(), useNarrow(), WebSymbol

### Community 73 - "sync/cardmarket.ts"
Cohesion: 0.38
Nodes (6): cardPrice(), priceForPrinting(), CardmarketSyncOptions, runCardmarketSync(), SYNC_LOCK, SyncResult

## Knowledge Gaps
- **13 isolated node(s):** `expo/tsconfig.base`, `./tsconfig.json`, `PATH`, `Rate-Limit-Zähler in Redis (offen)`, `Achievements & Profil-Schmuck (geplant)` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 361 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Server-Skripte` to `Server-Dev-Abhängigkeiten`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base`, `./tsconfig.json`, `PATH` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Scan-Endpunkte und Anmeldung` be split into smaller, more focused modules?**
  _Cohesion score 0.12701612903225806 - nodes in this community are weakly interconnected._
- **Why does `fastify` connect `Scan-Endpunkte und Anmeldung` to `identify.ts`, `routes/catalog.ts`, `Server-Abhängigkeiten`, `Server-Dev-Abhängigkeiten`, `portfolio.ts`, `Testdatenbank und Hilfen`, `API-Typen und Client`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Darstellung und Theme` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `[cardId].tsx` to `Portfolio- und Profilansicht`, `Scanner-Oberfläche`, `Währungsanzeige`, `Darstellung und Theme`, `Kamera und Zuschnitt`, `app-tabs.web.tsx`, `App-Abhängigkeiten`, `queries.ts`, `[setId].tsx`, `mobile/package.json`, `[cardId].tsx`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Expo-App-Konfiguration` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._