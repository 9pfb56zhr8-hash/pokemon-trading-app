import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, FlatList, StyleSheet, SafeAreaView,
  Image, TouchableOpacity, Animated,
} from 'react-native';
import { defaultWatchlist, WatchItem, TYPE_COLORS, RARITY_COLORS, RARITY_STARS, spriteUrl } from '../data/pokemon';
import { colors } from '../theme';

function PriceBanner({ items, onDismiss }: { items: WatchItem[]; onDismiss: () => void }) {
  const slideY = useRef(new Animated.Value(-80)).current;

  useEffect(() => {
    Animated.spring(slideY, { toValue: 0, useNativeDriver: true, tension: 80, friction: 10 }).start();
  }, []);

  const names = items.length === 1
    ? items[0].cardName
    : `${items[0].cardName} +${items.length - 1} more`;

  return (
    <Animated.View style={[banner.wrap, { transform: [{ translateY: slideY }] }]}>
      <View style={banner.iconWrap}>
        <Text style={banner.icon}>🔔</Text>
      </View>
      <View style={banner.body}>
        <Text style={banner.title}>Price Drop Alert</Text>
        <Text style={banner.sub} numberOfLines={1}>{names} dropped below your alert price</Text>
      </View>
      <TouchableOpacity onPress={onDismiss} style={banner.close}>
        <Text style={banner.closeText}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function WatchRow({ item, onRemove }: { item: WatchItem; onRemove: () => void }) {
  const color = TYPE_COLORS[item.cardType];
  const dropped = item.currentPrice < item.alertPrice;
  const diff = item.watchedAt - item.currentPrice;
  const diffPct = ((diff / item.watchedAt) * 100).toFixed(1);
  const isUp = item.currentPrice >= item.watchedAt;
  const liveDiff = item.currentPrice - item.watchedAt;
  const livePct = ((liveDiff / item.watchedAt) * 100).toFixed(1);

  return (
    <View style={[row.wrap, dropped && row.wrapAlert]}>
      <View style={[row.imgWrap, { backgroundColor: color + '15' }]}>
        <Image source={{ uri: spriteUrl(item.cardId) }} style={row.img} resizeMode="contain" />
      </View>

      <View style={row.info}>
        <Text style={row.name}>{item.cardName}</Text>
        <Text style={[row.rarity, { color: RARITY_COLORS[item.cardRarity] }]}>
          {RARITY_STARS[item.cardRarity]}  {item.cardRarity}
        </Text>
        <View style={row.priceRow}>
          <Text style={row.price}>${item.currentPrice}</Text>
          <View style={[row.changePill, { backgroundColor: isUp ? colors.successBg : colors.dangerBg }]}>
            <Text style={[row.changeText, { color: isUp ? colors.success : colors.danger }]}>
              {isUp ? '▲' : '▼'}  {Math.abs(Number(livePct))}%
            </Text>
          </View>
        </View>
        <Text style={row.alertLabel}>Alert at ${item.alertPrice}</Text>
      </View>

      <View style={row.right}>
        {dropped && (
          <View style={row.dropBadge}>
            <Text style={row.dropBadgeText}>▼ ${diff}</Text>
          </View>
        )}
        <TouchableOpacity onPress={onRemove} style={row.removeBtn}>
          <Text style={row.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function WatchlistScreen() {
  const [watchlist, setWatchlist] = useState(defaultWatchlist);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const droppedItems = watchlist.filter(i => i.currentPrice < i.alertPrice);
  const showBanner = droppedItems.length > 0 && !bannerDismissed;

  return (
    <SafeAreaView style={styles.container}>
      {showBanner && (
        <PriceBanner items={droppedItems} onDismiss={() => setBannerDismissed(true)} />
      )}

      <View style={styles.header}>
        <Text style={styles.title}>Watchlist</Text>
        {droppedItems.length > 0 && (
          <View style={styles.alertBadge}>
            <Text style={styles.alertBadgeText}>{droppedItems.length} alert{droppedItems.length > 1 ? 's' : ''}</Text>
          </View>
        )}
      </View>

      <FlatList
        data={watchlist}
        keyExtractor={item => item.cardId.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <WatchRow item={item} onRemove={() => setWatchlist(prev => prev.filter(i => i.cardId !== item.cardId))} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>👁</Text>
            <Text style={styles.emptyText}>No cards on watchlist</Text>
            <Text style={styles.emptyHint}>Search for cards and tap Watch to track price drops</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const banner = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.textPrimary,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
    zIndex: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 18 },
  body: { flex: 1 },
  title: { color: '#fff', fontWeight: '800', fontSize: 13 },
  sub: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 2 },
  close: { padding: 4 },
  closeText: { color: 'rgba(255,255,255,0.6)', fontSize: 16, fontWeight: '700' },
});

const row = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  wrapAlert: {
    borderColor: colors.danger + '50',
    backgroundColor: colors.dangerBg,
  },
  imgWrap: {
    width: 68, height: 68, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  img: { width: 54, height: 54 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '800', color: colors.textPrimary, marginBottom: 2 },
  rarity: { fontSize: 11, fontWeight: '700', marginBottom: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  price: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  changePill: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  changeText: { fontSize: 11, fontWeight: '700' },
  alertLabel: { fontSize: 11, color: colors.textMuted, marginTop: 3 },
  right: { alignItems: 'flex-end', gap: 8 },
  dropBadge: {
    backgroundColor: colors.dangerBg, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  dropBadgeText: { fontSize: 11, fontWeight: '800', color: colors.danger },
  removeBtn: {
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  removeText: { fontSize: 11, fontWeight: '700', color: colors.textMuted },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  alertBadge: {
    marginLeft: 10, backgroundColor: colors.danger,
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12,
  },
  alertBadgeText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  list: { padding: 12, gap: 10, paddingBottom: 24 },
  empty: { alignItems: 'center', paddingTop: 80, paddingHorizontal: 32 },
  emptyIcon: { fontSize: 52, marginBottom: 12 },
  emptyText: { fontSize: 17, fontWeight: '700', color: colors.textSecondary, marginBottom: 6 },
  emptyHint: { fontSize: 13, color: colors.textMuted, textAlign: 'center' },
});
