import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const footerLinkClass = 'underline-offset-4 hover:underline';

export default function Footer() {
    const { user } = useAuth();

    return (
        <footer className="bg-primary text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8">
                <Link to="/" className="font-serif text-2xl text-white">
                    Holidaze
                </Link>

                <nav aria-label="Footer">
                    <ul className="flex flex-wrap gap-6">
                        <li>
                            <Link to="/" className={footerLinkClass}>
                                Venues
                            </Link>
                        </li>
                        {user ? (
                            <li>
                                <Link to="/profile" className={footerLinkClass}>
                                    My profile
                                </Link>
                            </li>
                        ) : (
                            <li>
                                <Link to="/register" className={footerLinkClass}>
                                    Become a venue manager
                                </Link>
                            </li>
                        )}
                        <li>
                            <Link to="/contact" className={footerLinkClass}>
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>

                <p className="text-sm">&copy; 2026 Holidaze. All rights reserved.</p>
            </div>
        </footer>
    );
}
