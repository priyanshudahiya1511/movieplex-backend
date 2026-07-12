const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

// TMDB has no "Bollywood"/"Tollywood" — it has original language, so we map to that
export const CATEGORY_QUERY = {
  Bollywood: { with_original_language: "hi" },
  Hollywood: { with_original_language: "en" },
  Korean: { with_original_language: "ko" },
  Tollywood: { with_original_language: "te" },
};

const FREE_PLATFORMS = ["YouTube", "Tubi", "Pluto TV", "Freevee", "Kanopy"];

const tmdb = async (path, params = {}) => {
  const query = new URLSearchParams({
    api_key: process.env.TMDB_API_KEY,
    ...params,
  });

  const res = await fetch(`${BASE_URL}${path}?${query}`);
  if (!res.ok) throw new Error(`TMDB request failed (${res.status})`);
  return res.json();
};

// TMDB's shape → the shape the frontend expects
export const formatMovie = (m, trailer = "") => ({
  id: m.id,
  title: m.title || m.name,
  year: Number((m.release_date || "").slice(0, 4)) || null,
  rating: Number(m.vote_average?.toFixed(1)) || 0,
  poster: m.poster_path ? IMAGE_URL + m.poster_path : "",
  description: m.overview,
  trailer,
  platforms: FREE_PLATFORMS,
});

export const fetchTrailer = async (id) => {
  const data = await tmdb(`/movie/${id}/videos`);
  const video = data.results.find(
    (v) => v.site === "YouTube" && v.type === "Trailer",
  );
  return video ? `https://www.youtube.com/watch?v=${video.key}` : "";
};

export default tmdb;
