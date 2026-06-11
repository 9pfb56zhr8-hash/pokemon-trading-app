import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Alert,
  SafeAreaView, TouchableOpacity, Image, Animated,
} from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';
import { myCollection, portfolioHistoryByPeriod, TYPE_COLORS, spriteUrl, PokemonCard as CardData } from '../data/pokemon';
import { colors } from '../theme';

const PERIODS = ['1D', '1W', '1M', '3M', 'YTD', 'ALL'] as const;
type Period = typeof PERIODS[number];
const CHART_H = 120;

// ─── Line chart ──────────────────────────────────────────────────────────────

function LineChart({ data, isUp }: { data: number[]; isUp: boolean }) {
  const [width, setWidth] = useState(320);
  const color = isUp ? colors.success : colors.danger;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = 12;
  const chartH = CHART_H - pad * 2;
  const toX = (i: number) => (i / (data.length - 1)) * width;
  const toY = (v: number) => pad + chartH - ((v - min) / range) * chartH;
  const line = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
  const area = `${line} L${toX(data.length - 1).toFixed(1)},${CHART_H} L0,${CHART_H} Z`;

  return (
    <View onLayout={e => setWidth(e.nativeEvent.layout.width)} style={{ height: CHART_H }}>
      <Svg width={width} height={CHART_H}>
        <Defs>
          <LinearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity={0.2} />
            <Stop offset="1" stopColor={color} stopOpacity={0.01} />
          </LinearGradient>
        </Defs>
        <Path d={area} fill="url(#g)" />
        <Path d={line} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx={toX(data.length - 1)} cy={toY(data[data.length - 1])} r={5} fill={color} stroke="#fff" strokeWidth={2} />
      </Svg>
    </View>
  );
}

// ─── Value card ───────────────────────────────────────────────────────────────

function ValueCard({ totalValue }: { totalValue: number }) {
  const [period, setPeriod] = useState<Period>('1W');
  const history = portfolioHistoryByPeriod[period];
  const values = history.map(p => p.value);
  const periodStart = values[0];
  const current = totalValue;
  const gain = current - periodStart;
  const gainPct = ((gain / periodStart) * 100).toFixed(2);
  const isUp = gain >= 0;

  return (
    <View style={card.wrap}>
      <Text style={card.label}>Total Portfolio Value</Text>
      <Text style={card.value}>${current.toLocaleString()}</Text>
      <View style={card.changeRow}>
        <View style={[card.pill, { backgroundColor: isUp ? colors.successBg : colors.dangerBg }]}>
          <Text style={[card.pillText, { color: isUp ? colors.success : colors.danger }]}>
            {isUp ? '▲' : '▼'}  {isUp ? '+' : ''}{gain}  ({isUp ? '+' : ''}{gainPct}%)
          </Text>
        </View>
        <Text style={card.pillSub}>vs. period open</Text>
      </View>

      <LineChart data={values} isUp={isUp} />

      <View style={card.periods}>
        {PERIODS.map(p => (
          <TouchableOpacity
            key={p}
            style={[card.periodBtn, period === p && card.periodBtnActive]}
            onPress={() => setPeriod(p)}
            activeOpacity={0.7}
          >
            <Text style={[card.periodText, period === p && card.periodTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ─── Top holdings ─────────────────────────────────────────────────────────────

function TopHoldings({ collection, livePrices }: { collection: CardData[]; livePrices: Record<number, number> }) {
  const sorted = [...collection].sort((a, b) => (livePrices[b.id] ?? b.price) - (livePrices[a.id] ?? a.price));

  return (
    <View style={top.wrap}>
      <Text style={top.title}>Most Valuable Cards</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={top.scroll}>
        {sorted.map((card, idx) => {
          const typeColor = TYPE_COLORS[card.type];
          const livePrice = livePrices[card.id] ?? card.price;
          const diff = livePrice - card.price;
          const isUp = diff >= 0;
          return (
            <View key={card.id} style={[top.card, { borderColor: typeColor + '50' }]}>
              {idx === 0 && <View style={top.crownWrap}><Text style={top.crown}>👑</Text></View>}
              <View style={[top.imgWrap, { backgroundColor: typeColor + '15' }]}>
                <Image source={{ uri: spriteUrl(card.id) }} style={top.img} resizeMode="contain" />
              </View>
              <Text style={top.name} numberOfLines={1}>{card.name}</Text>
              <Text style={top.price}>${livePrice}</Text>
              {diff !== 0 && (
                <Text style={[top.change, { color: isUp ? colors.success : colors.danger }]}>
                  {isUp ? '▲' : '▼'} ${Math.abs(diff)}
                </Text>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

// ─── Live prices ──────────────────────────────────────────────────────────────

function PriceDot() {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return <Animated.View style={[live.dot, { opacity: pulse }]} />;
}

function LivePrices({ collection, livePrices, prevPrices }: {
  collection: CardData[];
  livePrices: Record<number, number>;
  prevPrices: Record<number, number>;
}) {
  return (
    <View style={live.wrap}>
      <View style={live.header}>
        <Text style={live.title}>Live Prices</Text>
        <View style={live.liveTag}>
          <PriceDot />
          <Text style={live.liveText}>LIVE</Text>
        </View>
      </View>

      {collection.map(card => {
        const typeColor = TYPE_COLORS[card.type];
        const current = livePrices[card.id] ?? card.price;
        const prev = prevPrices[card.id] ?? card.price;
        const diff = current - prev;
        const diffPct = prev > 0 ? ((diff / prev) * 100).toFixed(1) : '0.0';
        const isUp = diff > 0;
        const isDown = diff < 0;

        return (
          <View key={card.id} style={live.row}>
            <View style={[live.imgWrap, { backgroundColor: typeColor + '15' }]}>
              <Image source={{ uri: spriteUrl(card.id) }} style={live.img} resizeMode="contain" />
            </View>
            <View style={live.info}>
              <Text style={live.cardName}>{card.name}</Text>
              <View style={[live.typePill, { backgroundColor: typeColor }]}>
                <Text style={live.typeText}>{card.type}</Text>
              </View>
            </View>
            <View style={live.priceCol}>
              <Text style={live.price}>${current}</Text>
              <Text style={[
                live.change,
                isUp && { color: colors.success },
                isDown && { color: colors.danger },
                !isUp && !isDown && { color: colors.textMuted },
              ]}>
                {isUp ? `▲ +${diffPct}%` : isDown ? `▼ ${diffPct}%` : '— 0.0%'}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function PortfolioScreen() {
  const [collection] = useState(myCollection);

  const initialPrices = Object.fromEntries(collection.map(c => [c.id, c.price]));
  const [livePrices, setLivePrices] = useState<Record<number, number>>(initialPrices);
  const [prevPrices, setPrevPrices] = useState<Record<number, number>>(initialPrices);

  useEffect(() => {
    const timer = setInterval(() => {
      setLivePrices(prev => {
        const ids = Object.keys(prev).map(Number);
        const toUpdate = ids.sort(() => Math.random() - 0.5).slice(0, 2);
        const next = { ...prev };
        setPrevPrices({ ...prev });
        toUpdate.forEach(id => {
          const fluctuation = (Math.random() - 0.46) * 0.03;
          next[id] = Math.max(1, Math.round(prev[id] * (1 + fluctuation)));
        });
        return next;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const totalValue = collection.reduce((sum, c) => sum + (livePrices[c.id] ?? c.price), 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Portfolio</Text>
        <View style={styles.cardsBadge}>
          <Text style={styles.cardsBadgeText}>{collection.length} cards</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ValueCard totalValue={totalValue} />
        <TopHoldings collection={collection} livePrices={livePrices} />
        <LivePrices collection={collection} livePrices={livePrices} prevPrices={prevPrices} />
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const card = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface, borderRadius: 20, padding: 20,
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 16, elevation: 4,
  },
  label: {
    fontSize: 11, fontWeight: '600', color: colors.textMuted,
    letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 4,
  },
  value: {
    fontSize: 40, fontWeight: '800', color: colors.textPrimary,
    letterSpacing: -1.5, marginBottom: 8,
  },
  changeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  pill: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  pillText: { fontSize: 13, fontWeight: '700' },
  pillSub: { fontSize: 11, color: colors.textMuted },
  periods: { flexDirection: 'row', gap: 4, marginTop: 14 },
  periodBtn: {
    flex: 1, paddingVertical: 6, borderRadius: 8,
    alignItems: 'center', backgroundColor: colors.background,
  },
  periodBtnActive: { backgroundColor: colors.textPrimary },
  periodText: { fontSize: 11, fontWeight: '700', color: colors.textMuted },
  periodTextActive: { color: '#fff' },
});

const top = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface, borderRadius: 20, padding: 16,
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '800', color: colors.textPrimary, marginBottom: 14, letterSpacing: -0.3 },
  scroll: { gap: 10, paddingBottom: 2 },
  card: {
    width: 110, backgroundColor: colors.background, borderRadius: 16,
    borderWidth: 1.5, padding: 10, alignItems: 'center', position: 'relative',
  },
  crownWrap: { position: 'absolute', top: -10, alignSelf: 'center', zIndex: 1 },
  crown: { fontSize: 18 },
  imgWrap: { width: 72, height: 72, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  img: { width: 58, height: 58 },
  name: { fontSize: 12, fontWeight: '800', color: colors.textPrimary, marginBottom: 2 },
  rarity: { fontSize: 10, fontWeight: '700', marginBottom: 4 },
  price: { fontSize: 15, fontWeight: '800', color: colors.textPrimary },
  change: { fontSize: 10, fontWeight: '700', marginTop: 2 },
});

const live = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface, borderRadius: 20, padding: 16,
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 10, elevation: 2,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  title: { fontSize: 16, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.3 },
  liveTag: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.successBg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.success },
  liveText: { fontSize: 10, fontWeight: '800', color: colors.success, letterSpacing: 0.5 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  imgWrap: { width: 46, height: 46, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  img: { width: 36, height: 36 },
  info: { flex: 1, gap: 4 },
  cardName: { fontSize: 14, fontWeight: '800', color: colors.textPrimary },
  typePill: { alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 7 },
  typeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  priceCol: { alignItems: 'flex-end', gap: 3 },
  price: { fontSize: 17, fontWeight: '800', color: colors.textPrimary },
  change: { fontSize: 11, fontWeight: '700' },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  cardsBadge: {
    marginLeft: 10, backgroundColor: colors.background,
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12,
    borderWidth: 1, borderColor: colors.border,
  },
  cardsBadgeText: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
  scroll: { padding: 14, gap: 14 },
});
