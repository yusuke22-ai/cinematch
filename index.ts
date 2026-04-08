export type ContentType = 'movie' | 'anime' | 'drama' | 'kdrama';
export type ServiceType = 'netflix' | 'prime' | 'fod';
export type MoodType = 'chill' | 'intense' | 'moving' | 'exciting';

export interface Movie {
  id: string;
  title: string;
  meta: string;
  type: ContentType;
  baseMatch: number;
  match: number;
  tags: string[];
  tmdb_id: number;
  media: 'movie' | 'tv';
  poster: string | null;
  genres: string[];
  types: ContentType[];
  mood: MoodType;
  eras: string[];
  service: ServiceType;
  opened: boolean;
  trailerQuery: string;
}

export interface UserPrefs {
  genres: string[];
  types: ContentType[];
  mood: MoodType | null;
  eras: string[];
}

export interface Friend {
  id: string;
  name: string;
  initials: string;
  status: string;
  streak: number;
  color: string;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Swipe: undefined;
  Liked: undefined;
  Friends: undefined;
};
