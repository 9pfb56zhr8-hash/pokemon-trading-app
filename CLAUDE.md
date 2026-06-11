# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Expo versioned docs

Expo APIs change frequently. Before writing any Expo or React Native code, read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ — do not rely on training data for API shapes or behavior.

## Commands

```bash
npm start           # Start Expo dev server (Metro Bundler) — scan QR with Expo Go
npm run android     # Open in Android emulator
npm run web         # Open via Expo's web bundler
```

The **web demo** (`index.html`) needs no server — open it directly in a browser.

To start the server in a persistent terminal window on Windows (so it doesn't die when the shell closes):
```powershell
Start-Process "cmd.exe" -ArgumentList "/k cd /d `"C:\Users\izaia\OneDrive\Documents\Pokemon Trading App`" && npx expo start --clear"
```

To use `--tunnel` mode (phone on a different network than the dev machine), `@expo/ngrok` is already installed as a dev dependency. The directory name "Pokemon Trading App" has spaces, which breaks `npx create-expo-app .` — if scaffolding again, create in a valid-named subdirectory then move files up.

Install dependencies (peer dep conflicts require this flag):
```bash
npm install --legacy-peer-deps
npx expo install --fix   # auto-resolves correct SDK-compatible versions
```

## Critical version constraints

- **Expo SDK: 54.0.0** — must exactly match the Expo Go version installed on the test device
- **React Native: 0.81.5** — confirmed via `npx expo install --fix`; earlier attempts with 0.76.x caused TurboModule crashes
- **React: 19.1.0**
- `"newArchEnabled": false` in `app.json` — required to prevent TurboModule/Turbo Registry crashes on iOS

## Architecture

Two parallel implementations of the same trading demo:

| Entry | Stack | When to use |
|---|---|---|
| `App.tsx` → `index.ts` | Expo 54 + React Native 0.81.5 + React Navigation v7 | Mobile app via Expo Go |
| `index.html` | Vanilla HTML/CSS/JS, no build step | Quick browser demo |

The two implementations share the same data model and design language but **do not share code** — `index.html` inlines its own copy.

### Data layer — `src/data/pokemon.ts`

Single source of truth for all types and hardcoded data. Key exports:

- **Types**: `PokemonCard`, `TradeOffer`, `BuyListing`, `CardEvent`, `WatchItem`, `PortfolioPoint`, `PokemonType`, `Rarity`
- **Color maps**: `TYPE_COLORS`, `RARITY_COLORS`, `RARITY_STARS`
- **`spriteUrl(id)`** — returns PokeAPI CDN URL (`raw.githubusercontent.com/PokeAPI/sprites/...`) for official artwork
- **Data arrays**: `myCollection` (6 cards), `marketplace` (4 trade offers), `buyListings` (6 listings), `cardEvents` (5 events), `defaultWatchlist` (3 items), `cardCatalog` (30 cards for search), `portfolioHistoryByPeriod` (chart data for 1D/1W/1M/3M/YTD/ALL)

### Shared theme — `src/theme.ts`

All color tokens. Import `colors` rather than hardcoding hex values in screens.

### Navigation — `App.tsx`

`NavigationContainer` with a single `createBottomTabNavigator`. Six tabs using `@expo/vector-icons` Ionicons:

| Tab label | Screen | Active icon |
|---|---|---|
| Portfolio | `PortfolioScreen` | bar-chart |
| Market | `MarketplaceScreen` | storefront |
| Search | `SearchScreen` | search |
| Events | `EventsScreen` | calendar |
| Watchlist | `WatchlistScreen` | bookmark |
| Account | `AccountScreen` | person-circle |

Tab bar: `paddingTop: 6, paddingBottom: 10` — no fixed `height` (lets React Navigation + safe-area-context auto-size per device, avoids empty bottom gap on iPhone).

### Screens (`src/screens/`)

No global state — all state is local `useState` per screen, does not persist across reloads.

- **`PortfolioScreen`** — SVG area/line chart via `react-native-svg`, 6 period tabs, top holdings horizontal scroll, live prices via `setInterval` every 2.8s, pulsing LIVE badge via `Animated.loop`
- **`MarketplaceScreen`** — Trade tab (full card-frame trade offers) + Buy tab (2-column FlatList grid with discount badges)
- **`SearchScreen`** — Real-time name filtering via `useMemo` over `cardCatalog`; no type filter chips
- **`EventsScreen`** — Static list of 5 local events, color-coded by Convention / Local Shop / Tournament
- **`WatchlistScreen`** — Animated slide-in alert banner when card price drops below alert threshold; pulsing red border on triggered cards
- **`AccountScreen`** — Avatar picker (6 Pokemon sprites) + username edit only (no bio/location); stats row; 9 reputation badges in `flexWrap` 3-column grid; Find Traders list with Follow toggle
- **`CollectionScreen`** — Legacy screen (file exists but is not mounted in `App.tsx`)

### Shared component — `src/components/PokemonCard.tsx`

Accepts `card`, `onPress`, `selected`, and `compact` props. Used by `CollectionScreen`. Active screens render their own inline card UI rather than using this component.
