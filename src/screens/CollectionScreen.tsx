import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert, SafeAreaView } from 'react-native';
import PokemonCard from '../components/PokemonCard';
import { myCollection, PokemonCard as CardData } from '../data/pokemon';

export default function CollectionScreen() {
  const [collection, setCollection] = useState(myCollection);
  const [selected, setSelected] = useState<number | null>(null);

  const handlePress = (card: CardData) => {
    setSelected(card.id);
    Alert.alert(
      card.name,
      `HP: ${card.hp}  |  ${card.rarity}\n\nList this card on the marketplace?`,
      [
        { text: 'Cancel', style: 'cancel', onPress: () => setSelected(null) },
        {
          text: 'List for Trade',
          onPress: () => {
            setCollection(prev => prev.filter(c => c.id !== card.id));
            setSelected(null);
            Alert.alert('Listed!', `${card.name} is now on the marketplace.`);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Collection</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{collection.length} cards</Text>
        </View>
      </View>

      <FlatList
        data={collection}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <PokemonCard
            card={item}
            selected={selected === item.id}
            onPress={() => handlePress(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>No cards in your collection</Text>
            <Text style={styles.emptyHint}>Accept trades on the Marketplace to get cards back</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  badge: {
    marginLeft: 10,
    backgroundColor: '#E3350D',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  grid: {
    padding: 6,
    paddingBottom: 20,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#444',
    marginBottom: 6,
  },
  emptyHint: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
  },
});
