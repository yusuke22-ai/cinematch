import { Movie } from '../types';

export const TMDB_KEY = 'YOUR_TMDB_API_KEY'; // TMDBで無料取得
export const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

// 映画14本・ドラマ4本・アニメ3本
export const ALL_MOVIES: Movie[] = [
  // 映画
  { id: '1', title: 'インターステラー', meta: '映画 · 2014 · 169分', type: 'movie', baseMatch: 91, tags: ['SF', '感情に刺さる', 'スケール大'], tmdb_id: 157336, media: 'movie', poster: null, genres: ['sf'], types: ['movie'], mood: 'moving', eras: ['2010s'], trailerQuery: 'インターステラー 予告編' },
  { id: '2', title: 'ダークナイト', meta: '映画 · 2008 · 152分', type: 'movie', baseMatch: 88, tags: ['アクション', '哲学的', '悪役'], tmdb_id: 155, media: 'movie', poster: null, genres: ['action', 'dark'], types: ['movie'], mood: 'exciting', eras: ['2000s'], trailerQuery: 'ダークナイト 予告編' },
  { id: '3', title: 'オッペンハイマー', meta: '映画 · 2023 · 180分', type: 'movie', baseMatch: 72, tags: ['実話', '重厚', '歴史'], tmdb_id: 872585, media: 'movie', poster: null, genres: ['dark'], types: ['movie'], mood: 'intense', eras: ['new'], trailerQuery: 'オッペンハイマー 日本語 予告' },
  { id: '4', title: 'マトリックス', meta: '映画 · 1999 · 136分', type: 'movie', baseMatch: 85, tags: ['SF', 'アクション', '哲学'], tmdb_id: 603, media: 'movie', poster: null, genres: ['sf', 'action'], types: ['movie'], mood: 'exciting', eras: ['classic', '2000s'], trailerQuery: 'マトリックス 予告編' },
  { id: '5', title: 'パラサイト', meta: '映画 · 2019 · 132分', type: 'movie', baseMatch: 86, tags: ['韓国', '社会批判', '衝撃'], tmdb_id: 496243, media: 'movie', poster: null, genres: ['dark', 'crime'], types: ['movie'], mood: 'intense', eras: ['2010s'], trailerQuery: 'パラサイト 映画 予告' },
  { id: '6', title: 'ショーシャンクの空に', meta: '映画 · 1994 · 142分', type: 'movie', baseMatch: 90, tags: ['感動', '友情', '希望'], tmdb_id: 278, media: 'movie', poster: null, genres: ['moving'], types: ['movie'], mood: 'moving', eras: ['classic'], trailerQuery: 'ショーシャンクの空に 予告' },
  { id: '7', title: 'セッション', meta: '映画 · 2014 · 107分', type: 'movie', baseMatch: 82, tags: ['音楽', '狂気', '緊迫感'], tmdb_id: 244786, media: 'movie', poster: null, genres: ['dark', 'moving'], types: ['movie'], mood: 'intense', eras: ['2010s'], trailerQuery: 'セッション 映画 予告' },
  { id: '8', title: 'ジョーカー', meta: '映画 · 2019 · 122分', type: 'movie', baseMatch: 84, tags: ['ダーク', '心理', '社会'], tmdb_id: 475557, media: 'movie', poster: null, genres: ['dark', 'crime'], types: ['movie'], mood: 'intense', eras: ['2010s'], trailerQuery: 'ジョーカー 映画 予告' },
  { id: '9', title: '君の名は。', meta: '映画 · 2016 · 106分', type: 'movie', baseMatch: 80, tags: ['感動', '恋愛', 'アニメ映画'], tmdb_id: 372058, media: 'movie', poster: null, genres: ['romance', 'moving'], types: ['movie'], mood: 'moving', eras: ['2010s'], trailerQuery: '君の名は 予告' },
  { id: '10', title: 'グラビティ', meta: '映画 · 2013 · 91分', type: 'movie', baseMatch: 77, tags: ['SF', '緊張感', '映像美'], tmdb_id: 49047, media: 'movie', poster: null, genres: ['sf'], types: ['movie'], mood: 'exciting', eras: ['2010s'], trailerQuery: 'ゼロ・グラビティ 予告' },
  { id: '11', title: 'ラ・ラ・ランド', meta: '映画 · 2016 · 128分', type: 'movie', baseMatch: 74, tags: ['ロマンス', '音楽', '夢'], tmdb_id: 313369, media: 'movie', poster: null, genres: ['romance', 'moving'], types: ['movie'], mood: 'chill', eras: ['2010s'], trailerQuery: 'ラ・ラ・ランド 予告' },
  { id: '12', title: 'ボヘミアン・ラプソディ', meta: '映画 · 2018 · 134分', type: 'movie', baseMatch: 78, tags: ['実話', '音楽', '感動'], tmdb_id: 424694, media: 'movie', poster: null, genres: ['moving'], types: ['movie'], mood: 'exciting', eras: ['2010s'], trailerQuery: 'ボヘミアン・ラプソディ 予告' },
  { id: '13', title: 'バービー', meta: '映画 · 2023 · 114分', type: 'movie', baseMatch: 69, tags: ['コメディ', '社会批判', 'ポップ'], tmdb_id: 346698, media: 'movie', poster: null, genres: ['comedy'], types: ['movie'], mood: 'chill', eras: ['new'], trailerQuery: 'バービー 映画 予告' },
  { id: '14', title: 'TAR/ター', meta: '映画 · 2022 · 158分', type: 'movie', baseMatch: 75, tags: ['心理', '音楽', '重厚'], tmdb_id: 796948, media: 'movie', poster: null, genres: ['dark'], types: ['movie'], mood: 'intense', eras: ['new'], trailerQuery: 'TAR ター 映画 予告' },
  // ドラマ
  { id: '15', title: 'ブレイキング・バッド', meta: 'ドラマ · 全5シーズン', type: 'drama', baseMatch: 94, tags: ['クライム', '心理', '伏線'], tmdb_id: 1396, media: 'tv', poster: null, genres: ['crime', 'dark'], types: ['drama'], mood: 'intense', eras: ['2010s', '2000s'], trailerQuery: 'ブレイキング・バッド 予告' },
  { id: '16', title: 'Squid Game', meta: 'ドラマ · Netflix · 韓国', type: 'drama', baseMatch: 79, tags: ['サバイバル', '社会批判', '緊張'], tmdb_id: 93405, media: 'tv', poster: null, genres: ['dark', 'crime'], types: ['kdrama'], mood: 'intense', eras: ['new'], trailerQuery: 'イカゲーム 予告' },
  { id: '17', title: 'silent', meta: 'ドラマ · 2022', type: 'drama', baseMatch: 74, tags: ['純愛', '感動', '音楽'], tmdb_id: 208213, media: 'tv', poster: null, genres: ['romance', 'moving'], types: ['drama'], mood: 'moving', eras: ['new'], trailerQuery: 'silent ドラマ 予告' },
  { id: '18', title: 'エルピス', meta: 'ドラマ · 2022', type: 'drama', baseMatch: 80, tags: ['社会派', 'ミステリー', '骨太'], tmdb_id: 208214, media: 'tv', poster: null, genres: ['crime', 'dark'], types: ['drama'], mood: 'intense', eras: ['new'], trailerQuery: 'エルピス ドラマ 予告' },
  // アニメ
  { id: '19', title: '進撃の巨人', meta: 'アニメ · 2013', type: 'anime', baseMatch: 87, tags: ['ダーク系', '伏線回収', '世界観'], tmdb_id: 1429, media: 'tv', poster: null, genres: ['dark', 'action'], types: ['anime'], mood: 'intense', eras: ['2010s'], trailerQuery: '進撃の巨人 予告' },
  { id: '20', title: '呪術廻戦', meta: 'アニメ · 2020', type: 'anime', baseMatch: 83, tags: ['バトル', 'キャラ', '作画'], tmdb_id: 95479, media: 'tv', poster: null, genres: ['action', 'fantasy'], types: ['anime'], mood: 'exciting', eras: ['new'], trailerQuery: '呪術廻戦 予告' },
  { id: '21', title: '鬼滅の刃', meta: 'アニメ · 2019', type: 'anime', baseMatch: 76, tags: ['感動', '家族愛', 'バトル'], tmdb_id: 85937, media: 'tv', poster: null, genres: ['action', 'fantasy'], types: ['anime'], mood: 'moving', eras: ['2010s', 'new'], trailerQuery: '鬼滅の刃 予告' },
];

export function calcMatch(movie: Movie, prefs: { genres: string[]; types: string[]; mood: string; eras: string[] }): number {
  let score = movie.baseMatch;
  let bonus = 0;
  bonus += movie.genres.filter(g => prefs.genres.includes(g)).length * 4;
  if (movie.types.some(t => prefs.types.includes(t))) bonus += 6;
  if (prefs.mood && movie.mood === prefs.mood) bonus += 5;
  if (movie.eras.some(e => prefs.eras.includes(e))) bonus += 3;
  return Math.min(99, Math.round(score + bonus));
}

export async function fetchPoster(movie: Movie): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/${movie.media}/${movie.tmdb_id}?api_key=${TMDB_KEY}&language=ja-JP`
    );
    const data = await res.json();
    return data.poster_path ? IMG_BASE + data.poster_path : null;
  } catch {
    return null;
  }
}
