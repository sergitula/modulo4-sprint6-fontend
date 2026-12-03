import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getMovies, syncMovies } from "../../services/moviesApi";
import { useAuthContext } from "../../context/AuthContext";
import { can } from "../../utils/permissions";
import { toast } from "react-toastify";
import { useProfileContext } from "../../context/ProfileContext";

const ratingBadgeClasses = {
    ATP: "border-atp-border bg-atp-bg/95 text-atp-text",
    "+13": "border-r13-border bg-r13-bg/95 text-r13-text",
    "+18": "border-r18-border bg-r18-bg/95 text-r18-text",
};

export const MovieList = () => {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { user } = useAuthContext();
    const [syncing, setSyncing] = useState(false);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [ageRating, setAgeRating] = useState("");
    const { activeProfile, isInWatchlist, toggleWatchlist } = useProfileContext();
    const esInfantil = Boolean(activeProfile?.isChild);
    const effectiveAgeRating = esInfantil ? "ATP" : ageRating;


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
            <div className="flex flex-col items-center justify-center py-16 px-5 gap-4 text-center rounded-xl border border-on-surface/10 bg-surface max-w-md mx-auto">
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
            {/* Parte superior */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 pb-5 sm:pb-6 border-b border-on-surface/10">
                <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] sm:text-4xl lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.8px] font-bold text-on-surface text-balance">
                    Catálogo
                </h1>

                {/* BOTON DE SYNC */}
                {can(user, "delete:movies") && (
                    <button
                        type="button"
                        onClick={handleSync}
                        disabled={syncing}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-surface/15 bg-surface-high px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-outline disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer w-full sm:w-auto"
                    >
                        {syncing ? "Sincronizando..." : "↻ Sincronizar catálogo"}
                    </button>
                )}

                {/* BOTON DE AGREGAR */}
                {can(user, "create:movies") && (
                    <button
                        type="button"
                        onClick={() => navigate("/movies/create")}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer w-full sm:w-auto"
                    >
                        [+] Agregar película
                    </button>
                )}
            </div>


            {/* Barra de búsqueda y filtros */}
            <div className="flex flex-col md:flex-row gap-3 mb-6">
                <form onSubmit={handleSearch} className="flex flex-1 gap-2">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar por título..."
                        className="flex-1 rounded-lg border border-on-surface/15 bg-surface px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button
                        type="submit"
                        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover cursor-pointer"
                    >
                        Buscar
                    </button>
                </form>

                <select
                    value={genre}
                    onChange={(e) => {
                        setGenre(e.target.value);
                        setPage(1);
                    }}
                    className="rounded-lg border border-on-surface/15 bg-surface px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none"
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

                <select
                    value={effectiveAgeRating}
                    onChange={(e) => {
                        setAgeRating(e.target.value);
                        setPage(1);
                    }}
                    disabled={esInfantil}
                    title={esInfantil ? "Modo infantil activo: solo contenido ATP" : "Filtrar por edad"}
                    className="rounded-lg border border-on-surface/15 bg-surface px-4 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    <option value="">Todas las edades</option>
                    <option value="ATP">ATP</option>
                    <option value="+13">+13</option>
                    <option value="+18">+18</option>
                </select>

            </div>


            {/* Tarjetas */}

            {movies.length === 0 ? (
                <p className="text-center text-on-surface-muted py-16 px-4 rounded-xl border border-on-surface/10 bg-surface text-sm sm:text-base">
                    No hay películas cargadas todavía. ¡Agregá la primera!
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
                    {movies.map((movie) => (
                        <article
                            key={movie._id}
                            onClick={() => navigate(`/movies/${movie._id}`)} // --> muestro el detalle
                            className="group relative flex flex-col h-full overflow-hidden rounded-xl border border-on-surface/10 bg-surface transition-all duration-250 ease-out hover:-translate-y-1 hover:border-on-surface/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                            {/* Badge flotante para el rating de edad  */}
                            <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface-high">
                                <img
                                    src={movie.poster}
                                    alt={movie.title}
                                    className="w-full h-full object-cover transition-transform duration-250 ease-out group-hover:scale-105"
                                />
                                <span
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
                                    {movie.genre} • {movie.year}
                                </p>
                            </div>


                            <button
                                type="button"
                                onClick={(e) => handleToggleFavorito(e, movie)}
                                aria-label={isInWatchlist(movie._id) ? "Quitar de Mi Lista" : "Agregar a Mi Lista"}
                                title={isInWatchlist(movie._id) ? "Quitar de Mi Lista" : "Agregar a Mi Lista"}
                                className="absolute top-2.5 left-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur-sm text-lg transition hover:scale-110 hover:bg-black/80 cursor-pointer"
                            >
                                {isInWatchlist(movie._id) ? "❤️" : "🤍"}
                            </button>
                        </article>
                    ))}
                </div>
            )}


            {/* Paginador */}
            {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-on-surface/10">
                    <p className="text-sm text-on-surface-muted tabular-nums">
                        Mostrando página <span className="font-semibold text-on-surface">{page}</span> de{" "}
                        <span className="font-semibold text-on-surface">{totalPages}</span> ({total} películas)
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={page <= 1}
                            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                            className="rounded-lg border border-on-surface/15 bg-surface-high px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-outline disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                            ← Anterior
                        </button>

                        <select
                            value={page}
                            onChange={(e) => setPage(Number(e.target.value))}
                            aria-label="Seleccionar página"
                            className="rounded-lg border border-on-surface/15 bg-surface px-3 py-2 text-sm font-semibold text-on-surface focus:border-primary focus:outline-none cursor-pointer"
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
                            className="rounded-lg border border-on-surface/15 bg-surface-high px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-outline disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                            Siguiente →
                        </button>
                    </div>
                </div>
            )}



        </section>
    )
}
