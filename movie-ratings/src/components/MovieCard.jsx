import { useState } from "react";

function MovieCard({movie, onIncreaseRating, onDecreaseRating, onResetRating}) {
    //const [rating, setRating] = useState(0);

    return (
        <div>
            <h2>{movie.title}</h2>
            <p>Rating: {movie.rating} ⭐</p>

            <button onClick={() => onIncreaseRating(movie)}>Add Star</button>
            <button onClick={() => onDecreaseRating(movie)}>Remove Star</button>
            <button onClick={() => onResetRating(movie)}>Reset</button>
        </div>
    )
}

export default MovieCard;