import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import { deleteMovie, getMovieById } from "../../services/moviesApi";
import ConfirmModal from "../ui/ConfirmModal";
import { useAuthContext } from "../../context/AuthContext";
import { can } from "../../utils/permissions";
import { useProfileContext } from "../../context/ProfileContext";

const ratingBadgeClasses = {
    ATP: "border-atp-border bg-atp-bg text-atp-text",
    "+13": "border-r13-border bg-r13-bg text-r13-text",
    "+18": "border-r18-border bg-r18-bg text-r18-text",
};

export const MovieDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const { user } = useAuthContext();
    const { activeProfile, isInWatchlist, toggleWatchlist } = useProfileContext();
    const enLista = movie ? isInWatchlist(movie._id) : false;

    useEffect(() => {
        const cargarPelicula = async () => {
            try {
                const data = await getMovieById(id);
                setMovie(data);
            } catch (err) {
                console.error(err);
                setError("Película no encontrada.");
            } finally {
                setLoading(false);
            }
        };

        cargarPelicula();
    }, [id]);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await deleteMovie(id);
            toast.success("Película eliminada");
            navigate("/movies");
        } catch (err) {
            console.error(err);
            toast.error("No se pudo eliminar la película");
        } finally {
            setDeleting(false);
            setShowModal(false);
        }
    };

    const handleToggleFavorito = async () => {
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
                <p className="text-on-surface-muted text-base sm:text-lg animate-pulse">Cargando película...</p>
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="flex flex-col items-center justify-center py-14 px-5 gap-4 text-center rounded-xl border border-on-surface/10 bg-surface max-w-md mx-auto">
                <p className="text-error-text text-base sm:text-lg font-medium">
                    {error || "No se encontró la película."}
                </p>
                <button
                    type="button"
                    onClick={() => navigate("/movies")}
                    className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface-high px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                    Volver al catálogo
                </button>
            </div>
        );
    }

    return (
        <section className="relative w-full">
            {/* Imagen de portada translúcida de fondo */}
            <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-8 sm:-top-12 -bottom-8 sm:-bottom-12 left-1/2 -translate-x-1/2 w-screen overflow-hidden z-0"
            >
                <img
                    src={movie.poster}
                    alt=""
                    className="h-full w-full object-cover object-center opacity-35 sm:opacity-45 blur-[2px] scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-background/65" />
            </div>

            <div className="relative z-10">
                {/* Botón superior Volver */}
                <div className="mb-6 sm:mb-8">
                    <button
                        type="button"
                        onClick={() => navigate("/movies")}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-surface/15 bg-surface/85 backdrop-blur-sm px-4 py-2 text-sm font-semibold text-on-surface transition-colors duration-150 ease-out hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface/40 cursor-pointer"
                    >
                        ← Volver
                    </button>
                </div>

                {/* Layout en 2 columnas sobre el backdrop */}
                <article className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
                    {/* Columna izquierda: Póster grande */}
                    <div className="md:col-span-5 lg:col-span-4 w-full max-w-[260px] sm:max-w-[300px] md:max-w-none mx-auto md:mx-0 overflow-hidden rounded-xl border border-on-surface/15 bg-surface shadow-2xl">
                        <img
                            src={movie.poster}
                            alt={`Póster oficial de ${movie.title}`}
                            className="w-full aspect-[2/3] object-cover block"
                        />
                    </div>

                    {/* Columna derecha: Título, metadatos, sinopsis y acciones */}
                    <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-5 sm:gap-6 min-w-0">
                        <div className="flex flex-col gap-3 sm:gap-4 border-b border-on-surface/15 pb-5 sm:pb-6">
                            <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] sm:text-4xl lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.8px] font-bold text-on-surface text-balance break-words">
                                {movie.title}{" "}
                                <span className="text-on-surface-muted font-normal tabular-nums">
                                    ({movie.year})
                                </span>
                            </h1>

                            {/* Fila de metadatos */}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:text-base tabular-nums">
                                <span
                                    role="status"
                                    className={`inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${
                                        ratingBadgeClasses[movie.ageRating] ||
                                        "border-outline bg-surface-high text-on-surface"
                                    }`}
                                >
                                    {movie.ageRating}
                                </span>
                                <span aria-hidden="true" className="text-on-surface-muted">•</span>
                                <span className="text-on-surface font-medium">{movie.genre}</span>
                                <span aria-hidden="true" className="text-on-surface-muted">•</span>
                                <span className="text-on-surface-muted">{movie.year}</span>
                            </div>
                        </div>

                        {/* Sinopsis completa */}
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xs sm:text-sm font-semibold text-on-surface-muted uppercase tracking-wider">
                                Sinopsis
                            </h2>
                            <p className="text-sm sm:text-base leading-relaxed text-on-surface/95 max-w-prose text-pretty break-words">
                                {movie.description}
                            </p>
                        </div>

                        {/* Barra de acciones */}
                        <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 pt-2">
                            <button
                                type="button"
                                onClick={handleToggleFavorito}
                                className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                                    enLista
                                        ? "bg-primary text-white hover:bg-primary-hover"
                                        : "border border-on-surface/15 bg-surface/85 backdrop-blur-sm text-on-surface hover:border-on-surface/30 hover:bg-surface-high"
                                }`}
                            >
                                <svg
                                    className="h-[18px] w-[18px] shrink-0"
                                    viewBox="0 0 24 24"
                                    fill={enLista ? "currentColor" : "none"}
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                </svg>
                                <span>{enLista ? "En Mi Lista" : "Agregar a Mi Lista"}</span>
                            </button>

                            {can(user, "update:movies") && (
                                <button
                                    type="button"
                                    onClick={() => navigate(`/movies/${id}/edit`)}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-surface/15 bg-surface/85 backdrop-blur-sm px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 ease-out hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface/40 cursor-pointer"
                                >
                                    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                                    </svg>
                                    <span>Editar</span>
                                </button>
                            )}

                            {can(user, "delete:movies") && (
                                <button
                                    type="button"
                                    onClick={() => setShowModal(true)}
                                    disabled={deleting}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-error/40 bg-error-bg/90 backdrop-blur-sm px-5 py-2.5 text-sm font-semibold text-error-text transition-colors duration-150 ease-out hover:bg-error hover:text-white hover:border-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M3 6h18" />
                                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                    </svg>
                                    <span>Eliminar</span>
                                </button>
                            )}
                        </div>
                    </div>
                </article>
            </div>

            <ConfirmModal
                isOpen={showModal}
                title="Eliminar película"
                confirmText="Sí, eliminar"
                loading={deleting}
                onCancel={() => setShowModal(false)}
                onConfirm={handleDelete}
            >
                ¿Seguro que querés eliminar <strong className="text-on-surface">"{movie.title}"</strong>? Esta acción no se puede deshacer.
            </ConfirmModal>
        </section>
    );
};
