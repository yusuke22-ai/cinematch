import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STREAK_KEY = 'cinematch_streak';
const LAST_FIRED_KEY = 'cinematch_last_fired';

export function useStreak() {
  const [streakCount, setStreakCount] = useState(0);
  const [firedToday, setFiredToday] = useState(false);
  const [showFirePopup, setShowFirePopup] = useState(false);

  const loadStreak = useCallback(async () => {
    try {
      const streak = await AsyncStorage.getItem(STREAK_KEY);
      const lastFired = await AsyncStorage.getItem(LAST_FIRED_KEY);
      if (streak) setStreakCount(parseInt(streak, 10));
      if (lastFired) {
        const today = new Date().toDateString();
        setFiredToday(lastFired === today);
      }
    } catch {}
  }, []);

  const triggerFire = useCallback(async () => {
    const today = new Date().toDateString();
    if (firedToday) return;
    const newStreak = streakCount + 1;
    setStreakCount(newStreak);
    setFiredToday(true);
    setShowFirePopup(true);
    try {
      await AsyncStorage.setItem(STREAK_KEY, String(newStreak));
      await AsyncStorage.setItem(LAST_FIRED_KEY, today);
    } catch {}
    setTimeout(() => setShowFirePopup(false), 3000);
  }, [firedToday, streakCount]);

  return { streakCount, firedToday, showFirePopup, setShowFirePopup, loadStreak, triggerFire };
}
