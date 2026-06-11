# Pokemon Trading App

A mobile Pokemon card trading app built with Expo and React Native. Browse your collection, track portfolio value like a stock app, trade and buy cards on a marketplace, search a 30-card catalog, and keep tabs on price drops via a watchlist.

## Features

- **Portfolio** — Stock-style area chart with 6 time periods (1D / 1W / 1M / 3M / YTD / ALL), top holdings carousel, and live price ticker updated every 2.8 seconds
- **Marketplace** — Trade offers with full card artwork + a buy tab with discounted listings
- **Search** — Real-time name search across a 30-card catalog with Watch / Buy actions per card
- **Events** — Local card show listings (Conventions, Local Shops, Tournaments)
- **Watchlist** — Price-drop alerts with animated banners when a card falls below your target
- **Account** — Trainer profile with avatar picker, stats, 9 reputation badges, and a Find Traders list

## Tech Stack

- [Expo](https://expo.dev) SDK 54 / React Native 0.81.5 / React 19
- [React Navigation](https://reactnavigation.org) v7 — bottom tab navigator
- [`react-native-svg`](https://github.com/software-mansion/react-native-svg) — portfolio chart
- [`@expo/vector-icons`](https://docs.expo.dev/guides/icons/) Ionicons — tab bar icons
- [PokeAPI sprites CDN](https://github.com/PokeAPI/sprites) — card artwork at runtime

No backend, no global state library — all state is local `useState` per screen.

## Getting Started

**Requirements:** Node 18+, [Expo Go](https://expo.dev/go) installed on your phone (SDK 54)

```bash
npm install --legacy-peer-deps
npm start
```

Scan the QR code with Expo Go to open on your phone. For browser preview, open `index.html` directly — no build step needed.

## Project Structure

```
App.tsx              # Navigation shell (6-tab bottom navigator)
src/
  data/pokemon.ts    # All types, color maps, and hardcoded data
  theme.ts           # Shared color tokens
  screens/           # One file per tab
  components/        # PokemonCard shared component
index.html           # Standalone browser demo (no build step)
```

## Screenshots

> _Open the app via Expo Go to see it in action._

## License

MIT
