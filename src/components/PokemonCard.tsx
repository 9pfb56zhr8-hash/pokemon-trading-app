import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { PokemonCard as CardData, TYPE_COLORS, RARITY_COLORS, RARITY_STARS, spriteUrl } from '../data/pokemon';
import { colors } from '../theme';

type Props = {
  card: CardData;
  onPress?: () => void;
  selected?: boolean;
  compact?: boolean;
};

export default function PokemonCard({ card, onPress, selected, compact }: Props) {
  const typeColor = TYPE_COLORS[card.type];
  const imgSize = compact ? 56 : 84;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.header, { backgroundColor: typeColor + '18' }]}>
        <Text style={styles.hp}>HP {card.hp}</Text>
        <View style={[styles.typeBadge, { backgroundColor: typeColor }]}>
          <Text style={styles.typeText}>{card.type}</Text>
        </View>
      </View>

      <View style={styles.imageWrap}>
        <Image
          source={{ uri: spriteUrl(card.id) }}
          style={{ width: imgSize, height: imgSize }}
          resizeMode="contain"
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.name} numberOfLines={1}>{card.name}</Text>
        <Text style={[styles.rarity, { color: RARITY_COLORS[card.rarity] }]}>
          {RARITY_STARS[card.rarity]}  {card.rarity}
        </Text>
        <Text style={styles.price}>${card.price}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: 'hidden',
    flex: 1,
    margin: 5,
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  selected: {
    borderColor: colors.brand,
    shadowColor: colors.brand,
    shadowOpacity: 0.25,
  },
  pressed: {
    opacity: 0.88,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  hp: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  typeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  imageWrap: {
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: colors.background,
  },
  footer: {
    padding: 12,
    alignItems: 'center',
  },
  name: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 3,
  },
  rarity: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
  },
});
