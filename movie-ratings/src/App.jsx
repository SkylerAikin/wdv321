import { useEffect, useState } from 'react'
import './App.css'
import MovieList from './components/MovieList';

function App() {

  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", rating: 0 },
    { id: 2, title: "The Matrix", rating: 0 }
  ]);

  const [newMovieTitle, setNewMovieTitle] = useState('');

  useEffect(() => {
    console.log(movies);
  }, [movies])

  useEffect(() => {
    console.log("Movie Title Input: " + newMovieTitle);
  }, [movies])
  
  const handleIncreaseRating = (movie) => {
    setMovies((currentMovies) => 
    currentMovies.map((currentMovie) =>
      currentMovie.id === movie.id ?
      { ...currentMovie, rating: currentMovie.rating + 1 }
      : currentMovie
    )
  )
  }

  const handleDecreaseRating = (movie) => {
    if(movie.rating === 0) {
      alert('Stars cannont be negative');
    } else {
      setMovies((currentMovies) => 
        currentMovies.map((currentMovie) =>
          currentMovie.id === movie.id ?
          { ...currentMovie, rating: currentMovie.rating - 1 }
          : currentMovie
        )
      )
    }
  }

  const handleResetRating = (movie) => {
    setMovies((currentMovies) => 
      currentMovies.map((currentMovie) =>
        currentMovie.id === movie.id ? 
        { ...currentMovie, rating: 0} 
        : currentMovie
      )
    )
  }

  const handleAddMovie = (movie) => {
    event.preventDefault();
    
    const title = newMovieTitle.trim();
    if(title === '') {
      alert('Please enter a movie title.');
      return;
    }

    setMovies([...movies, { id: Date.now(), title : title, rating: 0 }]);
  }

  return (
    <div>
      <h1>Movie Ratings</h1>
      <input 
        id="movie-title"
        type="text"
        placeholder="Enter a movie title"
        onChange={(event) => setNewMovieTitle(event.target.value)}
      />
      <button type="button" onClick={handleAddMovie}>Add Movie</button>

      <MovieList 
        movies={movies} 
        onIncreaseRating={handleIncreaseRating} 
        onDecreaseRating={handleDecreaseRating} 
        onResetRating={handleResetRating} 
      />
    </div>
  )
}

export default App
