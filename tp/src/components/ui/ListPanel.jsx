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
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Panel lateral */}
            <aside className="fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-surface border-l border-on-surface/10 flex flex-col shadow-2xl">
                {/* Cabecera */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-on-surface/10 shrink-0">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                        <h2 className="text-on-surface font-bold text-base">
                            Mi Lista {activeProfile ? `(${activeProfile.name})` : ""}
                        </h2>
                        {watchlist.length > 0 && (
                            <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                                {watchlist.length}
                            </span>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-on-surface-muted hover:text-on-surface transition text-xl leading-none cursor-pointer"
                        aria-label="Cerrar panel"
                    >
                        ✕
                    </button>
                </div>

                {/* Contenido */}
                <div className="flex-1 overflow-y-auto px-4 py-4">
                    {!activeProfile ? (
                        <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-12">
                            <span className="text-5xl">👤</span>
                            <p className="text-on-surface font-semibold">No elegiste un perfil</p>
                            <p className="text-on-surface-muted text-sm max-w-xs">
                                Seleccioná un perfil para ver y guardar tus películas favoritas.
                            </p>
                            <Link
                                to="/profiles"
                                onClick={onClose}
                                className="mt-2 bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2 rounded-full transition"
                            >
                                Elegir perfil
                            </Link>
                        </div>
                    ) : watchlist.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-12">
                            <span className="text-5xl">🎬</span>
                            <p className="text-on-surface font-semibold">Tu lista está vacía</p>
                            <p className="text-on-surface-muted text-sm max-w-xs">
                                Explorá el catálogo y tocá "+ Mi Lista" en las películas que quieras guardar.
                            </p>
                            <button
                                type="button"
                                onClick={onClose}
                                className="mt-2 bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2 rounded-full transition cursor-pointer"
                            >
                                Explorar catálogo
                            </button>
                        </div>
                    ) : (
                        <ul className="flex flex-col gap-3">
                            {watchlist.map((movie) => (
                                <li
                                    key={movie._id}
                                    className="flex items-center gap-3 bg-surface-low rounded-xl p-3 border border-on-surface/10"
                                >
                                    <img
                                        src={movie.poster || "https://via.placeholder.com/60x90?text=Sin+Poster"}
                                        alt={movie.title}
                                        className="w-12 h-16 rounded-lg object-cover shrink-0 bg-surface-high"
                                    />

                                    <div className="flex-1 min-w-0">
                                        <Link
                                            to={`/movies/${movie._id}`}
                                            onClick={onClose}
                                            className="text-on-surface text-sm font-semibold truncate block hover:text-primary transition"
                                        >
                                            {movie.title}
                                        </Link>
                                        <p className="text-on-surface-muted text-xs mt-0.5">
                                            {movie.genre} • {movie.ageRating}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleQuitar(movie)}
                                        className="text-on-surface-muted hover:text-error transition shrink-0 text-lg leading-none cursor-pointer"
                                        aria-label={`Quitar ${movie.title}`}
                                        title="Quitar de Mi Lista"
                                    >
                                        🗑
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