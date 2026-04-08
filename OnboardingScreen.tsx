import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, UserPrefs, MoodType } from '../types';
import { useStore } from '../store/useStore';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'> };

const GENRES = ['action','dark','sf','romance','comedy','horror','crime','fantasy','moving'];
const GENRE_LABEL: Record<string,string> = { action:'アクション', dark:'ダーク系', sf:'SF', romance:'ロマンス', comedy:'コメディ', horror:'ホラー', crime:'クライム', fantasy:'ファンタジー', moving:'感動系' };
const GENRE_ICON: Record<string,string> = { action:'⚡', dark:'🌑', sf:'🚀', romance:'💫', comedy:'😄', horror:'👁', crime:'🔍', fantasy:'✨', moving:'😢' };
const TYPES = ['anime','drama','kdrama','movie'];
const TYPE_LABEL: Record<string,string> = { anime:'アニメ', drama:'海外ドラマ', kdrama:'韓国ドラマ', movie:'映画' };
const TYPE_ICON: Record<string,string> = { anime:'🎌', drama:'📺', kdrama:'🇰🇷', movie:'🎬' };
const MOODS: { val: MoodType; title: string; desc: string }[] = [
  { val:'chill',   title:'まったり',   desc:'気楽に楽しめるもの' },
  { val:'intense', title:'ガッツリ',   desc:'引き込まれる重厚な作品' },
  { val:'moving',  title:'感動したい', desc:'泣ける、余韻が長い' },
  { val:'exciting',title:'興奮したい', desc:'スピード感、爽快感' },
];
const ERAS = ['new','2010s','2000s','classic'];
const ERA_LABEL: Record<string,string> = { new:'2020年代（最新）', '2010s':'2010年代', '2000s':'2000年代', classic:'名作・クラシック' };

export default function OnboardingScreen({ navigation }: Props) {
  const [step, setStep] = useState(1);
  const [prefs, setPrefs] = useState<UserPrefs>({ genres: [], types: [], mood: null, eras: [] });
  const { setPrefs: storeSetPrefs, completeOnboarding } = useStore();

  const toggle = (key: 'genres' | 'types' | 'eras', val: string) => {
    setPrefs(p => {
      const arr = p[key] as string[];
      return { ...p, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
    });
  };

  const next = () => {
    if (step < 4) { setStep(s => s + 1); return; }
    storeSetPrefs(prefs);
    completeOnboarding();
    navigation.replace('Main');
  };

  const canNext = () => {
    if (step === 1) return prefs.genres.length > 0;
    if (step === 2) return prefs.types.length > 0;
    if (step === 3) return prefs.mood !== null;
    return prefs.eras.length > 0;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* progress */}
      <View style={styles.progress}>
        {[1,2,3,4].map(i => (
          <View key={i} style={[styles.dot, i < step && styles.dotDone, i === step && styles.dotActive]} />
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.stepLabel}>STEP {step} / 4</Text>

        {step === 1 && <>
          <Text style={styles.question}>好きなジャンルは？</Text>
          <Text style={styles.sub}>複数選べます</Text>
          <View style={styles.grid}>
            {GENRES.map(g => (
              <TouchableOpacity key={g} style={[styles.pill, prefs.genres.includes(g) && styles.pillOn]} onPress={() => toggle('genres', g)}>
                <Text style={styles.pillIcon}>{GENRE_ICON[g]}</Text>
                <Text style={[styles.pillLabel, prefs.genres.includes(g) && styles.pillLabelOn]}>{GENRE_LABEL[g]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>}

        {step === 2 && <>
          <Text style={styles.question}>何をよく観ますか？</Text>
          <Text style={styles.sub}>複数選べます</Text>
          <View style={[styles.grid, styles.grid2]}>
            {TYPES.map(t => (
              <TouchableOpacity key={t} style={[styles.pill, prefs.types.includes(t as any) && styles.pillOn]} onPress={() => toggle('types', t)}>
                <Text style={styles.pillIcon}>{TYPE_ICON[t]}</Text>
                <Text style={[styles.pillLabel, prefs.types.includes(t as any) && styles.pillLabelOn]}>{TYPE_LABEL[t]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>}

        {step === 3 && <>
          <Text style={styles.question}>今夜の気分は？</Text>
          <Text style={styles.sub}>一番近いものを選んでください</Text>
          <View style={styles.moodGrid}>
            {MOODS.map(m => (
              <TouchableOpacity key={m.val} style={[styles.moodCard, prefs.mood === m.val && styles.moodCardOn]} onPress={() => setPrefs(p => ({ ...p, mood: m.val }))}>
                <Text style={[styles.moodTitle, prefs.mood === m.val && styles.moodTitleOn]}>{m.title}</Text>
                <Text style={[styles.moodDesc, prefs.mood === m.val && styles.moodDescOn]}>{m.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>}

        {step === 4 && <>
          <Text style={styles.question}>好きな年代は？</Text>
          <Text style={styles.sub}>複数選べます</Text>
          {ERAS.map(e => (
            <TouchableOpacity key={e} style={[styles.eraItem, prefs.eras.includes(e) && styles.eraItemOn]} onPress={() => toggle('eras', e)}>
              <Text style={[styles.eraLabel, prefs.eras.includes(e) && styles.eraLabelOn]}>{ERA_LABEL[e]}</Text>
              <View style={[styles.eraCheck, prefs.eras.includes(e) && styles.eraCheckOn]}>
                {prefs.eras.includes(e) && <Text style={{ color: '#fff', fontSize: 10 }}>✓</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </>}

        <View style={{ height: 24 }} />
        {step > 1 && (
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep(s => s - 1)}>
            <Text style={styles.backBtnText}>← 戻る</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={[styles.nextBtn, !canNext() && styles.nextBtnDisabled]} onPress={next} disabled={!canNext()}>
          <Text style={styles.nextBtnText}>{step === 4 ? '結果を見る →' : '次へ →'}</Text>
        </TouchableOpacity>
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  progress: { flexDirection: 'row', gap: 6, marginTop: 16, marginBottom: 24 },
  dot: { flex: 1, height: 3, borderRadius: 2, backgroundColor: '#E8E8E5' },
  dotDone: { backgroundColor: '#534AB7' },
  dotActive: { backgroundColor: '#AFA9EC' },
  stepLabel: { fontSize: 11, fontWeight: '500', color: '#aaa', marginBottom: 6, letterSpacing: 0.5 },
  question: { fontSize: 20, fontWeight: '500', color: '#111', marginBottom: 6, lineHeight: 28 },
  sub: { fontSize: 13, color: '#888', marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  grid2: {},
  pill: { width: '30%', padding: 12, borderRadius: 12, borderWidth: 0.5, borderColor: '#ddd', alignItems: 'center', backgroundColor: '#fff' },
  pillOn: { borderColor: '#534AB7', backgroundColor: '#EEEDFE' },
  pillIcon: { fontSize: 18, marginBottom: 4 },
  pillLabel: { fontSize: 11, fontWeight: '500', color: '#888', textAlign: 'center' },
  pillLabelOn: { color: '#3C3489' },
  moodGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  moodCard: { width: '47%', padding: 14, borderRadius: 12, borderWidth: 0.5, borderColor: '#ddd', backgroundColor: '#fff' },
  moodCardOn: { borderColor: '#534AB7', backgroundColor: '#EEEDFE' },
  moodTitle: { fontSize: 13, fontWeight: '500', color: '#111', marginBottom: 3 },
  moodTitleOn: { color: '#3C3489' },
  moodDesc: { fontSize: 11, color: '#888', lineHeight: 16 },
  moodDescOn: { color: '#534AB7' },
  eraItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 12, borderWidth: 0.5, borderColor: '#ddd', marginBottom: 8, backgroundColor: '#fff' },
  eraItemOn: { borderColor: '#534AB7', backgroundColor: '#EEEDFE' },
  eraLabel: { fontSize: 13, fontWeight: '500', color: '#888' },
  eraLabelOn: { color: '#3C3489' },
  eraCheck: { width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  eraCheckOn: { backgroundColor: '#534AB7', borderColor: '#534AB7' },
  backBtn: { marginBottom: 12 },
  backBtnText: { fontSize: 12, color: '#aaa' },
  nextBtn: { backgroundColor: '#111', borderRadius: 12, padding: 14, alignItems: 'center' },
  nextBtnDisabled: { opacity: 0.3 },
  nextBtnText: { color: '#fff', fontSize: 14, fontWeight: '500' },
});
