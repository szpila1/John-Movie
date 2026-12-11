import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-container">

            <section className="home-header">
                <h1>John Movie</h1>

                <p>
                    Przeglądaj filmy, zapisz je na przyszłość oraz podziel się swoimi opiniami.
                </p>
            </section>

            <section className="home-menu">

                <Link to="/movies" className="home-card">
                    <h2>Lista filmów</h2>
                    <p>
                        Przeglądaj listy filmów najróżniejszych gatunków.
                    </p>
                    <span>Przeglądaj filmy</span>
                </Link>

                <Link to="/watchlist" className="home-card">
                    <h2>Watchlista</h2>
                    <p>
                        Zobacz liste filmów jakie chcesz obejrzeć w przyszłości
                    </p>
                    <span>Moja watchlista</span>
                </Link>

                <Link to="/reviews" className="home-card">
                    <h2>Recenzje</h2>
                    <p>
                        Zobacz swoje opinie napisane na temat różnych filmów
                    </p>
                    <span>Moje recenzje</span>
                </Link>

            </section>

        </div>
    );
}

export default Home;