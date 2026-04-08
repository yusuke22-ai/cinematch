import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const TABS = [
  { name: 'Swipe',   label: '探す',     icon: '⊞' },
  { name: 'Liked',   label: 'みたい',   icon: '♡' },
  { name: 'Friends', label: 'フレンド', icon: '◎' },
];

export default function TabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab, i) => {
        const focused = state.index === i;
        return (
          <TouchableOpacity key={tab.name} style={styles.item} onPress={() => navigation.navigate(tab.name)}>
            <Text style={[styles.icon, focused && styles.iconActive]}>{tab.icon}</Text>
            <Text style={[styles.label, focused && styles.labelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', borderTopWidth: 0.5, borderTopColor: '#E8E8E5', backgroundColor: '#fff', paddingVertical: 8, paddingBottom: 12 },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  icon: { fontSize: 20, color: '#aaa' },
  iconActive: { color: '#534AB7' },
  label: { fontSize: 9, color: '#aaa' },
  labelActive: { color: '#534AB7' },
});
