import React, { useState, useCallback } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import SwipeScreen from '../screens/SwipeScreen';
import LikedScreen from '../screens/LikedScreen';
import FriendScreen from '../screens/FriendScreen';
import { Movie, UserPrefs } from '../types';
import { useStreak } from '../hooks/useStreak';

type Tab = 'swipe' | 'liked' | 'friends';

interface Props {
  userPrefs: UserPrefs;
}

export default function MainTabs({ userPrefs }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('swipe');
  const [likedMovies, setLikedMovies] = useState<Movie[]>([]);
  const { streakCount, triggerFire } = useStreak();

  const handleLike = useCallback((movie: Movie) => {
    setLikedMovies(prev => [...prev, movie]);
  }, []);

  const handleOpenMovie = useCallback((movie: Movie) => {
    triggerFire();
    setLikedMovies(prev =>
      prev.map(m => m.id === movie.id ? { ...m, opened: true } : m)
    );
  }, [triggerFire]);

  return (
    <View style={s.container}>
      <View style={s.content}>
        {activeTab === 'swipe' && (
          <SwipeScreen userPrefs={userPrefs} onLike={handleLike} />
        )}
        {activeTab === 'liked' && (
          <LikedScreen
            likedMovies={likedMovies}
            streakCount={streakCount}
            onRefill={() => setActiveTab('swipe')}
            onOpenMovie={handleOpenMovie}
          />
        )}
        {activeTab === 'friends' && (
          <FriendScreen myStreak={streakCount} />
        )}
      </View>

      {/* ボトムナビ */}
      <View style={s.nav}>
        <NavItem icon="⊞" label="探す"      active={activeTab === 'swipe'}   onPress={() => setActiveTab('swipe')} />
        <NavItem icon="♡" label="みたい"    active={activeTab === 'liked'}   onPress={() => setActiveTab('liked')} badge={likedMovies.length} />
        <NavItem icon="◎" label="フレンド"  active={activeTab === 'friends'} onPress={() => setActiveTab('friends')} />
      </View>
    </View>
  );
}

function NavItem({ icon, label, active, onPress, badge }: {
  icon: string; label: string; active: boolean;
  onPress: () => void; badge?: number;
}) {
  return (
    <TouchableOpacity style={s.navItem} onPress={onPress}>
      <View>
        <Text style={[s.navIcon, active && s.navIconActive]}>{icon}</Text>
        {badge != null && badge > 0 && (
          <View style={s.badge}><Text style={s.badgeText}>{badge}</Text></View>
        )}
      </View>
      <Text style={[s.navLabel, active && s.navLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1 },
  nav: { flexDirection: 'row', borderTopWidth: 0.5, borderColor: '#e5e5e5', backgroundColor: '#fff', paddingBottom: 20, paddingTop: 8 },
  navItem: { flex: 1, alignItems: 'center', gap: 3 },
  navIcon: { fontSize: 20, color: '#ccc' },
  navIconActive: { color: '#534AB7' },
  navLabel: { fontSize: 9, color: '#bbb' },
  navLabelActive: { color: '#534AB7' },
  badge: { position: 'absolute', top: -4, right: -8, backgroundColor: '#534AB7', borderRadius: 8, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '500' },
});
