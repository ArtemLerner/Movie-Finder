import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.tsx";

export default function Footer() {
    const { user, loading } = useAuth();

    // пока идёт проверка входа, не мигаем неверной ссылкой
    const accountLink = loading ? null : user
        ? { to: "/profile", label: "Profile" }
        : { to: "/register", label: "Sign up" };

    return (
        <footer className="footer">
            <div className="footer__strip" aria-hidden="true" />

            <div className="footer__inner">
                <div className="footer__brand">
                    <span className="footer__logo">Movie Finder</span>
                    <p className="footer__tagline">
                        Find what to watch tonight.
                    </p>
                </div>

                <nav className="footer__nav" aria-label="Footer">
                    <Link to="/">Home</Link>
                    {accountLink && (
                        <Link to={accountLink.to}>{accountLink.label}</Link>
                    )}
                    <a
                        href="https://github.com/ArtemLerner/Movie-Finder"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>
                </nav>
            </div>

            <div className="footer__bottom">
                <span>© {new Date().getFullYear()} Movie Finder</span>
                <span className="footer__tmdb">
                    This product uses the TMDB API but is not endorsed or certified by TMDB.
                </span>
            </div>
        </footer>
    );
}