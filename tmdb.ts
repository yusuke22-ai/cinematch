const TMDB_KEY = 'YOUR_TMDB_API_KEY'; // TMDBで無料取得: https://www.themoviedb.org/settings/api
const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

export async function fetchPoster(tmdb_id: number, media: 'movie' | 'tv'): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/${media}/${tmdb_id}?api_key=${TMDB_KEY}&language=ja-JP`
    );
    const data = await res.json();
    return data.poster_path ? IMG_BASE + data.poster_path : null;
  } catch {
    return null;
  }
}
