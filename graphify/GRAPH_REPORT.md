# Graph Report - value  (2026-12-16)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1081 nodes · 2791 edges · 80 communities (50 shown, 30 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1db60e17`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Portfolio- und Profilansicht
- App-Start und Katalogstand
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
- Testdatenbank und Hilfen
- Abgleich-Tests
- Produktvision & Features
- API-Types-TS-Config
- App-TS-Config
- API-Typen und Client
- Build-Config
- App-Skripte
- Lasttest
- Kartendetail und Bausteine
- Docker-Compose (NAS)
- Paket: expo-font
- Währungsanzeige
- Scanner-Oberfläche
- Karte im Foto finden
- Paket: expo-image-manipulator
- Paket: expo-image-picker
- API-Abfragen der App
- Konfiguration und Abgleich-CLI
- Paket: expo-splash-screen
- Pool
- Demo-Daten
- Katalog speichern
- routes/catalog.ts
- [setId].tsx
- portfolio-snapshots.test.ts
- react-native-reanimated@4.7.1
- portfolio.ts
- synthetic-photo.ts
- react-native-svg
- CSS-Typen
- NAS-Update & Tailscale
- Visueller Suchindex
- Preisabgleich
- PgBouncer (offen)
- Ungetestet auf Geräten
- Bild-Fingerabdruck (Farbraster + Kanten)
- Paket: expo
- @value/api-types@*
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
- Messung mit echten Kartenbildern im 57.000er-Katalog
- Tab-Leiste
- Paket: react-native-gesture-handler
- Paket: react-native-safe-area-context
- Paket: react-native-screens
- Paket: react-native-worklets
- OCR-Pool SCAN_OCR_WORKERS & SCAN_RATE_PER_MINUTE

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
- `Dollar ↔ Euro per Tipp (EZB-Kurs)` --implements--> `Price()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/components/currency.tsx
- `Darstellung Dunkel/Hell/System` --implements--> `AppearanceProvider()`  [EXTRACTED]
  docs/DESIGN.md → apps/mobile/src/theme/appearance.tsx
- `PPT-Preise über TCGdex-ID zugeordnet` --implements--> `applyPrices()`  [EXTRACTED]
  docs/SCANNER.md → apps/server/src/sync/store.ts
- `Grading-Preise, Population & Elemente aus der Quelle` --implements--> `normalizeElement()`  [EXTRACTED]
  docs/ARCHITEKTUR.md → apps/server/src/domain/elements.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Katalog-Abgleich mit Pokemon Price Tracker** — arch_sync_process, arch_sync_mode, arch_credit_budget, arch_sync_runs, apps_server_src_sync_sync, apps_server_src_sources_price_source [EXTRACTED 1.00]
- **Skalierungsentscheidungen** — arch_stateless_api, arch_etag_cdn, arch_partition_collection, arch_partition_price_history, arch_batch_unnest, arch_server_only_provider [EXTRACTED 1.00]
- **Scan-Erkennungspipeline** — scan_fingerprint, scan_ocr_tesseract, scan_signal_weighting, apps_server_src_scan_identify, apps_server_src_scan_ocr, apps_server_src_scan_image [EXTRACTED 1.00]

## Communities (80 total, 30 thin omitted)

### Community 0 - "Portfolio- und Profilansicht"
Cohesion: 0.17
Nodes (27): useFavorites(), useProfile(), Direction, DIRECTIONS, MarktScreen(), PERIODS, styles, useDebounced() (+19 more)

### Community 1 - "App-Start und Katalogstand"
Cohesion: 0.16
Nodes (15): Db, createExchangeRates(), ECB_DAILY_URL, ExchangeRates, parseEcbUsdRate(), AppOptions, buildApp(), CatalogVersion (+7 more)

### Community 2 - "identify.ts"
Cohesion: 0.11
Nodes (34): CandidateDetails, CandidateFacts, clamp(), decide(), Identification, identifyImage(), scoreCandidate(), ScoredCandidate (+26 more)

### Community 3 - "Scan-Endpunkte und Anmeldung"
Cohesion: 0.14
Nodes (18): Props, withTransaction(), Authenticator, createAnonymousUser(), createAuthenticator(), hashToken(), badRequest(), HttpError (+10 more)

### Community 4 - "Darstellung und Theme"
Cohesion: 0.19
Nodes (14): queryClient, RootLayout(), Themed(), CurrencyProvider(), load(), save(), AppearanceContext, AppearancePreference (+6 more)

### Community 5 - "Expo-App-Konfiguration"
Cohesion: 0.08
Nodes (25): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, predictiveBackGestureEnabled, reactCompiler, typedRoutes (+17 more)

### Community 6 - "Preisquelle PPT"
Cohesion: 0.06
Nodes (53): ALIASES, ELEMENTS, normalizeElement(), CARDMARKET_PRICE_GUIDE_URL, CardmarketPrice, CardmarketPriceGuide, euro(), fetchPriceGuide() (+45 more)

### Community 7 - "CI-Pipeline"
Cohesion: 0.08
Nodes (25): runs-on, services, steps, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, TEST_DATABASE_URL, jobs (+17 more)

### Community 8 - "Achievements und Ränge"
Cohesion: 0.24
Nodes (8): ACHIEVEMENTS, CollectionStats, Definition, evaluateAchievements(), TIERS, Achievement, AchievementTier, Element

### Community 9 - "Docker Compose"
Cohesion: 0.12
Nodes (16): environment, healthcheck, image, ports, volumes, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER (+8 more)

### Community 10 - "App-Abhängigkeiten"
Cohesion: 0.12
Nodes (16): dependencies, expo-camera@~58.0.14, expo-constants@~58.0.16, expo-image@~58.0.18, expo-router@~58.0.31, expo-secure-store@~58.0.3, expo-status-bar@~58.0.5, expo-symbols@~58.0.5 (+8 more)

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
Cohesion: 0.14
Nodes (23): cardImageUrl(), cardmarketProductId(), cardText(), catalogId(), CatalogLanguage, isDigitalOnly(), LANGUAGE_NAMES, mapTcgdexCard() (+15 more)

### Community 17 - "App-Pakete Expo"
Cohesion: 0.16
Nodes (13): expo-system-ui@~58.0.7, react-native-web@~0.21.4, devDependencies, @types/react@~19.3.0, typescript@~6.0.3, typescript, main, name (+5 more)

### Community 18 - "API-Vertrag Paket"
Cohesion: 0.18
Nodes (11): description, devDependencies, typescript@~6.0.3, typescript, main, name, private, scripts (+3 more)

### Community 19 - "Tab-Navigation"
Cohesion: 0.33
Nodes (5): MarktLayout(), PortfolioLayout(), ProfilLayout(), SammlungLayout(), TabStack()

### Community 20 - "Testdatenbank und Hilfen"
Cohesion: 0.18
Nodes (8): CATALOG_LANGUAGES, createTcgdexClient(), config, db, removeDemoCatalog(), db, fakeTcgdex(), fixture

### Community 21 - "Abgleich-Tests"
Cohesion: 0.13
Nodes (11): PriceSource, SourceCard, SourceGrader, SourcePrinting, SourceSet, runPopulationSync(), db, listCardsInSet() (+3 more)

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
Cohesion: 0.13
Nodes (26): rankForLevel(), isElement(), cardXp(), RARITY_TIERS, rarityTier(), scoreTrack(), VINTAGE_BEFORE, XP_BY_TIER (+18 more)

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
Cohesion: 0.16
Nodes (32): GradeBlock(), KarteScreen(), Mode, StepButton(), styles, AppText(), CardRow(), Row() (+24 more)

### Community 30 - "Docker-Compose (NAS)"
Cohesion: 0.05
Nodes (46): build, depends_on, environment, restart, context, dockerfile, build, command (+38 more)

### Community 32 - "Währungsanzeige"
Cohesion: 0.17
Nodes (17): AppTextProps, Props, styles, CurrencyContext, CurrencyState, Display, Price(), PriceProps (+9 more)

### Community 33 - "Scanner-Oberfläche"
Cohesion: 0.19
Nodes (23): GuideOverlay(), AreaChart(), ChartProps, Ring(), RingProps, smoothPath(), Sparkline(), styles (+15 more)

### Community 34 - "Karte im Foto finden"
Cohesion: 0.36
Nodes (5): CardFrame, cropToCard(), findCardFrame(), identifyCard(), sharp

### Community 37 - "API-Abfragen der App"
Cohesion: 0.07
Nodes (42): API_URL, ApiRequestError, request(), RequestOptions, invalidateCollection(), keys, SetQuantityInput, useCard() (+34 more)

### Community 38 - "Konfiguration und Abgleich-CLI"
Cohesion: 0.08
Nodes (27): Config, csv(), loadConfig(), schema, config, db, migrate(), createPool() (+19 more)

### Community 41 - "Demo-Daten"
Cohesion: 0.21
Nodes (12): demoCardSvg(), demoNames, DemoTheme, demoThemes, escapeXml(), random(), demoCards(), demoGrades() (+4 more)

### Community 42 - "Katalog speichern"
Cohesion: 0.31
Nodes (9): DbClient, applyPrices(), numberSort(), priceTargets(), Queryable, upsertCards(), upsertCatalogCards(), upsertGrades() (+1 more)

### Community 43 - "routes/catalog.ts"
Cohesion: 0.11
Nodes (22): Props, byGradeDesc(), CardRow, registerCatalogRoutes(), computeMovers(), SetRow, toCard(), toPrice() (+14 more)

### Community 44 - "[setId].tsx"
Cohesion: 0.23
Nodes (12): useOwnedInSet(), Filter, FILTERS, SetScreen(), styles, CardTile, shortNumber(), styles (+4 more)

### Community 45 - "portfolio-snapshots.test.ts"
Cohesion: 0.25
Nodes (3): resetData(), db, vitest

### Community 47 - "portfolio.ts"
Cohesion: 0.20
Nodes (11): CARD_COLUMNS, isRange(), RANGE_DAYS, registerPortfolioRoutes(), round2(), Portfolio-Tagesstände per Trigger (portfolio_snapshots), Currency, FavoriteResponse (+3 more)

### Community 48 - "synthetic-photo.ts"
Cohesion: 0.21
Nodes (14): computeMissingFingerprints(), fingerprint(), loadImage(), normalize(), quantize(), fingerprintImageUrl(), db, difficulty (+6 more)

### Community 51 - "NAS-Update & Tailscale"
Cohesion: 0.24
Nodes (9): compose(), git_(), log(), PATH, update.sh script, Einrichten und aktualisieren, Katalog und Preise, valUE auf der Synology (Docker) und über Tailscale (+1 more)

### Community 53 - "Preisabgleich"
Cohesion: 0.19
Nodes (20): seedDemo(), cardPrice(), priceForPrinting(), ExportPrintingRow, CardmarketSyncOptions, runCardmarketSync(), bumpCatalogVersion(), refreshCardCounts() (+12 more)

### Community 57 - "Bild-Fingerabdruck (Farbraster + Kanten)"
Cohesion: 0.50
Nodes (3): Tabelle sync_runs, Gelerntes Bildmodell (CLIP) – nächster Schritt, Bild-Fingerabdruck (Farbraster + Kanten)

### Community 63 - "[cardId].tsx"
Cohesion: 0.08
Nodes (38): APPEARANCE, levelProgress(), styles, SetCard(), styles, View_, VIEWS, RowProps (+30 more)

### Community 66 - "real-scan-benchmark.ts"
Cohesion: 0.11
Nodes (12): here, migrationsDir, FINGERPRINT_DIM, BenchCard, { cards, photos }, COMMON, db, difficulty (+4 more)

### Community 70 - "app-tabs.web.tsx"
Cohesion: 0.24
Nodes (10): AppTabs(), Bar(), Narrow, ScanButton(), styles, TabButton(), useNarrow(), WebSymbol (+2 more)

### Community 73 - "Messung mit echten Kartenbildern im 57.000er-Katalog"
Cohesion: 0.40
Nodes (4): Scan-Benchmark mit simulierten Fotos, Messung mit echten Kartenbildern im 57.000er-Katalog, Testsatz mit 200 Karten (PokéWiki, pokemontcg.io), Messung mit allen Bisaflor-Varianten

## Knowledge Gaps
- **13 isolated node(s):** `expo/tsconfig.base`, `./tsconfig.json`, `PATH`, `Rate-Limit-Zähler in Redis (offen)`, `Achievements & Profil-Schmuck (geplant)` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 361 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `scripts` connect `Server-Skripte` to `Server-Dev-Abhängigkeiten`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base`, `./tsconfig.json`, `PATH` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `identify.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11295681063122924 - nodes in this community are weakly interconnected._
- **Why does `fastify` connect `App-Start und Katalogstand` to `identify.ts`, `Scan-Endpunkte und Anmeldung`, `routes/catalog.ts`, `Server-Abhängigkeiten`, `Server-Dev-Abhängigkeiten`, `portfolio.ts`, `API-Typen und Client`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Scan-Endpunkte und Anmeldung` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `portfolio-snapshots.test.ts` to `App-Start und Katalogstand`, `Karte im Foto finden`, `identify.ts`, `Preisquelle PPT`, `Server-Dev-Abhängigkeiten`, `Testdatenbank und Hilfen`, `Abgleich-Tests`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Expo-App-Konfiguration` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._