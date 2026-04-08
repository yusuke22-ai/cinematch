import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Linking,
  Animated, PanResponder, Dimensions, Image, SafeAreaView,
} from 'react-native';
import { useStore } from '../store/useStore';
import { fetchPoster } from '../services/tmdb';
import FirePopup from '../components/FirePopup';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = 80;

const TYPE_LABEL: Record<string, string> = { movie:'映画', anime:'アニメ', drama:'ドラマ', kdrama:'韓国ドラマ' };
const SVC_LABEL: Record<string, string> = { netflix:'Netflix', prime:'Prime Video', fod:'FOD' };
const SVC_COLOR: Record<string, string> = { netflix:'#E50914', prime:'#00A8E0', fod:'#FF6600' };

export default function SwipeScreen() {
  const { deck, currentIndex, swipe, streakCount, firedToday } = useStore();
  const movie = deck[currentIndex];
  const nextMovie = deck[currentIndex + 1];

  const pan = useRef(new Animated.ValueXY()).current;
  const rotate = pan.x.interpolate({ inputRange: [-200, 200], outputRange: ['-12deg', '12deg'] });
  const yesOpacity = pan.x.interpolate({ inputRange: [30, 100], outputRange: [0, 1], extrapolate: 'clamp' });
  const noOpacity  = pan.x.interpolate({ inputRange: [-100, -30], outputRange: [1, 0], extrapolate: 'clamp' });
  const [showFire, setShowFire] = useState(false);
  const [posters, setPosters] = useState<Record<string, string>>({});

  // fetch poster for current + next
  useEffect(() => {
    [movie, nextMovie].filter(Boolean).forEach(async m => {
      if (!m || posters[m.id]) return;
      const url = await fetchPoster(m.tmdb_id, m.media);
      if (url) setPosters(prev => ({ ...prev, [m!.id]: url }));
    });
  }, [currentIndex]);

  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
    onPanResponderRelease: (_, g) => {
      if (g.dx > SWIPE_THRESHOLD) {
        Animated.timing(pan, { toValue: { x: width + 100, y: g.dy }, duration: 280, useNativeDriver: false }).start(() => {
          pan.setValue({ x: 0, y: 0 });
          swipe('yes');
        });
      } else if (g.dx < -SWIPE_THRESHOLD) {
        Animated.timing(pan, { toValue: { x: -(width + 100), y: g.dy }, duration: 280, useNativeDriver: false }).start(() => {
          pan.setValue({ x: 0, y: 0 });
          swipe('no');
        });
      } else {
        Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      }
    },
  })).current;

  const doSwipe = (action: 'yes' | 'no') => {
    const toX = action === 'yes' ? width + 100 : -(width + 100);
    Animated.timing(pan, { toValue: { x: toX, y: 0 }, duration: 280, useNativeDriver: false }).start(() => {
      pan.setValue({ x: 0, y: 0 });
      swipe(action);
    });
  };

  const openTrailer = (query: string) => {
    Linking.openURL('https://www.youtube.com/results?search_query=' + encodeURIComponent(query));
  };

  if (!movie) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>全部チェック完了！</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isHigh = movie.match >= 80;
  const posterUrl = posters[movie.id];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.appTitle}>CineMatch</Text>
        <View style={[styles.streakBadge, firedToday && styles.streakOn]}>
          <Text>🔥</Text>
          <Text style={[styles.streakText, firedToday && styles.streakTextOn]}>{streakCount}日</Text>
        </View>
      </View>

      {/* Back card */}
      {nextMovie && (
        <View style={[styles.card, styles.backCard]}>
          {posters[nextMovie.id] && <Image source={{ uri: posters[nextMovie.id] }} style={styles.poster} />}
        </View>
      )}

      {/* Front card */}
      <Animated.View
        style={[styles.card, { transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }] }]}
        {...panResponder.panHandlers}
      >
        {/* Swipe hints */}
        <Animated.View style={[styles.hintYes, { opacity: yesOpacity }]}>
          <Text style={styles.hintYesText}>みたい ✓</Text>
        </Animated.View>
        <Animated.View style={[styles.hintNo, { opacity: noOpacity }]}>
          <Text style={styles.hintNoText}>✕ パス</Text>
        </Animated.View>

        {/* Poster */}
        <View style={styles.posterArea}>
          {posterUrl
            ? <Image source={{ uri: posterUrl }} style={styles.poster} />
            : <View style={styles.posterPh} />
          }
          <View style={styles.posterOverlay} />
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{TYPE_LABEL[movie.type]}</Text>
          </View>
          <View style={[styles.svcBadge, { backgroundColor: SVC_COLOR[movie.service] }]}>
            <Text style={styles.svcText}>{SVC_LABEL[movie.service]}</Text>
          </View>
          <TouchableOpacity style={styles.trailerBtn} onPress={() => openTrailer(movie.trailerQuery)}>
            <Text style={styles.trailerBtnText}>▶ 予告を観る</Text>
          </TouchableOpacity>
          <View style={styles.posterTitleArea}>
            <Text style={styles.posterTitle}>{movie.title}</Text>
            <Text style={styles.posterMeta}>{movie.meta}</Text>
          </View>
        </View>

        {/* Card body */}
        <View style={styles.cardBody}>
          <View style={styles.matchRow}>
            <Text style={styles.matchLabel}>マッチ率</Text>
            <Text style={[styles.matchPct, isHigh ? styles.matchHigh : styles.matchMid]}>{movie.match}%</Text>
          </View>
          <View style={styles.matchTrack}>
            <View style={[styles.matchFill, isHigh ? styles.fillHigh : styles.fillMid, { width: `${movie.match}%` }]} />
          </View>
          <View style={styles.tagRow}>
            {movie.tags.map(t => <View key={t} style={styles.tag}><Text style={styles.tagText}>{t}</Text></View>)}
          </View>
        </View>
      </Animated.View>

      {/* Action buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actBtn} onPress={() => doSwipe('no')}>
          <View style={[styles.actIcon, styles.actNo]}>
            <Text style={{ color: '#D85A30', fontSize: 22 }}>✕</Text>
          </View>
          <Text style={styles.actLabel}>パス</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actBtn} onPress={() => doSwipe('yes')}>
          <View style={[styles.actIcon, styles.actYes]}>
            <Text style={{ color: '#1D9E75', fontSize: 22 }}>✓</Text>
          </View>
          <Text style={styles.actLabel}>みたい</Text>
        </TouchableOpacity>
      </View>

      {showFire && <FirePopup streakCount={streakCount} onClose={() => setShowFire(false)} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 8 },
  appTitle: { fontSize: 18, fontWeight: '500', color: '#111' },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, backgroundColor: '#F1EFE8' },
  streakOn: { backgroundColor: '#FAEEDA' },
  streakText: { fontSize: 13, fontWeight: '500', color: '#888780' },
  streakTextOn: { color: '#633806' },
  card: { position: 'absolute', top: 70, left: 16, right: 16, borderRadius: 20, backgroundColor: '#fff', borderWidth: 0.5, borderColor: '#ccc', overflow: 'hidden', elevation: 3 },
  backCard: { top: 78, left: 24, right: 24, transform: [{ scale: 0.96 }], zIndex: 0 },
  posterArea: { height: 280, position: 'relative' },
  poster: { width: '100%', height: '100%', resizeMode: 'cover' },
  posterPh: { width: '100%', height: '100%', backgroundColor: '#F1EFE8' },
  posterOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 110, backgroundColor: 'rgba(0,0,0,0.5)' },
  typeBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: '#FAEEDA', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  typeText: { fontSize: 10, fontWeight: '500', color: '#633806' },
  svcBadge: { position: 'absolute', top: 10, right: 10, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  svcText: { fontSize: 10, fontWeight: '500', color: '#fff' },
  trailerBtn: { position: 'absolute', bottom: 38, right: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)' },
  trailerBtnText: { color: '#fff', fontSize: 11, fontWeight: '500' },
  posterTitleArea: { position: 'absolute', bottom: 10, left: 14, right: 14 },
  posterTitle: { color: '#fff', fontSize: 18, fontWeight: '500', marginBottom: 2 },
  posterMeta: { color: 'rgba(255,255,255,0.6)', fontSize: 10 },
  hintYes: { position: 'absolute', top: 14, right: 10, zIndex: 10, backgroundColor: '#E1F5EE', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, borderWidth: 1.5, borderColor: '#1D9E75' },
  hintYesText: { color: '#0F6E56', fontSize: 12, fontWeight: '500' },
  hintNo: { position: 'absolute', top: 14, left: 10, zIndex: 10, backgroundColor: '#FAECE7', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, borderWidth: 1.5, borderColor: '#D85A30' },
  hintNoText: { color: '#712B13', fontSize: 12, fontWeight: '500' },
  cardBody: { padding: 12 },
  matchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  matchLabel: { fontSize: 11, color: '#888' },
  matchPct: { fontSize: 20, fontWeight: '500' },
  matchHigh: { color: '#0F6E56' },
  matchMid: { color: '#854F0B' },
  matchTrack: { height: 4, backgroundColor: '#F1EFE8', borderRadius: 2, overflow: 'hidden', marginBottom: 8 },
  matchFill: { height: 4, borderRadius: 2 },
  fillHigh: { backgroundColor: '#1D9E75' },
  fillMid: { backgroundColor: '#BA7517' },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  tag: { backgroundColor: '#F1EFE8', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  tagText: { fontSize: 10, color: '#666' },
  actionRow: { position: 'absolute', bottom: 16, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 32 },
  actBtn: { alignItems: 'center', gap: 4 },
  actIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 0.5, borderColor: '#ccc' },
  actNo: { backgroundColor: '#FAECE7' },
  actYes: { backgroundColor: '#E1F5EE' },
  actLabel: { fontSize: 10, color: '#888' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16, color: '#888' },
});
