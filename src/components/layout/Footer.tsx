import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-primary text-white mt-auto"> 
            <div className="container py-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
                <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
                    <span className="brand-name text-white">Holidaze</span>
                </Link>

                <nav aria-label="Footer">
                    <ul className="list-unstyled d-flex flex-wrap gap-3 mb-0">
                        <li>
                            <Link to="/" className="link-light">Venues</Link>
                        </li>
                        <li>
                            <Link to="/register" className="link-light">Become a venue manager</Link>
                        </li>
                    </ul>
                </nav>
                <p className="mb-0 small">&copy; 2026 Holidaze. All rights reserved.</p>
            </div>
        </footer>
    );
}

























