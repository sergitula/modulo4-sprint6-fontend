import { useEffect, useState } from "react";
import { Link } from "react-router";

const HERO_IMAGES = [
    "/images/img1.webp",
    "/images/img2.webp",
    "/images/img3.webp",
    "/images/img4.webp",
    "/images/img5.webp",
];

export const LandingPage = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000); // Cambia cada 5 segundos

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full flex flex-col">
            {/* Hero con portada de fondo translúcida a ancho completo */}
            <section className="relative -mt-8 sm:-mt-12">
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-screen overflow-hidden border-b border-on-surface/10 bg-surface-low"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,9,20,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(28,28,40,0.55),transparent_60%)]" />

                    {/* Carrusel de imágenes con transición suave */}
                    {HERO_IMAGES.map((src, index) => (
                        <img
                            key={src}
                            src={src}
                            alt=""
                            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${index === currentIndex ? "opacity-65" : "opacity-0"
                                }`}
                        />
                    ))}

                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
                </div>

                <div className="relative z-10 py-14 sm:py-20 lg:py-28 flex flex-col items-start gap-5 sm:gap-6">
                    {/* Badge sutil de marca */}
                    <span className="inline-flex items-center gap-2 rounded-full border border-on-surface/15 bg-surface/90 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-on-surface-muted">
                        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#e50914] shrink-0" aria-hidden="true" />
                        <span>Plataforma de streaming &amp; catálogo CRUD</span>
                    </span>

                    <h1 className="font-display text-[30px] leading-[36px] tracking-[-0.5px] sm:text-5xl lg:text-[52px] lg:leading-[58px] lg:tracking-[-0.8px] font-bold text-on-surface max-w-2xl text-balance">
                        Tu cine, a tu manera
                    </h1>

                    <p className="text-sm sm:text-base leading-relaxed text-on-surface-muted max-w-xl text-pretty">
                        Explora, organiza y administra tu colección cinematográfica con perfiles independientes, control parental ATP y tu lista personal siempre sincronizada.
                    </p>

                    {/* Botones de acción principales */}
                    <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-4 pt-2 w-full min-[420px]:w-auto">
                        <Link
                            to="/movies"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 sm:px-8 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <span>Ir al catálogo</span>
                            <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </Link>

                        <Link
                            to="/register"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-surface/15 bg-surface/90 backdrop-blur-sm px-6 sm:px-8 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 ease-out hover:border-on-surface/30 hover:bg-surface-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface/40"
                        >
                            Crear cuenta
                        </Link>
                    </div>

                    {/* Indicadores interactivos del carrusel */}
                    <div className="flex items-center gap-1.5 pt-4 sm:pt-6" aria-label="Indicadores del carrusel de portada">
                        {HERO_IMAGES.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Ir a la imagen ${index + 1}`}
                                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${index === currentIndex
                                    ? "w-8 bg-primary"
                                    : "w-2 bg-on-surface/25 hover:bg-on-surface/50"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Sección de 3 tarjetas de características */}
            <section aria-label="Características principales" className="pt-10 sm:pt-14 pb-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                    {/* Característica 1 */}
                    <article className="flex flex-col gap-4 rounded-xl border border-on-surface/10 bg-surface p-6 sm:p-8 transition-colors duration-150 hover:border-on-surface/20">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-high text-primary shrink-0">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                <path d="M3 3v5h5" />
                                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                                <path d="M16 16h5v5" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-semibold leading-snug text-on-surface">
                            Catálogo actualizado
                        </h2>
                        <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
                            Gestiona altas, ediciones y sincronización instantánea de títulos con búsqueda por género y clasificación.
                        </p>
                    </article>

                    {/* Característica 2 */}
                    <article className="flex flex-col gap-4 rounded-xl border border-on-surface/10 bg-surface p-6 sm:p-8 transition-colors duration-150 hover:border-on-surface/20">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-high text-atp-text shrink-0">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                <path d="m9 12 2 2 4-4" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-semibold leading-snug text-on-surface">
                            Perfiles con control parental ATP
                        </h2>
                        <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
                            Alterna entre perfiles Adulto e Infantil con filtrado automático para contenido apto para todo público.
                        </p>
                    </article>

                    {/* Característica 3 */}
                    <article className="flex flex-col gap-4 rounded-xl border border-on-surface/10 bg-surface p-6 sm:p-8 transition-colors duration-150 hover:border-on-surface/20">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-high text-primary shrink-0">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                            </svg>
                        </div>
                        <h2 className="text-lg font-semibold leading-snug text-on-surface">
                            Mi Lista sincronizada por perfil
                        </h2>
                        <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
                            Guarda tus películas favoritas en cada perfil y accede al instante desde el panel lateral deslizable.
                        </p>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;