import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, Linking, Share,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

const MY_ID = 'CM-' + Math.random().toString(36).slice(2,6).toUpperCase() + '-' + Math.random().toString(36).slice(2,6).toUpperCase();

const FRIENDS = [
  { id: '1', initials: 'YK', name: 'Yuki',  status: '視聴中 · 鬼滅の刃 S4', streak: 12, bg: '#EEEDFE', color: '#3C3489' },
  { id: '2', initials: 'HT', name: 'Hana',  status: '完走 · Squid Game S2',  streak: 5,  bg: '#E1F5EE', color: '#0F6E56' },
  { id: '3', initials: 'RS', name: 'Ryo',   status: '新規登録 · 3件',         streak: 28, bg: '#FAEEDA', color: '#633806' },
];

interface Props {
  myStreak: number;
}

export default function FriendScreen({ myStreak }: Props) {
  const shareInvite = async (platform: 'line' | 'instagram' | 'x') => {
    const msg = `CineMatchで友達になりましょう！ ID: ${MY_ID}\nhttps://cinematch.app/add/${MY_ID}`;
    if (platform === 'line') {
      Linking.openURL(`https://line.me/R/share?text=${encodeURIComponent(msg)}`);
    } else if (platform === 'x') {
      Linking.openURL(`https://twitter.com/intent/tweet?text=${encodeURIComponent(msg)}`);
    } else {
      // Instagramはシェアシートを使う
      Share.share({ message: msg });
    }
  };

  const ranking = [
    ...FRIENDS,
    { id: 'me', initials: 'ME', name: 'あなた', status: '', streak: myStreak, bg: '#534AB7', color: '#fff' },
  ].sort((a, b) => b.streak - a.streak);

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.pageTitle}>フレンド</Text>

        {/* 友達追加カード */}
        <View style={s.addCard}>
          <Text style={s.addTitle}>友達を追加する</Text>
          <View style={s.snsRow}>
            <TouchableOpacity style={s.snsBtn} onPress={() => shareInvite('line')}>
              <View style={[s.snsIcon, { backgroundColor: '#06C755' }]}>
                <Text style={{ color: '#fff', fontSize: 14 }}>L</Text>
              </View>
              <Text style={s.snsBtnLabel}>LINE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.snsBtn} onPress={() => shareInvite('instagram')}>
              <View style={[s.snsIcon, { backgroundColor: '#E1306C' }]}>
                <Text style={{ color: '#fff', fontSize: 12 }}>In</Text>
              </View>
              <Text style={s.snsBtnLabel}>Instagram</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.snsBtn} onPress={() => shareInvite('x')}>
              <View style={[s.snsIcon, { backgroundColor: '#000' }]}>
                <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700' }}>X</Text>
              </View>
              <Text style={s.snsBtnLabel}>X</Text>
            </TouchableOpacity>
          </View>

          <View style={s.divider}>
            <View style={s.dividerLine} />
            <Text style={s.dividerText}>または QR コードで追加</Text>
            <View style={s.dividerLine} />
          </View>

          <View style={s.qrWrap}>
            <QRCode value={`https://cinematch.app/add/${MY_ID}`} size={140} />
            <Text style={s.qrLabel}>このコードを友達に読んでもらう</Text>
            <View style={s.myIdBadge}><Text style={s.myIdText}>{MY_ID}</Text></View>
          </View>
        </View>

        {/* フレンドのアクティビティ */}
        <Text style={s.sectionTitle}>フレンドのアクティビティ</Text>
        {FRIENDS.map(f => (
          <View key={f.id} style={s.friendRow}>
            <View style={[s.avatar, { backgroundColor: f.bg }]}>
              <Text style={[s.avatarText, { color: f.color }]}>{f.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.friendName}>{f.name}</Text>
              <Text style={s.friendStatus} numberOfLines={1}>{f.status}</Text>
            </View>
            <View style={s.streakPill}>
              <Text style={s.streakPillFire}>🔥</Text>
              <Text style={s.streakPillText}>{f.streak}日</Text>
            </View>
          </View>
        ))}

        {/* ランキング */}
        <View style={s.rankCard}>
          <Text style={s.rankTitle}>今週のストリークランキング</Text>
          {ranking.map((f, i) => (
            <View key={f.id} style={[s.rankRow, f.id === 'me' && s.rankRowMe]}>
              <Text style={[s.rankNum, i === 0 && { color: '#BA7517' }, i === 1 && { color: '#888' }]}>{i + 1}</Text>
              <View style={[s.rankAvatar, { backgroundColor: f.bg }]}>
                <Text style={[s.rankAvatarText, { color: f.color }]}>{f.initials}</Text>
              </View>
              <Text style={[s.rankName, f.id === 'me' && { color: '#3C3489', fontWeight: '500' }]}>{f.name}</Text>
              <Text style={[s.rankStreak, f.id === 'me' && { color: '#534AB7' }]}>{f.streak}日連続</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 16 },
  pageTitle: { fontSize: 18, fontWeight: '500', color: '#111', marginBottom: 16 },
  addCard: { backgroundColor: '#fff', borderWidth: 0.5, borderColor: '#e5e5e5', borderRadius: 16, padding: 16, marginBottom: 16 },
  addTitle: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 12 },
  snsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  snsBtn: { flex: 1, alignItems: 'center', gap: 5, padding: 12, borderRadius: 12, borderWidth: 0.5, borderColor: '#e5e5e5' },
  snsIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  snsBtnLabel: { fontSize: 11, fontWeight: '500', color: '#888' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  dividerLine: { flex: 1, height: 0.5, backgroundColor: '#e5e5e5' },
  dividerText: { fontSize: 11, color: '#bbb' },
  qrWrap: { alignItems: 'center', gap: 10 },
  qrLabel: { fontSize: 12, color: '#888' },
  myIdBadge: { backgroundColor: '#f5f5f5', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 8 },
  myIdText: { fontSize: 13, fontWeight: '500', color: '#111', letterSpacing: 1 },
  sectionTitle: { fontSize: 14, fontWeight: '500', color: '#111', marginBottom: 12 },
  friendRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, backgroundColor: '#f8f8f8', borderRadius: 12, marginBottom: 8 },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 12, fontWeight: '500' },
  friendName: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 1 },
  friendStatus: { fontSize: 11, color: '#888' },
  streakPill: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#FAEEDA', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 20 },
  streakPillFire: { fontSize: 12 },
  streakPillText: { fontSize: 11, fontWeight: '500', color: '#633806' },
  rankCard: { backgroundColor: '#fff', borderWidth: 0.5, borderColor: '#e5e5e5', borderRadius: 16, padding: 16, marginTop: 14 },
  rankTitle: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 12 },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  rankRowMe: { backgroundColor: '#EEEDFE', borderRadius: 8, padding: 6, marginHorizontal: -2 },
  rankNum: { fontSize: 13, fontWeight: '500', color: '#aaa', width: 16, textAlign: 'center' },
  rankAvatar: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  rankAvatarText: { fontSize: 10, fontWeight: '500' },
  rankName: { flex: 1, fontSize: 13, color: '#111' },
  rankStreak: { fontSize: 12, color: '#888' },
});
