import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie, UserPrefs } from '../types';
import { ALL_MOVIES } from '../constants/movies';

function calcMatch(m: Omit<Movie, 'match' | 'opened'>, prefs: UserPrefs): number {
  let score = m.baseMatch;
  let bonus = 0;
  bonus += m.genres.filter(g => prefs.genres.includes(g)).length * 4;
  if (m.types.some(t => prefs.types.includes(t))) bonus += 6;
  if (prefs.mood && m.mood === prefs.mood) bonus += 5;
  if (m.eras.some(e => prefs.eras.includes(e))) bonus += 3;
  return Math.min(99, Math.round(score + bonus));
}

interface State {
  // onboarding
  prefs: UserPrefs;
  onboardingDone: boolean;
  setPrefs: (prefs: UserPrefs) => void;
  completeOnboarding: () => void;

  // swipe
  deck: Movie[];
  currentIndex: number;
  buildDeck: () => void;
  swipe: (action: 'yes' | 'no') => void;

  // liked list
  likedList: Movie[];
  markOpened: (id: string) => void;

  // streak
  streakCount: number;
  firedToday: boolean;
  triggerStreak: () => void;

  // my user id (for QR/share)
  myId: string;
}

function genId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'CM-';
  for (let i = 0; i < 4; i++) id += chars[Math.floor(Math.random() * chars.length)];
  id += '-';
  for (let i = 0; i < 4; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

export const useStore = create<State>((set, get) => ({
  prefs: { genres: [], types: [], mood: null, eras: [] },
  onboardingDone: false,

  setPrefs: (prefs) => set({ prefs }),

  completeOnboarding: () => {
    set({ onboardingDone: true });
    get().buildDeck();
    AsyncStorage.setItem('onboardingDone', '1');
    AsyncStorage.setItem('prefs', JSON.stringify(get().prefs));
  },

  deck: [],
  currentIndex: 0,

  buildDeck: () => {
    const { prefs } = get();
    const deck: Movie[] = ALL_MOVIES
      .map(m => ({ ...m, match: calcMatch(m, prefs), opened: false }))
      .sort((a, b) => b.match - a.match);
    set({ deck, currentIndex: 0 });
  },

  swipe: (action) => {
    const { deck, currentIndex, likedList } = get();
    const movie = deck[currentIndex];
    if (!movie) return;
    if (action === 'yes') {
      set({ likedList: [...likedList, movie] });
    }
    set({ currentIndex: currentIndex + 1 });
  },

  likedList: [],

  markOpened: (id) => {
    set(state => ({
      likedList: state.likedList.map(m => m.id === id ? { ...m, opened: true } : m),
    }));
    get().triggerStreak();
  },

  streakCount: 0,
  firedToday: false,

  triggerStreak: () => {
    if (get().firedToday) return;
    set(state => ({
      streakCount: state.streakCount + 1,
      firedToday: true,
    }));
    AsyncStorage.setItem('streak', String(get().streakCount));
  },

  myId: genId(),
}));
