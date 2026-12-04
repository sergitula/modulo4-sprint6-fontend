import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getMovies, syncMovies } from "../../services/moviesApi";
import { useAuthContext } from "../../context/AuthContext";
import { can } from "../../utils/permissions";
import { toast } from "react-toastify";
import { useProfileContext } from "../../context/ProfileContext";
import ConfirmModal from "../ui/ConfirmModal";

const ratingBadgeClasses = {
    ATP: "border-atp-border bg-atp-bg/95 text-atp-text",
    "+13": "border-r13-border bg-r13-bg/95 text-r13-text",
    "+18": "border-r18-border bg-r18-bg/95 text-r18-text",
};

export const MovieList = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { user } = useAuthContext();
    const [syncing, setSyncing] = useState(false);
    const [showSyncModal, setShowSyncModal] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [ageRating, setAgeRating] = useState("");
    const { activeProfile, isInWatchlist, toggleWatchlist } = useProfileContext();
    const esInfantil = Boolean(activeProfile?.isChild);
    const effectiveAgeRating = esInfantil ? "ATP" : ageRating;;



    const cargarPeliculas = async (paginaActual = page) => {
        try {
            const data = await getMovies({
                page: paginaActual,
                limit: 12,
                search,
                genre,
                ageRating: effectiveAgeRating,
            });
            setMovies(data.movies);
            setTotalPages(data.totalPages);
            setTotal(data.total);
        } catch (err) {
            console.error(err);
            setError("No pudimos cargar el catálogo de películas.");
        } finally {
            setLoading(false);
        }
    };

    // Si cambia el perfil entre adulto e infantil, volvemos a la página 1
    useEffect(() => {
        setPage(1);
        if (!esInfantil) {
            setAgeRating("");
        }
    }, [esInfantil]);

    useEffect(() => {
        cargarPeliculas(page);
    }, [page, genre, effectiveAgeRating]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (page === 1) {
            cargarPeliculas(1);
        } else {
            setPage(1); // Al cambiar page a 1, el useEffect hace la búsqueda solo
        }
    };

    const handleSync = async () => {
        setSyncing(true);
        try {
            const result = await syncMovies();
            toast.success(result.message || "Catálogo sincronizado correctamente");
            await cargarPeliculas();
            setShowSyncModal(false);
        } catch (err) {
            console.error("Error al sincronizar:", err);
            toast.error(err.response?.data?.error || "No se pudo sincronizar el catálogo");
        } finally {
            setSyncing(false);
        }
    };

    const handleToggleFavorito = async (e, movie) => {
        e.preventDefault(); // evita que abra el detalle de la película
        e.stopPropagation();

        if (!activeProfile) {
            toast.warning("Elegí un perfil primero para guardar favoritos");
            return;
        }

        try {
            const agregada = await toggleWatchlist(movie._id);
            toast.success(
                agregada
                    ? `"${movie.title}" agregada a Mi Lista`
                    : `"${movie.title}" quitada de Mi Lista`
            );
        } catch {
            toast.error("Error al actualizar Mi Lista");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-24">
                <p className="text-on-surface-muted text-base sm:text-lg animate-pulse">Cargando películas...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-14 px-5 gap-4 text-center rounded-xl border border-on-surface/10 bg-surface max-w-md mx-auto">
                <p className="text-error-text text-base sm:text-lg font-medium">{error}</p>
                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface-high px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <section className="w-full">
            {/* Encabezado del catálogo */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-6 border-b border-on-surface/10">
                <div>
                    <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] sm:text-4xl lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.8px] font-bold text-on-surface text-balance">
                        Catálogo
                    </h1>
                    <p className="text-sm text-on-surface-muted mt-1 text-pretty">
                        Administración y exploración de películas sincronizadas con el catálogo.
                    </p>
                </div>

                {(can(user, "delete:movies") || can(user, "create:movies")) && (
                    <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-2.5 shrink-0">
                        {/* BOTON DE SYNC */}
                        {can(user, "delete:movies") && (
                            <button
                                type="button"
                                onClick={() => setShowSyncModal(true)}
                                disabled={syncing}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-surface/15 bg-surface px-4 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface/40 cursor-pointer"
                            >
                                <svg
                                    className={`h-[18px] w-[18px] shrink-0 ${syncing ? "animate-spin" : ""}`}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                                    <path d="M16 16h5v5" />
                                </svg>
                                <span>{syncing ? "Sincronizando..." : "Sincronizar catálogo"}</span>
                            </button>
                        )}

                        {/* BOTON DE AGREGAR */}
                        {can(user, "create:movies") && (
                            <button
                                type="button"
                                onClick={() => navigate("/movies/create")}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                            >
                                <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M5 12h14M12 5v14" />
                                </svg>
                                <span>Agregar película</span>
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Barra de búsqueda y filtros */}
            <div aria-label="Búsqueda y filtros" className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 mb-8">
                <form onSubmit={handleSearch} className="md:col-span-6 flex gap-2 min-w-0">
                    <div className="relative flex-1 min-w-0">
                        <svg
                            className="h-[18px] w-[18px] text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar película por título..."
                            aria-label="Buscar película por título"
                            className="w-full rounded-lg border border-on-surface/15 bg-surface pl-10 pr-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <button
                        type="submit"
                        className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer shrink-0"
                    >
                        Buscar
                    </button>
                </form>

                <div className="md:col-span-3">
                    <select
                        value={genre}
                        onChange={(e) => {
                            setGenre(e.target.value);
                            setPage(1);
                        }}
                        aria-label="Filtrar por género"
                        className="w-full rounded-lg border border-on-surface/15 bg-surface px-3.5 py-2.5 text-sm text-on-surface transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                    >
                        <option value="">Todos los géneros</option>
                        <option value="Acción">Acción</option>
                        <option value="Aventura">Aventura</option>
                        <option value="Animación">Animación</option>
                        <option value="Comedia">Comedia</option>
                        <option value="Crimen">Crimen</option>
                        <option value="Drama">Drama</option>
                        <option value="Fantasía">Fantasía</option>
                        <option value="Terror">Terror</option>
                        <option value="Ciencia ficción">Ciencia ficción</option>
                        <option value="Suspenso">Suspenso</option>
                    </select>
                </div>

                <div className="md:col-span-3">
                    <select
                        value={effectiveAgeRating}
                        onChange={(e) => {
                            setAgeRating(e.target.value);
                            setPage(1);
                        }}
                        disabled={esInfantil}
                        aria-label="Filtrar por clasificación de edad"
                        title={esInfantil ? "Modo infantil activo: solo contenido ATP" : "Filtrar por edad"}
                        className="w-full rounded-lg border border-on-surface/15 bg-surface px-3.5 py-2.5 text-sm text-on-surface transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                        <option value="">Todas las edades</option>
                        <option value="ATP">ATP — Todo público</option>
                        <option value="+13">+13 — Mayores de 13</option>
                        <option value="+18">+18 — Mayores de 18</option>
                    </select>
                </div>
            </div>

            {/* Grilla responsive de películas */}
            {movies.length === 0 ? (
                <div className="text-center text-on-surface-muted py-16 px-4 rounded-xl border border-on-surface/10 bg-surface text-sm sm:text-base">
                    No hay películas cargadas todavía. ¡Agregá la primera!
                </div>
            ) : (
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
                    {movies.map((movie) => {
                        const favorita = isInWatchlist(movie._id);
                        return (
                            <article
                                key={movie._id}
                                onClick={() => navigate(`/movies/${movie._id}`)} // --> muestro el detalle
                                className="group relative flex flex-col h-full overflow-hidden rounded-xl border border-on-surface/10 bg-surface transition-all duration-250 ease-out hover:-translate-y-1 hover:border-on-surface/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                            >
                                {/* Póster 2:3 + badges flotantes */}
                                <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface-high">
                                    <img
                                        src={movie.poster}
                                        alt={`Póster de ${movie.title}`}
                                        className="w-full h-full object-cover transition-transform duration-250 ease-out group-hover:scale-105"
                                    />
                                    <button
                                        type="button"
                                        onClick={(e) => handleToggleFavorito(e, movie)}
                                        aria-label={favorita ? "Quitar de Mi Lista" : "Agregar a Mi Lista"}
                                        title={favorita ? "Quitar de Mi Lista" : "Agregar a Mi Lista"}
                                        className={`absolute top-2.5 left-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 backdrop-blur-sm transition-all duration-150 hover:scale-110 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${favorita ? "text-primary" : "text-white"
                                            }`}
                                    >
                                        <svg
                                            className="h-[17px] w-[17px]"
                                            viewBox="0 0 24 24"
                                            fill={favorita ? "currentColor" : "none"}
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                        </svg>
                                    </button>
                                    <span
                                        role="status"
                                        className={`absolute top-2.5 right-2.5 inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold backdrop-blur-sm ${ratingBadgeClasses[movie.ageRating] ||
                                            "border-outline bg-surface-high/90 text-on-surface"
                                            }`}
                                    >
                                        {movie.ageRating}
                                    </span>
                                </div>

                                <div className="p-4 flex flex-col flex-1 justify-between gap-1.5">
                                    <h2 className="text-base sm:text-lg font-semibold leading-snug text-on-surface group-hover:text-primary transition-colors duration-150 line-clamp-2">
                                        {movie.title}
                                    </h2>
                                    <p className="text-xs sm:text-sm text-on-surface-muted tabular-nums">
                                        {movie.genre} · {movie.year}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            {/* Paginador */}
            {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-on-surface/10">
                    <p className="text-xs sm:text-sm text-on-surface-muted tabular-nums text-center sm:text-left">
                        Mostrando página <span className="font-semibold text-on-surface">{page}</span> de{" "}
                        <span className="font-semibold text-on-surface">{totalPages}</span> ({total} películas)
                    </p>

                    <div className="flex items-center justify-center gap-2 w-full sm:w-auto">
                        <button
                            type="button"
                            disabled={page <= 1}
                            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                            className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                            ← Anterior
                        </button>

                        <select
                            value={page}
                            onChange={(e) => setPage(Number(e.target.value))}
                            aria-label="Seleccionar página"
                            className="rounded-lg border border-on-surface/15 bg-surface px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold text-on-surface tabular-nums focus:border-primary focus:outline-none cursor-pointer"
                        >
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                                <option key={num} value={num}>
                                    Pág. {num}
                                </option>
                            ))}
                        </select>

                        <button
                            type="button"
                            disabled={page >= totalPages}
                            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                            className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                            Siguiente →
                        </button>
                    </div>
                </div>
            )}

            <ConfirmModal
                isOpen={showSyncModal}
                title="Sincronizar catálogo con TMDB"
                confirmText="Sí, sincronizar"
                loading={syncing}
                onCancel={() => setShowSyncModal(false)}
                onConfirm={handleSync}
            >
                ¿Querés importar y actualizar las películas desde la API de{" "}
                <strong className="text-on-surface">TMDB</strong>? Este proceso puede tardar unos segundos.
            </ConfirmModal>
        </section>
    );
};
