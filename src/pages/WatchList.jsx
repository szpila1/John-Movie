import { useState } from "react";
import { Link } from "react-router-dom";

export default function WatchList() {
    const [watchList, setWatchList] = useState(() => {
        return JSON.parse(localStorage.getItem("watchList")) || [];
    });

    function removeFromWatchList(movieId) {
        const updatedList = watchList.filter(movie => movie.id !== movieId);

        setWatchList(updatedList);
        localStorage.setItem("watchList", JSON.stringify(updatedList));
    }

    return (
        <div className="container watchlist-container">

            <h1>Moja Watchlista</h1>



            {watchList.length === 0 ? (
                <p className="empty-watchlist">
                    Twoja watchlista jest pusta.
                    Dodaj filmy ze strony szczegółów filmu!
                </p>
            ) : (
                <div className="watchlist-movies">

                    {watchList.map(movie => (
                        <div className="watchlist-card" key={movie.id}>

                            <img
                                src={
                                    movie.poster_path
                                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                        : ""
                                }
                                alt={movie.title}
                            />

                            <div className="watchlist-info">

                                <h2>{movie.title}</h2>

                                <p>
                                    Ocena: {movie.vote_average?.toFixed(1)}
                                </p>

                                <p>
                                    Premiera: {movie.release_date}
                                </p>

                                <Link to={`/movies/${movie.id}`}>
                                    Zobacz szczegóły
                                </Link>

                                <button
                                    onClick={() => removeFromWatchList(movie.id)}
                                    className="remove-button"
                                >
                                    Usuń z watchlisty
                                </button>

                            </div>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}