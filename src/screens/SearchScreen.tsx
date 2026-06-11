import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, StyleSheet, SafeAreaView,
  TextInput, TouchableOpacity, Image, Alert,
} from 'react-native';
import {
  cardCatalog, PokemonCard,
  TYPE_COLORS, RARITY_COLORS, RARITY_STARS, spriteUrl,
} from '../data/pokemon';
import { colors } from '../theme';

function CardRow({ card }: { card: PokemonCard }) {
  const typeColor = TYPE_COLORS[card.type];

  const addToWatchlist = () =>
    Alert.alert('Added to Watchlist', `${card.name} is now on your watchlist.`);
  const buy = () =>
    Alert.alert('Buy Card', `Purchase ${card.name} for $${card.price}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: `Buy · $${card.price}`, onPress: () => Alert.alert('Purchased!', `${card.name} added to portfolio.`) },
    ]);

  return (
    <View style={row.wrap}>
      <View style={[row.imgWrap, { backgroundColor: typeColor + '15' }]}>
        <Image source={{ uri: spriteUrl(card.id) }} style={row.img} resizeMode="contain" />
      </View>

      <View style={row.info}>
        <Text style={row.name}>{card.name}</Text>
        <View style={row.badges}>
          <View style={[row.typePill, { backgroundColor: typeColor }]}>
            <Text style={row.typePillText}>{card.type}</Text>
          </View>
          <Text style={[row.rarity, { color: RARITY_COLORS[card.rarity] }]}>
            {RARITY_STARS[card.rarity]}
          </Text>
        </View>
        <Text style={row.hp}>HP {card.hp}</Text>
      </View>

      <View style={row.right}>
        <Text style={row.price}>${card.price}</Text>
        <View style={row.actions}>
          <TouchableOpacity style={row.watchBtn} onPress={addToWatchlist} activeOpacity={0.7}>
            <Text style={row.watchBtnText}>Watch</Text>
          </TouchableOpacity>
          <TouchableOpacity style={row.buyBtn} onPress={buy} activeOpacity={0.7}>
            <Text style={row.buyBtnText}>Buy</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return cardCatalog;
    return cardCatalog.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Cards</Text>
      </View>

      <View style={styles.searchWrap}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.input}
            placeholder="Search Pokémon cards..."
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} style={styles.clearBtn}>
              <Text style={styles.clearText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.resultsMeta}>
        <Text style={styles.resultsCount}>{results.length} card{results.length !== 1 ? 's' : ''}</Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <CardRow card={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>No cards found</Text>
            <Text style={styles.emptyHint}>Try a different name or type filter</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const row = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  imgWrap: {
    width: 64,
    height: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: { width: 52, height: 52 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '800', color: colors.textPrimary, marginBottom: 4 },
  badges: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  typePill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  typePillText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  rarity: { fontSize: 12, fontWeight: '700' },
  hp: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
  right: { alignItems: 'flex-end', gap: 6 },
  price: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  actions: { flexDirection: 'row', gap: 6 },
  watchBtn: {
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8,
    borderWidth: 1, borderColor: colors.border,
  },
  watchBtnText: { fontSize: 11, fontWeight: '700', color: colors.textSecondary },
  buyBtn: {
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8,
    backgroundColor: colors.brand,
  },
  buyBtnText: { fontSize: 11, fontWeight: '700', color: '#fff' },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  searchWrap: {
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: { fontSize: 16 },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  clearBtn: { padding: 2 },
  clearText: { color: colors.textMuted, fontSize: 14, fontWeight: '700' },
  resultsMeta: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  resultsCount: { fontSize: 12, fontWeight: '600', color: colors.textMuted },
  list: { paddingHorizontal: 12, gap: 8, paddingBottom: 24 },
  empty: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 32 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 17, fontWeight: '700', color: colors.textSecondary, marginBottom: 6 },
  emptyHint: { fontSize: 13, color: colors.textMuted, textAlign: 'center' },
});
