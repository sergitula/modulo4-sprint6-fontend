export const Nosotros = () => {
    return (
        <div className="w-full flex flex-col gap-10 sm:gap-12">
            {/* Sección superior: Historia y propósito */}
            <section className="border-b border-on-surface/10 pb-10 sm:pb-12 flex flex-col gap-4 max-w-3xl">
                <span className="text-xs sm:text-sm font-semibold text-on-surface-muted uppercase tracking-wider">
                    Sobre el proyecto
                </span>
                <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] sm:text-4xl lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.8px] font-bold text-on-surface text-balance">
                    Un catálogo diseñado para vivir el cine con orden y claridad
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-on-surface-muted text-pretty">
                    Nodo Cine nació como una plataforma web de gestión y exploración cinematográfica orientada a combinar la estética inmersiva del streaming moderno con herramientas ágiles de administración CRUD. Cada detalle —desde las clasificaciones por edad hasta la persistencia por perfil— está pensado para ofrecer una experiencia limpia, rápida y adaptable a cada espectador.
                </p>
            </section>

            {/* Sección de funcionalidades clave */}
            <section className="flex flex-col gap-6">
                <div>
                    <h2 className="font-display text-2xl sm:text-[32px] sm:leading-[38px] font-bold tracking-tight text-on-surface">
                        Funcionalidades clave
                    </h2>
                    <p className="text-sm text-on-surface-muted mt-1 text-pretty">
                        Arquitectura pensada para usuarios finales y administradores del catálogo.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                    <article className="flex flex-col gap-4 rounded-xl border border-on-surface/10 bg-surface p-6 sm:p-8 transition-colors duration-150 hover:border-on-surface/20">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-high text-primary shrink-0">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold leading-snug text-on-surface">
                            Perfiles independientes (Adulto / Infantil ATP)
                        </h3>
                        <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
                            Cada cuenta admite múltiples perfiles con preferencias propias y control parental automático para restringir títulos +13 y +18 en perfiles infantiles.
                        </p>
                    </article>

                    <article className="flex flex-col gap-4 rounded-xl border border-on-surface/10 bg-surface p-6 sm:p-8 transition-colors duration-150 hover:border-on-surface/20">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-high text-primary shrink-0">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold leading-snug text-on-surface">
                            Watchlist persistente (&ldquo;Mi Lista&rdquo;)
                        </h3>
                        <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
                            Marca películas favoritas desde la grilla o el detalle y consúltalas en cualquier momento en el panel lateral deslizable sincronizado con tu perfil.
                        </p>
                    </article>

                    <article className="flex flex-col gap-4 rounded-xl border border-on-surface/10 bg-surface p-6 sm:p-8 transition-colors duration-150 hover:border-on-surface/20">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-on-surface/10 bg-surface-high text-primary shrink-0">
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="21" x2="14" y1="4" y2="4" />
                                <line x1="10" x2="3" y1="4" y2="4" />
                                <line x1="21" x2="12" y1="12" y2="12" />
                                <line x1="8" x2="3" y1="12" y2="12" />
                                <line x1="21" x2="16" y1="20" y2="20" />
                                <line x1="12" x2="3" y1="20" y2="20" />
                                <line x1="14" x2="14" y1="2" y2="6" />
                                <line x1="8" x2="8" y1="10" y2="14" />
                                <line x1="16" x2="16" y1="18" y2="22" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold leading-snug text-on-surface">
                            Catálogo sincronizado con búsqueda y filtros
                        </h3>
                        <p className="text-sm leading-relaxed text-on-surface-muted text-pretty">
                            Filtra al instante por título, género o clasificación de edad, y mantén los registros actualizados mediante sincronización directa con la API.
                        </p>
                    </article>
                </div>
            </section>

            {/* Sección de tecnologías */}
            <section className="flex flex-col gap-6 border-t border-on-surface/10 pt-10 sm:pt-12">
                <div>
                    <h2 className="font-display text-2xl sm:text-[32px] sm:leading-[38px] font-bold tracking-tight text-on-surface">
                        Tecnologías
                    </h2>
                    <p className="text-sm text-on-surface-muted mt-1 text-pretty">
                        Stack moderno utilizado para construir la interfaz y los servicios de Nodo Cine.
                    </p>
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center gap-4 rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-6 transition-colors duration-150 hover:border-on-surface/20">
                        <svg className="h-6 w-6 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <polyline points="16 18 22 12 16 6" />
                            <polyline points="8 6 2 12 8 18" />
                        </svg>
                        <div className="min-w-0">
                            <p className="text-base sm:text-lg font-semibold text-on-surface truncate">React</p>
                            <p className="text-xs font-medium text-on-surface-muted truncate">Interfaz modular</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-6 transition-colors duration-150 hover:border-on-surface/20">
                        <svg className="h-6 w-6 text-atp-text shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
                            <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
                            <line x1="6" x2="6.01" y1="6" y2="6" />
                            <line x1="6" x2="6.01" y1="18" y2="18" />
                        </svg>
                        <div className="min-w-0">
                            <p className="text-base sm:text-lg font-semibold text-on-surface truncate">Node.js</p>
                            <p className="text-xs font-medium text-on-surface-muted truncate">API &amp; Lógica</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-6 transition-colors duration-150 hover:border-on-surface/20">
                        <svg className="h-6 w-6 text-r13-text shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <ellipse cx="12" cy="5" rx="9" ry="3" />
                            <path d="M3 5V19A9 3 0 0 0 21 19V5" />
                            <path d="M3 12A9 3 0 0 0 21 12" />
                        </svg>
                        <div className="min-w-0">
                            <p className="text-base sm:text-lg font-semibold text-on-surface truncate">MongoDB</p>
                            <p className="text-xs font-medium text-on-surface-muted truncate">Base de datos</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-6 transition-colors duration-150 hover:border-on-surface/20">
                        <svg className="h-6 w-6 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                        </svg>
                        <div className="min-w-0">
                            <p className="text-base sm:text-lg font-semibold text-on-surface truncate">Tailwind CSS</p>
                            <p className="text-xs font-medium text-on-surface-muted truncate">Sistema visual</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Nosotros;
