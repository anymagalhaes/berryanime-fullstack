const API_KEY = "835779eab3e92b614fb56a2a2d43cb23";
const BASE_URL = "https://www.themoviedb.org/3";

export const fetchTrendingMovies = async () => {
    try{
        const response = await fetch(
            `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=en-US`
        );

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error("Error Fetching trending movies", error);
        return [];
    }
};

export const fetchPopularMovies = async () => {
    try{
        const response = await fetch(
            `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
        );

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error("Error Fetching popular movies", error);
        return [];
    }
};

export const fetchTopRatedMovies = async () => {
    try{
        const response = await fetch(
            `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`
        );

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error("Error Fetching top rated movies", error);
        return [];
    }
};

export const fetchMoviesByGenre = async (genreid) => {
    try{
        const response = await fetch(
            `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=${genreId}&page=1`
        );

        const data = await response.json();
        return data.genres;
    } catch (error) {
        console.error("Error Fetching movies by genre", error);
        return [];
    }
};

export const fetchMovieDetails = async (movieId) => {
    try{
        const response = await fetch(
            `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`
        );

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error Fetching movies genres", error);
        return [];
    }
};

export const searchMovies = async (query) => {
    try{
        const response = await fetch(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1&include_adult=false`
        );

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error("Error Fetching trending movies", error);
        return [];
    }
};

export const getImageURl = (path, size = "original") => {
    if (!path)
        return "https://via.placeholder.com/400x600?text=No+Image+Available";
    return "https://image.tmdb.org/t/p/${size}${path}";
}