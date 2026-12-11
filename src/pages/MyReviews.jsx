import { useState } from "react";
import { Link } from "react-router-dom";

export default function MyReviews() {
    const [reviews, setReviews] = useState(() => {
        return JSON.parse(localStorage.getItem("reviews")) || [];
    });

    function deleteReview(reviewId) {
        const updatedReviews = reviews.filter(
            review => review.id !== reviewId
        );

        setReviews(updatedReviews);
        localStorage.setItem("reviews", JSON.stringify(updatedReviews));
    }

    return (
        <div className="container reviews-container">
            <h1>Moje recenzje</h1>

            {reviews.length === 0 ? (
                <p>Nie napisałeś jeszcze żadnej recenzji.</p>
            ) : (
                <div className="reviews-list">
                    {reviews.map(review => (
                        <div className="review-card" key={review.id}>
                            <h2>{review.movieTitle}</h2>

                            <p className="review-rating">
                                Ocena: {review.rating}/10 🍺
                            </p>

                            <p>{review.text}</p>

                            <small>Data: {review.date}</small>

                            <div>
                                <Link to={`/movies/${review.movieId}`}>
                                    Zobacz film
                                </Link>
                            </div>

                            <button
                                onClick={() => deleteReview(review.id)}
                                className="remove-button"
                            >
                                Usuń recenzję
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

