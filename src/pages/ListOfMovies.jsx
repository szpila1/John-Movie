import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ListOfMovies() {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                let allMovies = [];

                for (let page = 1; page <= 10; page++) {
                    const response = await fetch(
                        `https://api.themoviedb.org/3/movie/popular?language=pl-PL&page=${page}`,
                        {
                            headers: {
                                Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
                                accept: "application/json"
                            }
                        }
                    );

                    if (!response.ok) {
                        throw new Error("Błąd pobierania filmów");
                    }

                    const data = await response.json();

                    allMovies = [...allMovies, ...data.results];
                }

                const uniqueMovies = [
                    ...new Map(
                        allMovies.map(movie => [movie.id, movie])
                    ).values()
                ];

                setMovies(uniqueMovies);

            } catch (error) {
                console.error("Błąd:", error);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div className="container">
            <h1>Lista filmów</h1>

            <div className="movies-list">
                {movies.map(movie => (
                    <div className="movie-card" key={movie.id}>
                        <img
                            src={
                                movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : ""
                            }
                            alt={movie.title}
                        />

                        <h2>{movie.title}</h2>

                        <p>
                            Ocena: {movie.vote_average?.toFixed(1)}
                        </p>

                        <Link to={`/movies/${movie.id}`}>
                            Zobacz szczegóły
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}