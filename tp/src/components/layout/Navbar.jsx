import { Link } from "react-router";
import { useAuthContext } from "../../context/AuthContext";
import { useThemeContext } from "../../context/ThemeContext";
import { useProfileContext } from "../../context/ProfileContext";
import { can } from "../../utils/permissions";
import useToggle from "../../hooks/useToggle";
import ListPanel from "../ui/ListPanel";

const Navbar = () => {
    const { user, logout } = useAuthContext();
    const { modoOscuro, setModoOscuro } = useThemeContext();
    const { activeProfile } = useProfileContext();
    const [panelAbierto, togglePanel] = useToggle(false);
    const [menuAbierto, toggleMenu] = useToggle(false);
    const cantidadTotal = activeProfile?.watchlist?.length || 0;

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-on-surface/10 bg-background/90 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
                    {/* Izquierda: Logo + Enlaces */}
                    <div className="flex items-center gap-6 lg:gap-8 min-w-0">
                        <Link
                            to="/"
                            onClick={menuAbierto ? toggleMenu : undefined}
                            className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded shrink-0"
                        >
                            <span
                                role="status"
                                aria-label="Nodo Cine activo"
                                className="inline-block h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_#e50914] shrink-0"
                            />
                            <span className="font-display text-lg sm:text-[22px] leading-tight tracking-tight text-on-surface font-bold whitespace-nowrap">
                                Nodo Cine
                            </span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
                            <Link
                                to="/"
                                className="text-sm font-semibold text-on-surface-muted hover:text-on-surface transition-colors duration-150 whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                Inicio
                            </Link>
                            <Link
                                to="/movies"
                                className="text-sm font-semibold text-on-surface-muted hover:text-on-surface transition-colors duration-150 whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                Catálogo
                            </Link>
                            <Link
                                to="/nosotros"
                                className="text-sm font-semibold text-on-surface-muted hover:text-on-surface transition-colors duration-150 whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                Nosotros
                            </Link>
                            {can(user, "delete:movies") && (
                                <Link
                                    to="/users"
                                    onClick={toggleMenu}
                                    className="rounded-lg px-3 py-2 text-sm font-semibold text-on-surface hover:bg-surface-high transition-colors duration-150"
                                >
                                    Usuarios
                                </Link>
                            )}
                        </nav>
                    </div>

                    {/* Derecha: Controles compactos */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        {/* Botón compacto cambio de tema */}
                        <button
                            type="button"
                            onClick={() => setModoOscuro(!modoOscuro)}
                            aria-label={modoOscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
                            title={modoOscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-on-surface/15 bg-surface text-on-surface-muted transition-colors duration-150 hover:text-on-surface hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                            {modoOscuro ? (
                                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="12" r="4" />
                                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                                </svg>
                            ) : (
                                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                                </svg>
                            )}
                        </button>

                        {/* Selector de perfil activo (sm+) */}

                        {user && (
                            <Link
                                to="/profiles"
                                title="Cambiar de perfil"
                                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-on-surface/15 bg-surface px-2.5 py-1.5 text-xs font-medium text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary max-w-[170px]"
                            >
                                <span className="text-sm leading-none shrink-0" aria-hidden="true">
                                    {activeProfile ? activeProfile.avatar || "🎬" : "👤"}
                                </span>
                                <span className="truncate">
                                    {activeProfile ? activeProfile.name : "Perfiles"}
                                </span>
                                {activeProfile?.isChild && (
                                    <span className="rounded-full border border-atp-border bg-atp-bg px-1.5 py-0.5 font-mono text-[10px] font-semibold text-atp-text leading-none shrink-0">
                                        ATP
                                    </span>
                                )}
                            </Link>

                        )}

                        {/* Botón rojo redondeado Mi Lista con contador */}

                        {user && (
                            <button
                                type="button"
                                onClick={togglePanel}
                                aria-label="Abrir Mi Lista"
                                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 sm:px-4 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                            >
                                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                                </svg>
                                <span className="whitespace-nowrap">Mi Lista</span>
                                {cantidadTotal > 0 && (
                                    <span className="inline-flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-white text-primary text-[11px] font-bold tabular-nums leading-none">
                                        {cantidadTotal}
                                    </span>
                                )}
                            </button>

                        )}




                        {/* Usuario y Cerrar / Iniciar sesión (lg+) */}
                        <div className="hidden lg:flex items-center gap-2.5 pl-2.5 border-l border-on-surface/10">
                            {user ? (
                                <>
                                    <span className="text-xs text-on-surface-muted max-w-[160px] truncate" title={`${user.username || user.email} (${user.role})`}>
                                        <strong className="font-semibold text-on-surface">{user.username || user.email}</strong>
                                        {user.role ? ` · ${user.role}` : ""}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={logout}
                                        className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-3 py-1.5 text-xs font-medium text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer whitespace-nowrap"
                                    >
                                        Cerrar sesión
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-3 py-1.5 text-xs font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
                                >
                                    Iniciar sesión
                                </Link>
                            )}
                        </div>

                        {/* Botón menú móvil / tablet (< lg) */}
                        <button
                            type="button"
                            onClick={toggleMenu}
                            aria-expanded={menuAbierto}
                            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-on-surface/15 bg-surface text-on-surface-muted transition-colors duration-150 hover:text-on-surface hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                            {menuAbierto ? (
                                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M18 6 6 18M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <line x1="4" x2="20" y1="6" y2="6" />
                                    <line x1="4" x2="20" y1="12" y2="12" />
                                    <line x1="4" x2="20" y1="18" y2="18" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Panel desplegable responsivo para pantallas < lg (incluye 375px) */}
                {menuAbierto && (
                    <div className="lg:hidden border-t border-on-surface/10 bg-surface-low/95 backdrop-blur-md">
                        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
                            <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
                                <Link
                                    to="/movies"
                                    onClick={toggleMenu}
                                    className="rounded-lg px-3 py-2 text-sm font-semibold text-on-surface hover:bg-surface-high transition-colors duration-150"
                                >
                                    Catálogo
                                </Link>
                                <Link
                                    to="/profiles"
                                    onClick={toggleMenu}
                                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-on-surface hover:bg-surface-high transition-colors duration-150"
                                >
                                    <span className="flex items-center gap-2 min-w-0">
                                        <span aria-hidden="true">{activeProfile ? activeProfile.avatar || "🎬" : "👤"}</span>
                                        <span className="truncate">
                                            {activeProfile ? `Perfil: ${activeProfile.name}` : "Seleccionar perfil"}
                                        </span>
                                    </span>
                                    {activeProfile?.isChild && (
                                        <span className="rounded-full border border-atp-border bg-atp-bg px-2 py-0.5 font-mono text-[10px] font-semibold text-atp-text shrink-0">
                                            ATP
                                        </span>
                                    )}
                                </Link>

                            </nav>

                            <div className="pt-3 border-t border-on-surface/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                {user ? (
                                    <>
                                        <span className="text-xs text-on-surface-muted px-1 truncate">
                                            Hola, <strong className="font-semibold text-on-surface">{user.username || user.email}</strong> ({user.role})
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                toggleMenu();
                                                logout();
                                            }}
                                            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-4 py-2 text-xs font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high cursor-pointer"
                                        >
                                            Cerrar sesión
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        onClick={toggleMenu}
                                        className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-primary-hover"
                                    >
                                        Iniciar sesión
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </header >
            {panelAbierto && <ListPanel onClose={togglePanel} />
            }
        </>
    );
};

export default Navbar;
