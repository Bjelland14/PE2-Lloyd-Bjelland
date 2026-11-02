import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="bg-white border-bottom">
            <nav className="navbar navbar-expand-md container" aria-label="Main">
                <Link to="/" className="navbar-brand d-flex align-items-center gap-2" onClick={closeMenu}>
                    <img src="/holidazelogo.svg" alt="" width={34} height={34} />
                    <span className="brand-name">Holidaze</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    aria-controls="main-menu"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div id="main-menu" className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav ms-auto align-items-md-center gap-md-3">
                        <li className="nav-item">
                            <NavLink to="/" end className="nav-link" onClick={closeMenu}>Venues</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/register" className="nav-link" onClick={closeMenu}>Register</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/login" className="btn btn-primary" onClick={closeMenu}>Log in</NavLink>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}