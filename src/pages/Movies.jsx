import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Movie() {
    const { movieId } = useParams();

    const [movie, setMovie] = useState(null);

    const [watchList, setWatchList] = useState(() => {
        return JSON.parse(localStorage.getItem("watchList")) || [];
    });

    // Stan formularza recenzji
    const [reviewText, setReviewText] = useState("");
    const [reviewRating, setReviewRating] = useState(5);

    // Pobieranie filmu z API
    useEffect(() => {
        setMovie(null);

        fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=pl-PL`, {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
                accept: "application/json"
            }
        })
            .then(response => response.json())
            .then(data => setMovie(data))
            .catch(error => console.error("Błąd:", error));
    }, [movieId]);

    // Dodawanie filmu do watchlisty
    function addToWatchList() {
        const alreadyAdded = watchList.some(
            item => item.id === movie.id
        );

        if (alreadyAdded) {
            alert("Ten film jest już na watchliście!");
            return;
        }

        const updatedList = [...watchList, movie];

        setWatchList(updatedList);
        localStorage.setItem("watchList", JSON.stringify(updatedList));

        alert("Film dodano do watchlisty!");
    }

    // Dodawanie recenzji
    function addReview() {
        if (!reviewText.trim()) {
            alert("Napisz treść recenzji!");
            return;
        }

        const savedReviews =
            JSON.parse(localStorage.getItem("reviews")) || [];

        const newReview = {
            id: Date.now(),
            movieId: movie.id,
            movieTitle: movie.title,
            text: reviewText,
            rating: reviewRating,
            date: new Date().toLocaleDateString("pl-PL")
        };

        const updatedReviews = [...savedReviews, newReview];

        localStorage.setItem("reviews", JSON.stringify(updatedReviews));

        setReviewText("");
        setReviewRating(5);

        alert("Recenzja została dodana!");
    }

    // Oczekiwanie na pobranie filmu
    if (!movie) {
        return <p>Ładowanie filmu...</p>;
    }

    return (
        <div className="container movie-details">

            <Link to="/movies">← Powrót do filmów</Link>

            <div className="movie-content">

                <img
                    src={
                        movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : ""
                    }
                    alt={movie.title}
                />

                <div className="movie-info">

                    <h1>{movie.title}</h1>

                    <p id="overwiev">{movie.overview}</p>

                    <p>Data premiery: {movie.release_date}</p>

                    <p>Ocena: {movie.vote_average?.toFixed(1)}</p>

                    <p>Czas trwania: {movie.runtime} minut</p>

                    <p id="genre">
                        Gatunki: {movie.genres?.map(genre => genre.name).join(", ")}
                    </p>

                    <button
                        onClick={addToWatchList}
                        className="watchlist-button"
                    >
                        Dodaj do watchlisty
                    </button>

                </div>
            </div>

            {/* Formularz recenzji */}
            <div className="review-form">

                <h2>Napisz recenzję</h2>

                <label>Twoja ocena:</label>

                <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                >
                    <option value={10}>10 - 👍🎉</option>
                    <option value={9}>9 - dobrzejszy</option>
                    <option value={8}>8 - dobry</option>
                    <option value={7}>7 - całkiem</option>
                    <option value={6}>6 - mid pro</option>
                    <option value={5}>5 - mid</option>
                    <option value={4}>4 - quatro</option>
                    <option value={3}>3 - nicht gut</option>
                    <option value={2}>2 - bardzo nicht gut</option>
                    <option value={1}>1 - 👎</option>
                </select>

                <textarea
                    placeholder="Napisz, co myślisz o tym filmie..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                />

                <button
                    onClick={addReview}
                    className="review-button"
                >
                    Dodaj recenzję
                </button>

            </div>

        </div>
    );
}