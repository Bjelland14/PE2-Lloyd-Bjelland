import { startTransition, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 font-medium hover:text-primary ${isActive ? 'text-primary' : 'text-ink'}`;

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        closeMenu();
        startTransition(() => {
            navigate('/');
            logout();
        });
    }

    return (
        <header className="bg-white border-b border-line">
            <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-3" aria-label="Main">
                <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
                    <img src="/holidazelogo.svg" alt="" width={34} height={34} />
                    <span className="font-serif text-3xl text-primary">Holidaze</span>
                </Link>

                <button
                    className="rounded-xl border border-line p-2 md:hidden"
                    type="button"
                    aria-controls="main-menu"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className="block h-6 w-6 text-2xl leading-6" aria-hidden="true">
                        {menuOpen ? <>&times;</> : <>&#9776;</>}
                    </span>
                </button>

                <div id="main-menu" className={`${menuOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
                    <ul className="flex flex-col gap-1 pt-3 md:flex-row md:items-center md:gap-6 md:pt-0">
                        <li>
                            <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
                                Venues
                            </NavLink>
                        </li>

                        {user ? (
                            <>
                                <li>
                                    <NavLink to="/profile" className={navLinkClass} onClick={closeMenu}>
                                        My profile
                                    </NavLink>
                                </li>
                                {user.venueManager && (
                                    <li>
                                        <NavLink to="/manage" className={navLinkClass} onClick={closeMenu}>
                                            Manage venues
                                        </NavLink>
                                    </li>
                                )}
                                <li>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="rounded-xl border-2 border-primary px-5 py-2 font-semibold text-primary hover:bg-primary-tint"
                                    >
                                        Log out
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <NavLink to="/register" className={navLinkClass} onClick={closeMenu}>
                                        Register
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/login"
                                        className="inline-block rounded-xl bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-dark"
                                        onClick={closeMenu}
                                    >
                                        Log in
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </nav>
        </header>
    );
}
