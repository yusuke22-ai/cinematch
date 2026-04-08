import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, SafeAreaView } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useStore } from '../store/useStore';

const FRIENDS = [
  { id:'1', name:'Yuki', initials:'YK', status:'視聴中 · 鬼滅の刃 S4', streak:12, color:'#EEEDFE', textColor:'#3C3489' },
  { id:'2', name:'Hana', initials:'HT', status:'完走 · Squid Game S2', streak:5, color:'#E1F5EE', textColor:'#0F6E56' },
  { id:'3', name:'Ryo',  initials:'RS', status:'新規登録 · 3件', streak:28, color:'#FAEEDA', textColor:'#633806' },
];

export default function FriendsScreen() {
  const { myId, streakCount } = useStore();
  const qrValue = `https://cinematch.app/add/${myId}`;

  const shareVia = async (platform: string) => {
    const msg = `CineMatchで友達になりましょう！ ID: ${myId}
${qrValue}`;
    if (platform === 'line') {
      const url = 'https://line.me/R/share?text=' + encodeURIComponent(msg);
      import('react-native').then(({ Linking }) => Linking.openURL(url));
    } else if (platform === 'x') {
      const url = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(msg);
      import('react-native').then(({ Linking }) => Linking.openURL(url));
    } else {
      await Share.share({ message: msg });
    }
  };

  const allStreaks = [...FRIENDS.map(f => ({ name: f.name, streak: f.streak })), { name: 'あなた', streak: streakCount }]
    .sort((a, b) => b.streak - a.streak);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>フレンド</Text>

        {/* Add friends */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>友達を追加する</Text>
          <View style={styles.snsRow}>
            {[
              { id:'line', label:'LINE', bg:'#06C755' },
              { id:'instagram', label:'Instagram', bg:'#E1306C' },
              { id:'x', label:'X', bg:'#000' },
            ].map(s => (
              <TouchableOpacity key={s.id} style={styles.snsBtn} onPress={() => shareVia(s.id)}>
                <View style={[styles.snsBtnIcon, { backgroundColor: s.bg }]}>
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '500' }}>{s.label[0]}</Text>
                </View>
                <Text style={styles.snsBtnLabel}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>または QR コードで追加</Text>
            <View style={styles.dividerLine} />
          </View>
          <View style={styles.qrWrap}>
            <QRCode value={qrValue} size={140} />
            <Text style={styles.qrSub}>このコードを友達に読んでもらう</Text>
            <Text style={styles.qrId}>{myId}</Text>
          </View>
        </View>

        {/* Friend activity */}
        <Text style={styles.sectionTitle}>フレンドのアクティビティ</Text>
        {FRIENDS.map(f => (
          <View key={f.id} style={styles.friendRow}>
            <View style={[styles.avatar, { backgroundColor: f.color }]}>
              <Text style={[styles.avatarText, { color: f.textColor }]}>{f.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.friendName}>{f.name}</Text>
              <Text style={styles.friendStatus}>{f.status}</Text>
            </View>
            <View style={styles.streakPill}>
              <Text style={styles.streakPillText}>🔥 {f.streak}日</Text>
            </View>
          </View>
        ))}

        {/* Ranking */}
        <View style={[styles.card, { marginTop: 14 }]}>
          <Text style={styles.cardTitle}>今週のストリークランキング</Text>
          {allStreaks.map((item, i) => (
            <View key={item.name} style={[styles.rankRow, item.name === 'あなた' && styles.rankRowMe]}>
              <Text style={[styles.rankNum, i === 0 && { color: '#BA7517' }, i === 1 && { color: '#888780' }]}>
                {i + 1}
              </Text>
              <Text style={[styles.rankName, item.name === 'あなた' && { color: '#3C3489', fontWeight: '500' }]}>
                {item.name}
              </Text>
              <Text style={[styles.rankStreak, item.name === 'あなた' && { color: '#534AB7' }]}>
                {item.streak}日連続
              </Text>
            </View>
          ))}
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  title: { fontSize: 18, fontWeight: '500', color: '#111', marginTop: 8, marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 0.5, borderColor: '#ddd', padding: 16, marginBottom: 16 },
  cardTitle: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 12 },
  snsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  snsBtn: { flex: 1, alignItems: 'center', gap: 5, padding: 12, borderRadius: 12, borderWidth: 0.5, borderColor: '#ddd' },
  snsBtnIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  snsBtnLabel: { fontSize: 11, fontWeight: '500', color: '#666' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  dividerLine: { flex: 1, height: 0.5, backgroundColor: '#ddd' },
  dividerText: { fontSize: 11, color: '#aaa' },
  qrWrap: { alignItems: 'center', gap: 10 },
  qrSub: { fontSize: 12, color: '#888', textAlign: 'center' },
  qrId: { fontSize: 13, fontWeight: '500', color: '#111', backgroundColor: '#F8F8F5', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 8, letterSpacing: 1 },
  sectionTitle: { fontSize: 14, fontWeight: '500', color: '#111', marginBottom: 12 },
  friendRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, backgroundColor: '#F8F8F5', borderRadius: 12, marginBottom: 8 },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 12, fontWeight: '500' },
  friendName: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 1 },
  friendStatus: { fontSize: 11, color: '#888' },
  streakPill: { backgroundColor: '#FAEEDA', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 20 },
  streakPillText: { fontSize: 11, fontWeight: '500', color: '#633806' },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  rankRowMe: { backgroundColor: '#EEEDFE', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, marginHorizontal: -4 },
  rankNum: { fontSize: 13, fontWeight: '500', color: '#888', width: 16, textAlign: 'center' },
  rankName: { flex: 1, fontSize: 13, color: '#111' },
  rankStreak: { fontSize: 12, color: '#888' },
});
