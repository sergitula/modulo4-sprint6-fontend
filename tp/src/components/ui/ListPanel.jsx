import { Link } from "react-router";
import { toast } from "react-toastify";
import { useProfileContext } from "../../context/ProfileContext";

export default function ListPanel({ onClose }) {
    const { activeProfile, toggleWatchlist } = useProfileContext();
    const watchlist = activeProfile?.watchlist || [];

    const handleQuitar = async (movie) => {
        try {
            await toggleWatchlist(movie._id);
            toast.info(`"${movie.title}" quitada de Mi Lista`);
        } catch {
            toast.error("No se pudo quitar la película");
        }
    };

    return (
        <>
            {/* Overlay oscuro */}
            <div
                className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Panel lateral */}
            <aside
                aria-label="Mi Lista"
                className="fixed top-0 right-0 z-[60] h-full w-full max-w-sm bg-surface border-l border-on-surface/10 flex flex-col shadow-2xl"
            >
                {/* Cabecera */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-4 border-b border-on-surface/10 shrink-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_8px_#e50914] shrink-0" />
                        <h2 className="font-display text-on-surface font-bold text-base truncate">
                            Mi Lista {activeProfile ? `· ${activeProfile.name}` : ""}
                        </h2>
                        {watchlist.length > 0 && (
                            <span className="inline-flex h-5 min-w-5 px-1.5 items-center justify-center rounded-full bg-primary/15 border border-primary/25 text-primary font-mono text-xs font-bold tabular-nums shrink-0">
                                {watchlist.length}
                            </span>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-low text-on-surface-muted hover:text-on-surface hover:bg-surface-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer shrink-0"
                        aria-label="Cerrar panel"
                    >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Contenido */}
                <div className="flex-1 overflow-y-auto px-4 py-4">
                    {!activeProfile ? (
                        <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-12 px-2">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-on-surface/10 bg-surface-high text-primary">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                            <p className="font-display text-base font-semibold text-on-surface">
                                No elegiste un perfil
                            </p>
                            <p className="text-on-surface-muted text-sm max-w-xs text-pretty">
                                Seleccioná un perfil para ver y guardar tus películas favoritas.
                            </p>
                            <Link
                                to="/profiles"
                                onClick={onClose}
                                className="mt-2 inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2.5 transition-colors duration-150"
                            >
                                Elegir perfil
                            </Link>
                        </div>
                    ) : watchlist.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-12 px-2">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-on-surface/10 bg-surface-high text-primary">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                                </svg>
                            </div>
                            <p className="font-display text-base font-semibold text-on-surface">
                                Tu lista está vacía
                            </p>
                            <p className="text-on-surface-muted text-sm max-w-xs text-pretty">
                                Explorá el catálogo y tocá el corazón en las películas que quieras guardar.
                            </p>
                            <button
                                type="button"
                                onClick={onClose}
                                className="mt-2 inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2.5 transition-colors duration-150 cursor-pointer"
                            >
                                Explorar catálogo
                            </button>
                        </div>
                    ) : (
                        <ul className="flex flex-col gap-3">
                            {watchlist.map((movie) => (
                                <li
                                    key={movie._id}
                                    className="flex items-center gap-3 bg-surface-low rounded-xl p-2.5 border border-on-surface/10 transition-colors duration-150 hover:border-on-surface/20"
                                >
                                    <img
                                        src={movie.poster || "https://via.placeholder.com/60x90?text=Sin+Poster"}
                                        alt={movie.title}
                                        className="w-12 aspect-[2/3] rounded-lg object-cover shrink-0 bg-surface-high border border-on-surface/10"
                                    />

                                    <div className="flex-1 min-w-0">
                                        <Link
                                            to={`/movies/${movie._id}`}
                                            onClick={onClose}
                                            className="text-on-surface text-sm font-semibold truncate block hover:text-primary transition-colors duration-150"
                                        >
                                            {movie.title}
                                        </Link>
                                        <p className="text-on-surface-muted text-xs mt-1 truncate">
                                            {movie.genre} · <span className="font-mono">{movie.ageRating}</span>
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleQuitar(movie)}
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-on-surface-muted hover:text-error hover:bg-error-bg/50 hover:border-error/30 transition-colors duration-150 shrink-0 cursor-pointer"
                                        aria-label={`Quitar ${movie.title}`}
                                        title="Quitar de Mi Lista"
                                    >
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M3 6h18" />
                                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </aside>
        </>
    );
}
