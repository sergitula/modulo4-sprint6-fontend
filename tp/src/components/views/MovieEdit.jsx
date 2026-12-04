import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import { getMovieById, updateMovie } from "../../services/moviesApi";
import { useAuthContext } from "../../context/AuthContext";
import { can } from "../../utils/permissions";
import { MOVIE_GENRES } from "../constants/genres";

export const MovieEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();
    //Chequeo si se escribe la URL a mano
    const { user } = useAuthContext();
    if (!can(user, "update:movies")) {
        return <Navigate to="/movies" replace />;
    }

    useEffect(() => {
        const cargarPelicula = async () => {
            try {
                const data = await getMovieById(id);
                reset({
                    title: data.title,
                    description: data.description,
                    poster: data.poster,
                    genre: data.genre,
                    year: data.year,
                    ageRating: data.ageRating,
                });
            } catch (err) {
                console.error(err);
                toast.error("No pudimos cargar la película");
                navigate("/movies");
            } finally {
                setLoading(false);
            }
        };

        cargarPelicula();
    }, [id, reset, navigate]);

    const onSubmit = async (data) => {
        try {
            await updateMovie(id, data);
            toast.success("Película actualizada");
            navigate(`/movies/${id}`);
        } catch (err) {
            console.error(err);
            toast.error("No se pudo actualizar la película");
        }
    };

    const inputBaseClass =
        "w-full rounded-lg border bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:outline-none focus:ring-1";
    const getInputClass = (hasError) =>
        `${inputBaseClass} ${hasError
            ? "border-error focus:border-error focus:ring-error"
            : "border-on-surface/15 focus:border-primary focus:ring-primary"
        }`;

    if (loading) {
        return (
            <div className="flex justify-center items-center py-24">
                <p className="text-on-surface-muted text-base sm:text-lg animate-pulse">Cargando...</p>
            </div>
        );
    }

    return (
        <section className="w-full max-w-2xl mx-auto rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-8">
            <header className="mb-6 sm:mb-8 border-b border-on-surface/10 pb-5 sm:pb-6 flex flex-col gap-1.5">
                <h1 className="font-display text-2xl sm:text-[32px] sm:leading-[38px] font-bold tracking-tight text-on-surface">
                    Editar película
                </h1>
                <p className="text-sm text-on-surface-muted text-pretty">
                    Actualizá los datos de la ficha técnica y guardá los cambios en el catálogo.
                </p>
            </header>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 sm:gap-6">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="title" className="text-sm font-semibold text-on-surface">
                        Título
                    </label>
                    <input
                        id="title"
                        className={getInputClass(errors.title)}
                        {...register("title", { required: "El título es obligatorio" })}
                    />
                    {errors.title && (
                        <p className="text-xs font-medium text-error-text mt-0.5">{errors.title.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="description" className="text-sm font-semibold text-on-surface">
                        Sinopsis
                    </label>
                    <textarea
                        id="description"
                        rows={4}
                        className={`${getInputClass(errors.description)} min-h-[110px] resize-y`}
                        {...register("description", { required: "La sinopsis es obligatoria" })}
                    />
                    {errors.description && (
                        <p className="text-xs font-medium text-error-text mt-0.5">{errors.description.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="poster" className="text-sm font-semibold text-on-surface">
                        URL del póster
                    </label>
                    <input
                        id="poster"
                        className={getInputClass(errors.poster)}
                        {...register("poster", {
                            required: "La URL del póster es obligatoria",
                            pattern: {
                                value: /^https?:\/\/.+/,
                                message: "Debe ser una URL válida (http:// o https://)",
                            },
                        })}
                    />
                    {errors.poster && (
                        <p className="text-xs font-medium text-error-text mt-0.5">{errors.poster.message}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="genre" className="text-sm font-semibold text-on-surface">
                            Género
                        </label>
                        <select
                            id="genre"
                            className={`${getInputClass(errors.genre)} cursor-pointer`}
                            {...register("genre", { required: "Seleccioná un género" })}
                        >
                            <option value="">Seleccionar...</option>
                            {MOVIE_GENRES.map((genre) => (
                                <option key={genre} value={genre}>
                                    {genre}
                                </option>
                            ))}
                        </select>
                        {errors.genre && (
                            <p className="text-xs font-medium text-error-text mt-0.5">{errors.genre.message}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="year" className="text-sm font-semibold text-on-surface">
                            Año
                        </label>
                        <input
                            id="year"
                            type="number"
                            className={`${getInputClass(errors.year)} tabular-nums`}
                            {...register("year", {
                                required: "El año es obligatorio",
                                valueAsNumber: true,
                                min: { value: 1888, message: "Año inválido" },
                                max: { value: 2030, message: "Año inválido" },
                            })}
                        />
                        {errors.year && (
                            <p className="text-xs font-medium text-error-text mt-0.5">{errors.year.message}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="ageRating" className="text-sm font-semibold text-on-surface">
                            Clasificación
                        </label>
                        <select
                            id="ageRating"
                            className={`${getInputClass(errors.ageRating)} cursor-pointer`}
                            {...register("ageRating", { required: "Seleccioná una clasificación" })}
                        >
                            <option value="">Seleccionar...</option>
                            <option value="ATP">ATP</option>
                            <option value="+13">+13</option>
                            <option value="+18">+18</option>
                        </select>
                        {errors.ageRating && (
                            <p className="text-xs font-medium text-error-text mt-0.5">{errors.ageRating.message}</p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-5 sm:pt-6 border-t border-on-surface/10">
                    <button
                        type="button"
                        onClick={() => navigate(`/movies/${id}`)}
                        className="inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-6 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 ease-out hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface/40 cursor-pointer w-full sm:w-auto"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-full sm:w-auto"
                    >
                        {isSubmitting ? "Guardando..." : "Guardar cambios"}
                    </button>
                </div>
            </form>
        </section>
    );
};
