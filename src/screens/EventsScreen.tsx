import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { cardEvents, CardEvent } from '../data/pokemon';
import { colors } from '../theme';

const EVENT_COLORS: Record<CardEvent['type'], string> = {
  Convention: '#6F35FC',
  'Local Shop': '#10B981',
  Tournament: '#E3350D',
};

const EVENT_ICONS: Record<CardEvent['type'], string> = {
  Convention: '🏟',
  'Local Shop': '🏪',
  Tournament: '🏆',
};

function EventCard({ event }: { event: CardEvent }) {
  const color = EVENT_COLORS[event.type];

  return (
    <View style={card.wrap}>
      <View style={[card.colorBar, { backgroundColor: color }]} />
      <View style={card.body}>
        <View style={card.topRow}>
          <View style={[card.typePill, { backgroundColor: color + '15' }]}>
            <Text style={card.typeIcon}>{EVENT_ICONS[event.type]}</Text>
            <Text style={[card.typeLabel, { color }]}>{event.type}</Text>
          </View>
          <View style={card.distancePill}>
            <Text style={card.distanceText}>📍 {event.distance}</Text>
          </View>
        </View>

        <Text style={card.name}>{event.name}</Text>
        <Text style={card.venue}>{event.venue}</Text>
        <Text style={card.city}>{event.city}</Text>

        <View style={card.footer}>
          <View style={card.datePill}>
            <Text style={card.dateText}>📅  {event.date}</Text>
          </View>
          <TouchableOpacity style={[card.btn, { backgroundColor: color }]} activeOpacity={0.8}>
            <Text style={card.btnText}>Directions</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function EventsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nearby Events</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{cardEvents.length} upcoming</Text>
        </View>
      </View>

      <FlatList
        data={cardEvents}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <EventCard event={item} />}
      />
    </SafeAreaView>
  );
}

const card = StyleSheet.create({
  wrap: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  colorBar: { width: 4 },
  body: { flex: 1, padding: 16 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  typePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  typeIcon: { fontSize: 13 },
  typeLabel: { fontSize: 12, fontWeight: '700' },
  distancePill: {
    marginLeft: 'auto',
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  distanceText: { fontSize: 11, color: colors.textSecondary, fontWeight: '600' },
  name: { fontSize: 16, fontWeight: '800', color: colors.textPrimary, marginBottom: 3 },
  venue: { fontSize: 13, color: colors.textSecondary, fontWeight: '600', marginBottom: 1 },
  city: { fontSize: 12, color: colors.textMuted, marginBottom: 12 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  datePill: {
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateText: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
  btn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 12 },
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
  badge: {
    marginLeft: 10, backgroundColor: '#6F35FC',
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12,
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  list: { padding: 12, gap: 12, paddingBottom: 24 },
});
