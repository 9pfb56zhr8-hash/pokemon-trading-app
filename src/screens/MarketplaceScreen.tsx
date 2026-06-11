import React, { useState } from 'react';
import {
  View, Text, FlatList, StyleSheet, Alert,
  TouchableOpacity, Image, SafeAreaView,
} from 'react-native';
import {
  marketplace, buyListings, TradeOffer, BuyListing,
  TYPE_COLORS, RARITY_COLORS, RARITY_STARS, spriteUrl,
} from '../data/pokemon';
import { colors } from '../theme';

function TradeCardDisplay({ card, label }: { card: TradeOffer['offering']; label: string }) {
  const typeColor = TYPE_COLORS[card.type];
  return (
    <View style={tc.wrap}>
      <Text style={tc.slotLabel}>{label}</Text>
      <View style={[tc.card, { borderColor: typeColor + '60' }]}>
        <View style={[tc.cardHeader, { backgroundColor: typeColor + '20' }]}>
          <Text style={tc.hpText}>HP {card.hp}</Text>
          <View style={[tc.typeBadge, { backgroundColor: typeColor }]}>
            <Text style={tc.typeText}>{card.type}</Text>
          </View>
        </View>
        <View style={[tc.imgArea, { backgroundColor: typeColor + '10' }]}>
          <Image source={{ uri: spriteUrl(card.id) }} style={tc.img} resizeMode="contain" />
        </View>
        <View style={tc.cardFooter}>
          <Text style={tc.cardName} numberOfLines={1}>{card.name}</Text>
          <Text style={[tc.cardRarity, { color: RARITY_COLORS[card.rarity] }]}>
            {RARITY_STARS[card.rarity]}
          </Text>
          <Text style={tc.cardPrice}>${card.price}</Text>
        </View>
      </View>
    </View>
  );
}

function TradeTab() {
  const [trades, setTrades] = useState(marketplace);

  const accept = (offer: TradeOffer) => {
    Alert.alert(
      'Accept Trade?',
      `Swap your ${offer.wanting.name} for ${offer.trader}'s ${offer.offering.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: () => {
            setTrades(prev => prev.filter(t => t.id !== offer.id));
            Alert.alert('Trade Complete!', `You received ${offer.offering.name} from ${offer.trader}.`);
          },
        },
      ]
    );
  };

  return (
    <FlatList
      data={trades}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.tradeCard}>
          <View style={styles.traderRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.trader[0]}</Text>
            </View>
            <View>
              <Text style={styles.traderName}>{item.trader}</Text>
              <Text style={styles.traderSub}>wants to trade</Text>
            </View>
          </View>

          <View style={styles.cardsRow}>
            <TradeCardDisplay card={item.offering} label="OFFERING" />
            <View style={styles.swapCol}>
              <Text style={styles.swapIcon}>⇄</Text>
            </View>
            <TradeCardDisplay card={item.wanting} label="WANTS" />
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={() => accept(item)} activeOpacity={0.8}>
            <Text style={styles.primaryBtnText}>Accept Trade</Text>
          </TouchableOpacity>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🎴</Text>
          <Text style={styles.emptyText}>No trade offers right now</Text>
        </View>
      }
    />
  );
}

function BuyCard({ listing, onBuy }: { listing: BuyListing; onBuy: () => void }) {
  const typeColor = TYPE_COLORS[listing.card.type];
  const isDiscount = listing.card.price < listing.originalPrice;
  const discountPct = isDiscount
    ? Math.round(((listing.originalPrice - listing.card.price) / listing.originalPrice) * 100)
    : 0;

  return (
    <View style={[bc.wrap, { borderColor: typeColor + '40' }]}>
      {isDiscount && (
        <View style={bc.discountBadge}>
          <Text style={bc.discountText}>-{discountPct}%</Text>
        </View>
      )}
      <View style={[bc.imgArea, { backgroundColor: typeColor + '12' }]}>
        <Image source={{ uri: spriteUrl(listing.card.id) }} style={bc.img} resizeMode="contain" />
      </View>
      <View style={bc.info}>
        <Text style={bc.name} numberOfLines={1}>{listing.card.name}</Text>
        <View style={[bc.typeBadge, { backgroundColor: typeColor }]}>
          <Text style={bc.typeText}>{listing.card.type}</Text>
        </View>
        <Text style={[bc.rarity, { color: RARITY_COLORS[listing.card.rarity] }]}>
          {RARITY_STARS[listing.card.rarity]}
        </Text>
        <View style={bc.priceRow}>
          {isDiscount && <Text style={bc.strikePrice}>${listing.originalPrice}</Text>}
          <Text style={[bc.price, isDiscount && { color: colors.success }]}>${listing.card.price}</Text>
        </View>
        <Text style={bc.seller}>{listing.seller}</Text>
      </View>
      <TouchableOpacity style={[bc.buyBtn, { backgroundColor: typeColor }]} onPress={onBuy} activeOpacity={0.8}>
        <Text style={bc.buyBtnText}>Buy Now</Text>
      </TouchableOpacity>
    </View>
  );
}

function BuyTab() {
  const [listings, setListings] = useState(buyListings);

  const buy = (listing: BuyListing) => {
    Alert.alert(
      `Buy ${listing.card.name}?`,
      `Purchase from ${listing.seller} for $${listing.card.price}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: `Buy · $${listing.card.price}`,
          onPress: () => {
            setListings(prev => prev.filter(l => l.id !== listing.id));
            Alert.alert('Purchase Complete!', `${listing.card.name} added to your portfolio.`);
          },
        },
      ]
    );
  };

  return (
    <FlatList
      data={listings}
      keyExtractor={item => item.id}
      numColumns={2}
      contentContainerStyle={styles.buyGrid}
      columnWrapperStyle={styles.buyRow}
      renderItem={({ item }) => (
        <BuyCard listing={item} onBuy={() => buy(item)} />
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🏷</Text>
          <Text style={styles.emptyText}>No listings right now</Text>
        </View>
      }
    />
  );
}

export default function MarketplaceScreen() {
  const [tab, setTab] = useState<'trade' | 'buy'>('trade');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Marketplace</Text>
      </View>

      <View style={styles.tabBar}>
        {(['trade', 'buy'] as const).map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tabBtn, tab === t && styles.tabBtnActive]}
            onPress={() => setTab(t)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabBtnText, tab === t && styles.tabBtnTextActive]}>
              {t === 'trade' ? 'Trade Offers' : 'Buy Now'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'trade' ? <TradeTab /> : <BuyTab />}
    </SafeAreaView>
  );
}

const tc = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center' },
  slotLabel: {
    fontSize: 9, fontWeight: '800', color: colors.textMuted,
    letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6,
  },
  card: {
    width: '100%', borderWidth: 1.5, borderRadius: 16,
    overflow: 'hidden', backgroundColor: colors.surface,
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 8, paddingVertical: 6,
  },
  hpText: { fontSize: 9, fontWeight: '700', color: colors.textSecondary },
  typeBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  typeText: { color: '#fff', fontSize: 8, fontWeight: '800' },
  imgArea: { alignItems: 'center', paddingVertical: 10 },
  img: { width: 90, height: 90 },
  cardFooter: { padding: 8, alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.borderLight },
  cardName: { fontSize: 12, fontWeight: '800', color: colors.textPrimary, marginBottom: 2 },
  cardRarity: { fontSize: 11, fontWeight: '700', marginBottom: 2 },
  cardPrice: { fontSize: 13, fontWeight: '800', color: colors.textPrimary },
});

const bc = StyleSheet.create({
  wrap: {
    flex: 1, backgroundColor: colors.surface, borderRadius: 18,
    borderWidth: 1.5, overflow: 'hidden',
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 10, elevation: 3,
  },
  discountBadge: {
    position: 'absolute', top: 10, right: 10, zIndex: 1,
    backgroundColor: colors.success, paddingHorizontal: 7,
    paddingVertical: 3, borderRadius: 8,
  },
  discountText: { fontSize: 10, fontWeight: '800', color: '#fff' },
  imgArea: { alignItems: 'center', paddingVertical: 16 },
  img: { width: 110, height: 110 },
  info: { paddingHorizontal: 12, paddingBottom: 10, alignItems: 'flex-start' },
  name: { fontSize: 14, fontWeight: '800', color: colors.textPrimary, marginBottom: 5 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginBottom: 4 },
  typeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  rarity: { fontSize: 11, fontWeight: '700', marginBottom: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 5 },
  strikePrice: { fontSize: 11, color: colors.textMuted, textDecorationLine: 'line-through' },
  price: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  seller: { fontSize: 10, color: colors.textMuted, marginTop: 2 },
  buyBtn: { margin: 10, marginTop: 0, paddingVertical: 11, borderRadius: 12, alignItems: 'center' },
  buyBtnText: { color: '#fff', fontWeight: '800', fontSize: 13, letterSpacing: 0.3 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  tabBar: {
    flexDirection: 'row', backgroundColor: colors.surface,
    paddingHorizontal: 16, paddingBottom: 12, paddingTop: 8,
    gap: 8, borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  tabBtn: {
    flex: 1, paddingVertical: 9, borderRadius: 12, alignItems: 'center',
    backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border,
  },
  tabBtnActive: { backgroundColor: colors.textPrimary, borderColor: colors.textPrimary },
  tabBtnText: { fontWeight: '700', fontSize: 13, color: colors.textMuted },
  tabBtnTextActive: { color: '#fff' },
  list: { padding: 12, gap: 16, paddingBottom: 24 },
  tradeCard: {
    backgroundColor: colors.surface, borderRadius: 20, padding: 16,
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 12, elevation: 3,
  },
  traderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  avatar: {
    width: 34, height: 34, borderRadius: 17, backgroundColor: colors.brand,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  traderName: { fontSize: 14, fontWeight: '800', color: colors.textPrimary },
  traderSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  cardsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  swapCol: { alignItems: 'center', justifyContent: 'center', paddingTop: 20 },
  swapIcon: { fontSize: 20, color: colors.textMuted },
  primaryBtn: {
    backgroundColor: colors.brand, paddingVertical: 13,
    borderRadius: 12, alignItems: 'center',
  },
  primaryBtnText: { fontWeight: '800', fontSize: 14, color: '#fff', letterSpacing: 0.3 },
  buyGrid: { padding: 12, paddingBottom: 24 },
  buyRow: { gap: 10, marginBottom: 10 },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: colors.textMuted },
});
