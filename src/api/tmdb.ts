import axios from 'axios';

const API_KEY = '8592d644e58383b25388e3c700760961';
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

export const fetchNowPlaying = () => tmdb.get('/movie/now_playing');
export const fetchUpcoming = () => tmdb.get('/movie/upcoming');
export const fetchTopRated = () => tmdb.get('/movie/top_rated');
export const fetchPopular = () => tmdb.get('/movie/popular');
export const fetchMovieDetail = (id: number, lang = 'en-US') => {
  return axios.get(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=${lang}`
  );
};
export const fetchMovieVideos = (movieId: number) =>
  axios.get(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`);

