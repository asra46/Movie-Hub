const API_KEY = '24e642e7c6527e7b95a68f7324656c3a'; // Replace with your own TMDB API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const tmdbApi = {
  // Search movies
  searchMovies: async (query, page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`
      );
      if (!response.ok) throw new Error('Failed to search movies');
      const data = await response.json();
      return {
        movies: data.results.map(mapMovieData),
        totalPages: data.total_pages,
        totalResults: data.total_results,
      };
    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  },

  // Get trending movies
  getTrending: async (timeWindow = 'week', page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/trending/movie/${timeWindow}?api_key=${API_KEY}&page=${page}`
      );
      if (!response.ok) throw new Error('Failed to fetch trending');
      const data = await response.json();
      return {
        movies: data.results.map(mapMovieData),
        totalPages: data.total_pages,
      };
    } catch (error) {
      console.error('Trending error:', error);
      throw error;
    }
  },

  // Get popular movies
  getPopular: async (page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
      );
      if (!response.ok) throw new Error('Failed to fetch popular');
      const data = await response.json();
      return {
        movies: data.results.map(mapMovieData),
        totalPages: data.total_pages,
      };
    } catch (error) {
      console.error('Popular error:', error);
      throw error;
    }
  },

  // Get movie details
  getMovieDetails: async (movieId) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,videos`
      );
      if (!response.ok) throw new Error('Failed to fetch movie details');
      const data = await response.json();
      return mapMovieDetail(data);
    } catch (error) {
      console.error('Details error:', error);
      throw error;
    }
  },

  // Get movie images
  getImageUrl: (path, size = 'w500') => {
    if (!path) return 'https://via.placeholder.com/500x750/1a1a2e/ffffff?text=No+Image';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },

  getBackdropUrl: (path, size = 'original') => {
    if (!path) return 'https://via.placeholder.com/1280x720/1a1a2e/ffffff?text=No+Backdrop';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },
};

// Map TMDB data to our app format
function mapMovieData(movie) {
  return {
    id: movie.id,
    title: movie.title || movie.name || 'Unknown Title',
    year: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
    duration: 'N/A',
    genre: movie.genre_ids ? mapGenreIds(movie.genre_ids) : [],
    rating: movie.vote_average ? parseFloat(movie.vote_average.toFixed(1)) : 0,
    poster: tmdbApi.getImageUrl(movie.poster_path, 'w500'),
    backdrop: tmdbApi.getBackdropUrl(movie.backdrop_path, 'original'),
    description: movie.overview || 'No description available.',
    director: 'N/A',
    cast: [],
    trending: false,
    popular: false,
  };
}

function mapMovieDetail(movie) {
  const director = movie.credits?.crew?.find(p => p.job === 'Director');
  const cast = movie.credits?.cast?.slice(0, 5).map(c => c.name) || [];

  return {
    id: movie.id,
    title: movie.title || movie.name || 'Unknown Title',
    year: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
    duration: movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : 'N/A',
    genre: movie.genres ? movie.genres.map(g => g.name) : [],
    rating: movie.vote_average ? parseFloat(movie.vote_average.toFixed(1)) : 0,
    poster: tmdbApi.getImageUrl(movie.poster_path, 'w500'),
    backdrop: tmdbApi.getBackdropUrl(movie.backdrop_path, 'original'),
    description: movie.overview || 'No description available.',
    director: director?.name || 'N/A',
    cast: cast,
    trending: false,
    popular: false,
  };
}

// Genre mapping
const genreMap = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime',
  99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History',
  27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western'
};

function mapGenreIds(ids) {
  return ids.map(id => genreMap[id] || 'Unknown').slice(0, 3);
}

export default tmdbApi;
