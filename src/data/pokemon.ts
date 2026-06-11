export type PokemonType = 'Fire' | 'Water' | 'Grass' | 'Electric' | 'Psychic' | 'Normal' | 'Ghost' | 'Fighting' | 'Dragon';
export type Rarity = 'Common' | 'Rare' | 'Ultra Rare' | 'Legendary';

export type PokemonCard = {
  id: number;
  name: string;
  type: PokemonType;
  rarity: Rarity;
  hp: number;
  price: number;
};

export type TradeOffer = {
  id: string;
  trader: string;
  offering: PokemonCard;
  wanting: PokemonCard;
};

export type BuyListing = {
  id: string;
  seller: string;
  card: PokemonCard;
  originalPrice: number;
};

export type CardEvent = {
  id: string;
  name: string;
  venue: string;
  city: string;
  date: string;
  distance: string;
  type: 'Convention' | 'Local Shop' | 'Tournament';
};

export type WatchItem = {
  cardId: number;
  cardName: string;
  cardType: PokemonType;
  cardRarity: Rarity;
  hp: number;
  watchedAt: number;
  alertPrice: number;
  currentPrice: number;
};

export type PortfolioPoint = { label: string; value: number };

export const TYPE_COLORS: Record<PokemonType, string> = {
  Fire:     '#FF6B35',
  Water:    '#4A90D9',
  Grass:    '#56AB2F',
  Electric: '#F0C030',
  Psychic:  '#E8558A',
  Normal:   '#A8A77A',
  Ghost:    '#735797',
  Fighting: '#C22E28',
  Dragon:   '#6F35FC',
};

export const RARITY_COLORS: Record<Rarity, string> = {
  Common:       '#94A3B8',
  Rare:         '#3B82F6',
  'Ultra Rare': '#8B5CF6',
  Legendary:    '#F59E0B',
};

export const RARITY_STARS: Record<Rarity, string> = {
  Common:       '★',
  Rare:         '★★',
  'Ultra Rare': '★★★',
  Legendary:    '★★★★',
};

export const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const myCollection: PokemonCard[] = [
  { id: 25,  name: 'Pikachu',   type: 'Electric', rarity: 'Rare',       hp: 60,  price: 45  },
  { id: 6,   name: 'Charizard', type: 'Fire',      rarity: 'Ultra Rare', hp: 150, price: 320 },
  { id: 7,   name: 'Squirtle',  type: 'Water',     rarity: 'Common',     hp: 44,  price: 8   },
  { id: 94,  name: 'Gengar',    type: 'Ghost',     rarity: 'Rare',       hp: 60,  price: 62  },
  { id: 133, name: 'Eevee',     type: 'Normal',    rarity: 'Common',     hp: 55,  price: 12  },
  { id: 143, name: 'Snorlax',   type: 'Normal',    rarity: 'Rare',       hp: 160, price: 55  },
];

export const portfolioHistoryByPeriod: Record<string, PortfolioPoint[]> = {
  '1D': [
    { label: '9am',  value: 498 }, { label: '10am', value: 494 },
    { label: '11am', value: 503 }, { label: '12pm', value: 500 },
    { label: '1pm',  value: 507 }, { label: '2pm',  value: 504 },
    { label: '3pm',  value: 499 }, { label: '4pm',  value: 502 },
  ],
  '1W': [
    { label: 'Mon', value: 460 }, { label: 'Tue', value: 475 },
    { label: 'Wed', value: 451 }, { label: 'Thu', value: 488 },
    { label: 'Fri', value: 502 }, { label: 'Sat', value: 490 },
    { label: 'Sun', value: 502 },
  ],
  '1M': [
    { label: 'May 12', value: 390 }, { label: 'May 14', value: 405 },
    { label: 'May 16', value: 398 }, { label: 'May 18', value: 420 },
    { label: 'May 20', value: 415 }, { label: 'May 22', value: 432 },
    { label: 'May 24', value: 428 }, { label: 'May 26', value: 445 },
    { label: 'May 28', value: 460 }, { label: 'May 30', value: 455 },
    { label: 'Jun 1',  value: 470 }, { label: 'Jun 3',  value: 465 },
    { label: 'Jun 5',  value: 488 }, { label: 'Jun 7',  value: 502 },
  ],
  '3M': [
    { label: 'Mar 10', value: 280 }, { label: 'Mar 24', value: 310 },
    { label: 'Apr 7',  value: 295 }, { label: 'Apr 21', value: 330 },
    { label: 'May 5',  value: 355 }, { label: 'May 19', value: 380 },
    { label: 'Jun 2',  value: 420 }, { label: 'Jun 9',  value: 502 },
  ],
  '1Y': [
    { label: 'Jun 25', value: 180 }, { label: 'Jul 25', value: 210 },
    { label: 'Aug 25', value: 195 }, { label: 'Sep 25', value: 240 },
    { label: 'Oct 25', value: 260 }, { label: 'Nov 25', value: 285 },
    { label: 'Dec 25', value: 275 }, { label: 'Jan 26', value: 320 },
    { label: 'Feb 26', value: 345 }, { label: 'Mar 26', value: 370 },
    { label: 'Apr 26', value: 410 }, { label: 'May 26', value: 455 },
    { label: 'Jun 26', value: 502 },
  ],
  'YTD': [
    { label: 'Jan 1',  value: 310 }, { label: 'Jan 15', value: 325 },
    { label: 'Feb 1',  value: 318 }, { label: 'Feb 15', value: 342 },
    { label: 'Mar 1',  value: 355 }, { label: 'Mar 15', value: 349 },
    { label: 'Apr 1',  value: 373 }, { label: 'Apr 15', value: 392 },
    { label: 'May 1',  value: 408 }, { label: 'May 15', value: 432 },
    { label: 'Jun 1',  value: 470 }, { label: 'Jun 9',  value: 502 },
  ],
  'ALL': [
    { label: 'Jun 23', value: 50  }, { label: 'Sep 23', value: 78  },
    { label: 'Dec 23', value: 95  }, { label: 'Mar 24', value: 118 },
    { label: 'Jun 24', value: 142 }, { label: 'Sep 24', value: 168 },
    { label: 'Dec 24', value: 208 }, { label: 'Mar 25', value: 252 },
    { label: 'Jun 25', value: 280 }, { label: 'Sep 25', value: 322 },
    { label: 'Dec 25', value: 378 }, { label: 'Mar 26', value: 440 },
    { label: 'Jun 26', value: 502 },
  ],
};

export const marketplace: TradeOffer[] = [
  {
    id: '1',
    trader: 'AshKetchum',
    offering: { id: 150, name: 'Mewtwo',    type: 'Psychic',  rarity: 'Legendary',  hp: 230, price: 850 },
    wanting:  { id: 6,   name: 'Charizard', type: 'Fire',     rarity: 'Ultra Rare', hp: 150, price: 320 },
  },
  {
    id: '2',
    trader: 'MistyWater',
    offering: { id: 134, name: 'Vaporeon',  type: 'Water',    rarity: 'Rare',       hp: 130, price: 90  },
    wanting:  { id: 25,  name: 'Pikachu',   type: 'Electric', rarity: 'Rare',       hp: 60,  price: 45  },
  },
  {
    id: '3',
    trader: 'BrockRock',
    offering: { id: 1,   name: 'Bulbasaur', type: 'Grass',    rarity: 'Common',     hp: 45,  price: 10  },
    wanting:  { id: 133, name: 'Eevee',     type: 'Normal',   rarity: 'Common',     hp: 55,  price: 12  },
  },
  {
    id: '4',
    trader: 'GaryOak',
    offering: { id: 282, name: 'Gardevoir', type: 'Psychic',  rarity: 'Rare',       hp: 100, price: 75  },
    wanting:  { id: 94,  name: 'Gengar',    type: 'Ghost',    rarity: 'Rare',       hp: 60,  price: 62  },
  },
];

export const buyListings: BuyListing[] = [
  { id: 'b1', seller: 'PokeVault',  card: { id: 150, name: 'Mewtwo',    type: 'Psychic',  rarity: 'Legendary',  hp: 230, price: 820  }, originalPrice: 950  },
  { id: 'b2', seller: 'CardShack',  card: { id: 248, name: 'Tyranitar', type: 'Fighting', rarity: 'Ultra Rare', hp: 100, price: 140  }, originalPrice: 140  },
  { id: 'b3', seller: 'RareFinds',  card: { id: 384, name: 'Rayquaza',  type: 'Dragon',   rarity: 'Legendary',  hp: 120, price: 680  }, originalPrice: 720  },
  { id: 'b4', seller: 'TradeHouse', card: { id: 131, name: 'Lapras',    type: 'Water',    rarity: 'Rare',       hp: 130, price: 58   }, originalPrice: 58   },
  { id: 'b5', seller: 'PikaDen',    card: { id: 196, name: 'Espeon',    type: 'Psychic',  rarity: 'Rare',       hp: 100, price: 72   }, originalPrice: 85   },
  { id: 'b6', seller: 'GrassRoots', card: { id: 3,   name: 'Venusaur',  type: 'Grass',    rarity: 'Ultra Rare', hp: 160, price: 210  }, originalPrice: 210  },
];

export const cardEvents: CardEvent[] = [
  { id: 'e1', name: 'SoCal Pokemon Expo',      venue: 'LA Convention Center', city: 'Los Angeles, CA', date: 'Jun 21–22', distance: '2.1 mi',  type: 'Convention' },
  { id: 'e2', name: 'Friday Night Draft',       venue: 'Level Up Games',       city: 'Burbank, CA',    date: 'Jun 13',    distance: '4.8 mi',  type: 'Local Shop' },
  { id: 'e3', name: 'West Coast TCG Open',      venue: 'Pasadena Civic Ctr',   city: 'Pasadena, CA',  date: 'Jun 28–29', distance: '8.3 mi',  type: 'Tournament' },
  { id: 'e4', name: 'Sunday Trade & Play',      venue: 'Card Kingdom',         city: 'Glendale, CA',  date: 'Jun 15',    distance: '5.5 mi',  type: 'Local Shop' },
  { id: 'e5', name: 'National Pokemon Tourney', venue: 'Long Beach Arena',     city: 'Long Beach, CA', date: 'Jul 4–6',  distance: '18.0 mi', type: 'Tournament' },
];

export const defaultWatchlist: WatchItem[] = [
  { cardId: 150, cardName: 'Mewtwo',   cardType: 'Psychic', cardRarity: 'Legendary', hp: 230, watchedAt: 950, alertPrice: 900, currentPrice: 820 },
  { cardId: 384, cardName: 'Rayquaza', cardType: 'Dragon',  cardRarity: 'Legendary', hp: 120, watchedAt: 720, alertPrice: 700, currentPrice: 680 },
  { cardId: 196, cardName: 'Espeon',   cardType: 'Psychic', cardRarity: 'Rare',      hp: 100, watchedAt: 85,  alertPrice: 80,  currentPrice: 72  },
];

export const cardCatalog: PokemonCard[] = [
  { id: 25,  name: 'Pikachu',    type: 'Electric', rarity: 'Rare',       hp: 60,  price: 45  },
  { id: 26,  name: 'Raichu',     type: 'Electric', rarity: 'Rare',       hp: 90,  price: 38  },
  { id: 6,   name: 'Charizard',  type: 'Fire',     rarity: 'Ultra Rare', hp: 150, price: 320 },
  { id: 59,  name: 'Arcanine',   type: 'Fire',     rarity: 'Rare',       hp: 90,  price: 52  },
  { id: 146, name: 'Moltres',    type: 'Fire',     rarity: 'Legendary',  hp: 120, price: 480 },
  { id: 9,   name: 'Blastoise',  type: 'Water',    rarity: 'Ultra Rare', hp: 140, price: 185 },
  { id: 130, name: 'Gyarados',   type: 'Water',    rarity: 'Ultra Rare', hp: 130, price: 220 },
  { id: 131, name: 'Lapras',     type: 'Water',    rarity: 'Rare',       hp: 130, price: 58  },
  { id: 134, name: 'Vaporeon',   type: 'Water',    rarity: 'Rare',       hp: 130, price: 90  },
  { id: 249, name: 'Lugia',      type: 'Psychic',  rarity: 'Legendary',  hp: 250, price: 920 },
  { id: 3,   name: 'Venusaur',   type: 'Grass',    rarity: 'Ultra Rare', hp: 160, price: 210 },
  { id: 1,   name: 'Bulbasaur',  type: 'Grass',    rarity: 'Common',     hp: 45,  price: 10  },
  { id: 144, name: 'Articuno',   type: 'Water',    rarity: 'Legendary',  hp: 100, price: 430 },
  { id: 145, name: 'Zapdos',     type: 'Electric', rarity: 'Legendary',  hp: 100, price: 450 },
  { id: 94,  name: 'Gengar',     type: 'Ghost',    rarity: 'Rare',       hp: 60,  price: 62  },
  { id: 150, name: 'Mewtwo',     type: 'Psychic',  rarity: 'Legendary',  hp: 230, price: 850 },
  { id: 196, name: 'Espeon',     type: 'Psychic',  rarity: 'Rare',       hp: 100, price: 72  },
  { id: 197, name: 'Umbreon',    type: 'Ghost',    rarity: 'Rare',       hp: 100, price: 68  },
  { id: 248, name: 'Tyranitar',  type: 'Fighting', rarity: 'Ultra Rare', hp: 100, price: 140 },
  { id: 282, name: 'Gardevoir',  type: 'Psychic',  rarity: 'Rare',       hp: 100, price: 75  },
  { id: 384, name: 'Rayquaza',   type: 'Dragon',   rarity: 'Legendary',  hp: 120, price: 680 },
  { id: 149, name: 'Dragonite',  type: 'Dragon',   rarity: 'Ultra Rare', hp: 100, price: 195 },
  { id: 65,  name: 'Alakazam',   type: 'Psychic',  rarity: 'Rare',       hp: 80,  price: 60  },
  { id: 68,  name: 'Machamp',    type: 'Fighting', rarity: 'Rare',       hp: 90,  price: 48  },
  { id: 80,  name: 'Slowbro',    type: 'Psychic',  rarity: 'Common',     hp: 110, price: 15  },
  { id: 143, name: 'Snorlax',    type: 'Normal',   rarity: 'Rare',       hp: 160, price: 55  },
  { id: 133, name: 'Eevee',      type: 'Normal',   rarity: 'Common',     hp: 55,  price: 12  },
  { id: 250, name: 'Ho-Oh',      type: 'Fire',     rarity: 'Legendary',  hp: 130, price: 760 },
  { id: 7,   name: 'Squirtle',   type: 'Water',    rarity: 'Common',     hp: 44,  price: 8   },
  { id: 34,  name: 'Nidoking',   type: 'Fighting', rarity: 'Rare',       hp: 90,  price: 44  },
];
