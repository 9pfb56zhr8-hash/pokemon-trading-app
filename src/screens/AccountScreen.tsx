import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  Image, TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { spriteUrl, TYPE_COLORS } from '../data/pokemon';
import { colors } from '../theme';

const AVATAR_OPTIONS = [25, 133, 6, 94, 150, 196]; // Pikachu, Eevee, Charizard, Gengar, Mewtwo, Espeon

const TRADERS = [
  { name: 'AshKetchum',  avatarId: 25,  trades: 48, rating: 4.9, specialty: 'Electric' as const },
  { name: 'MistyWater',  avatarId: 134, trades: 32, rating: 4.7, specialty: 'Water' as const },
  { name: 'BrockRock',   avatarId: 74,  trades: 21, rating: 4.5, specialty: 'Normal' as const },
  { name: 'GaryOak',     avatarId: 282, trades: 61, rating: 4.8, specialty: 'Psychic' as const },
  { name: 'ProfessorOak',avatarId: 143, trades: 15, rating: 5.0, specialty: 'Normal' as const },
];

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View style={stat.wrap}>
      <Text style={stat.value}>{value}</Text>
      <Text style={stat.label}>{label}</Text>
    </View>
  );
}

function TraderRow({ trader, onFollow }: { trader: typeof TRADERS[0]; onFollow: () => void }) {
  const typeColor = TYPE_COLORS[trader.specialty];
  return (
    <View style={tr.wrap}>
      <View style={[tr.avatar, { backgroundColor: typeColor + '20' }]}>
        <Image source={{ uri: spriteUrl(trader.avatarId) }} style={tr.avatarImg} resizeMode="contain" />
      </View>
      <View style={tr.info}>
        <Text style={tr.name}>{trader.name}</Text>
        <View style={tr.metaRow}>
          <View style={[tr.typePill, { backgroundColor: typeColor }]}>
            <Text style={tr.typeText}>{trader.specialty}</Text>
          </View>
          <Text style={tr.trades}>{trader.trades} trades</Text>
          <Text style={tr.rating}>⭐ {trader.rating}</Text>
        </View>
      </View>
      <TouchableOpacity style={tr.followBtn} onPress={onFollow} activeOpacity={0.7}>
        <Text style={tr.followText}>Follow</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function AccountScreen() {
  const [avatarId, setAvatarId] = useState(25);
  const [username, setUsername] = useState('TrainerIzaiah');
  const [editing, setEditing] = useState(false);
  const [followed, setFollowed] = useState<Set<string>>(new Set());

  const save = () => {
    setEditing(false);
    Alert.alert('Profile Saved', 'Your profile has been updated.');
  };

  const follow = (name: string) => {
    setFollowed(prev => {
      const next = new Set(prev);
      if (next.has(name)) { next.delete(name); } else { next.add(name); }
      return next;
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Account</Text>
        <TouchableOpacity
          style={[styles.editBtn, editing && styles.editBtnActive]}
          onPress={editing ? save : () => setEditing(true)}
          activeOpacity={0.8}
        >
          <Text style={[styles.editBtnText, editing && styles.editBtnTextActive]}>
            {editing ? 'Save' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatarCircle}>
              <Image source={{ uri: spriteUrl(avatarId) }} style={styles.avatarImg} resizeMode="contain" />
            </View>
            {editing && (
              <View style={styles.avatarPicker}>
                {AVATAR_OPTIONS.map(id => (
                  <TouchableOpacity
                    key={id}
                    onPress={() => setAvatarId(id)}
                    style={[styles.avatarOption, avatarId === id && styles.avatarOptionActive]}
                    activeOpacity={0.7}
                  >
                    <Image source={{ uri: spriteUrl(id) }} style={styles.avatarOptionImg} resizeMode="contain" />
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {editing ? (
            <View style={styles.editFields}>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Username</Text>
                <TextInput
                  style={styles.fieldInput}
                  value={username}
                  onChangeText={setUsername}
                  autoCorrect={false}
                />
              </View>
            </View>
          ) : (
            <Text style={styles.username}>{username}</Text>
          )}
        </View>

        {/* Stats */}
        <View style={styles.statsCard}>
          <StatBox label="Cards Owned" value="6" />
          <View style={styles.statDivider} />
          <StatBox label="Trades Done" value="12" />
          <View style={styles.statDivider} />
          <StatBox label="Reputation" value="⭐ 4.8" />
          <View style={styles.statDivider} />
          <StatBox label="Portfolio" value="$502" />
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reputation Badges</Text>
          <View style={styles.badgesGrid}>
            {[
              { emoji: '⚡', label: 'First Trade',       color: '#F59E0B' },
              { emoji: '🔥', label: 'Hot Trader',        color: '#EF4444' },
              { emoji: '💎', label: 'Rare Finder',       color: '#8B5CF6' },
              { emoji: '💰', label: 'Power Seller',      color: '#10B981' },
              { emoji: '🏆', label: 'Top Rated',         color: '#F59E0B' },
              { emoji: '🛒', label: 'Hot Buyer',         color: '#3B82F6' },
              { emoji: '🎴', label: 'Card Master',       color: '#E3350D' },
              { emoji: '🌟', label: 'Legendary Collector', color: '#6F35FC' },
              { emoji: '🤝', label: 'Fair Dealer',       color: '#10B981' },
            ].map(b => (
              <View key={b.label} style={[styles.badge, { borderColor: b.color + '40' }]}>
                <Text style={styles.badgeEmoji}>{b.emoji}</Text>
                <Text style={styles.badgeLabel}>{b.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Find Traders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Find Traders</Text>
          <View style={styles.tradersList}>
            {TRADERS.map(trader => (
              <TraderRow
                key={trader.name}
                trader={trader}
                onFollow={() => follow(trader.name)}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const stat = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', paddingVertical: 4 },
  value: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  label: { fontSize: 10, fontWeight: '600', color: colors.textMuted, marginTop: 2, textAlign: 'center' },
});

const tr = StyleSheet.create({
  wrap: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  avatarImg: { width: 42, height: 42 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '800', color: colors.textPrimary, marginBottom: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  typePill: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  typeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  trades: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
  rating: { fontSize: 11, color: colors.textMuted, fontWeight: '600' },
  followBtn: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    borderWidth: 1.5, borderColor: colors.brand,
  },
  followText: { fontSize: 12, fontWeight: '700', color: colors.brand },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.borderLight,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  editBtn: {
    paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20,
    borderWidth: 1.5, borderColor: colors.border,
  },
  editBtnActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  editBtnText: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  editBtnTextActive: { color: '#fff' },
  scroll: { padding: 16, gap: 14 },
  profileCard: {
    backgroundColor: colors.surface, borderRadius: 20, padding: 20,
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 12, elevation: 3,
    alignItems: 'center',
  },
  avatarWrap: { alignItems: 'center', marginBottom: 14 },
  avatarCircle: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: colors.background, borderWidth: 3, borderColor: colors.brand,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 10,
  },
  avatarImg: { width: 78, height: 78 },
  avatarPicker: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  avatarOption: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.background,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'transparent',
  },
  avatarOptionActive: { borderColor: colors.brand },
  avatarOptionImg: { width: 34, height: 34 },
  username: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, marginTop: 4 },
  editFields: { width: '100%', gap: 12 },
  field: { gap: 4 },
  fieldLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  fieldInput: {
    backgroundColor: colors.background, borderRadius: 10, paddingHorizontal: 12,
    paddingVertical: 10, fontSize: 14, color: colors.textPrimary, fontWeight: '600',
    borderWidth: 1, borderColor: colors.border,
  },
  statsCard: {
    backgroundColor: colors.surface, borderRadius: 16, padding: 16,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  statDivider: { width: 1, height: 36, backgroundColor: colors.borderLight },
  section: {
    backgroundColor: colors.surface, borderRadius: 20, padding: 16,
    borderWidth: 1, borderColor: colors.borderLight,
    shadowColor: '#94A3B8', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  sectionTitle: {
    fontSize: 16, fontWeight: '800', color: colors.textPrimary,
    marginBottom: 14, letterSpacing: -0.3,
  },
  badgesGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 10,
  },
  badge: {
    width: '30%', backgroundColor: colors.background, borderRadius: 14, padding: 12,
    alignItems: 'center', borderWidth: 1, borderColor: colors.borderLight,
  },
  badgeEmoji: { fontSize: 24, marginBottom: 6 },
  badgeLabel: { fontSize: 10, fontWeight: '700', color: colors.textSecondary, textAlign: 'center' },
  tradersList: {},
});
