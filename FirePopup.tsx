import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';

interface Props {
  streakCount: number;
  onClose: () => void;
}

export default function FirePopup({ streakCount, onClose }: Props) {
  const scale = new Animated.Value(0.4);

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, []);

  const emoji = streakCount >= 7 ? '🔥🔥🔥' : streakCount >= 3 ? '🔥🔥' : '🔥';
  const title = streakCount === 1 ? '最初の炎、ゲット！' : `${streakCount}日連続！`;

  return (
    <TouchableOpacity style={styles.overlay} onPress={onClose} activeOpacity={1}>
      <Animated.View style={[styles.popup, { transform: [{ scale }] }]}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.sub}>アプリから作品を開きました</Text>
        <Text style={styles.count}>{streakCount}日連続</Text>
        <Text style={styles.hint}>タップで閉じる</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.2)', alignItems: 'center', justifyContent: 'center', zIndex: 200 },
  popup: { backgroundColor: '#fff', borderRadius: 20, padding: 28, alignItems: 'center', maxWidth: 260, borderWidth: 0.5, borderColor: '#ddd' },
  emoji: { fontSize: 52, marginBottom: 10 },
  title: { fontSize: 17, fontWeight: '500', color: '#111', marginBottom: 4 },
  sub: { fontSize: 12, color: '#888', marginBottom: 4 },
  count: { fontSize: 28, fontWeight: '500', color: '#BA7517', marginTop: 6 },
  hint: { fontSize: 11, color: '#aaa', marginTop: 12 },
});
