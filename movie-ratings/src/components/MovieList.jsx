import MovieCard from "./MovieCard";

function MovieList({movies, onIncreaseRating, onDecreaseRating, onResetRating}) {
    return (
    <>
        {movies.length === 0 ? (
            <p>Your movie list is empty.</p>
        ) : (
            movies.map((movie) => 
            <MovieCard key={movie.id} movie={movie} onIncreaseRating={onIncreaseRating} onDecreaseRating={onDecreaseRating} onResetRating={onResetRating} />
            )
        )}
    </>
    )
}

export default MovieList;