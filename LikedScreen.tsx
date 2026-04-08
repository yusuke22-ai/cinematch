import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, Image, SafeAreaView } from 'react-native';
import { useStore } from '../store/useStore';

const SVC_COLOR: Record<string, string> = { netflix:'#E50914', prime:'#00A8E0', fod:'#FF6600' };
const SVC_LABEL: Record<string, string> = { netflix:'Netflix', prime:'Prime Video', fod:'FOD' };

export default function LikedScreen() {
  const { likedList, markOpened, streakCount, firedToday } = useStore();

  const openTrailer = (query: string) => {
    Linking.openURL('https://www.youtube.com/results?search_query=' + encodeURIComponent(query));
  };

  // 8割消化チェック
  const total = likedList.length;
  const opened = likedList.filter(m => m.opened).length;
  const showRefill = total > 0 && opened / total >= 0.8;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>みたいリスト</Text>
        <View style={[styles.streakBadge, firedToday && styles.streakOn]}>
          <Text>🔥</Text>
          <Text style={[styles.streakText, firedToday && styles.streakTextOn]}>{streakCount}日連続</Text>
        </View>
      </View>

      {showRefill && (
        <View style={styles.refillBanner}>
          <Text style={styles.refillIcon}>🎬</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.refillTitle}>リストが残り少なくなっています</Text>
            <Text style={styles.refillSub}>新しい作品を追加しませんか？</Text>
          </View>
        </View>
      )}

      {likedList.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>まだ「みたい」した作品がありません</Text>
          <Text style={styles.emptySub}>探すタブからスワイプしてみましょう</Text>
        </View>
      ) : (
        <FlatList
          data={[...likedList].reverse()}
          keyExtractor={m => m.id}
          renderItem={({ item: m }) => (
            <View style={styles.item}>
              {m.poster
                ? <Image source={{ uri: m.poster }} style={styles.thumb} />
                : <View style={styles.thumbPh} />
              }
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{m.title}</Text>
                <Text style={styles.itemMeta}>{m.meta}</Text>
                <View style={styles.itemBtns}>
                  <TouchableOpacity
                    style={[styles.openBtn, { backgroundColor: SVC_COLOR[m.service] }]}
                    onPress={() => markOpened(m.id)}
                  >
                    <Text style={styles.openBtnText}>{SVC_LABEL[m.service]}で観る</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.trailerBtn}
                    onPress={() => openTrailer(m.trailerQuery)}
                  >
                    <Text style={styles.trailerBtnText}>▶ 予告</Text>
                  </TouchableOpacity>
                  {m.opened && <Text style={styles.openedTag}>🔥 開いた</Text>}
                </View>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '500', color: '#111' },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, backgroundColor: '#F1EFE8' },
  streakOn: { backgroundColor: '#FAEEDA' },
  streakText: { fontSize: 11, fontWeight: '500', color: '#888' },
  streakTextOn: { color: '#633806' },
  refillBanner: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#FAEEDA', borderRadius: 16, padding: 14, marginBottom: 14 },
  refillIcon: { fontSize: 24 },
  refillTitle: { fontSize: 13, fontWeight: '500', color: '#3C3489', marginBottom: 2 },
  refillSub: { fontSize: 11, color: '#633806' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  emptyText: { fontSize: 14, color: '#888', marginBottom: 6 },
  emptySub: { fontSize: 11, color: '#aaa' },
  item: { flexDirection: 'row', gap: 12, padding: 10, backgroundColor: '#F8F8F5', borderRadius: 12, marginBottom: 8 },
  thumb: { width: 36, height: 50, borderRadius: 6 },
  thumbPh: { width: 36, height: 50, borderRadius: 6, backgroundColor: '#E8E8E5' },
  itemTitle: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 2 },
  itemMeta: { fontSize: 11, color: '#888', marginBottom: 6 },
  itemBtns: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  openBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  openBtnText: { color: '#fff', fontSize: 11, fontWeight: '500' },
  trailerBtn: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, borderWidth: 0.5, borderColor: '#ccc' },
  trailerBtnText: { fontSize: 11, color: '#666' },
  openedTag: { fontSize: 10, color: '#633806', backgroundColor: '#FAEEDA', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
});
