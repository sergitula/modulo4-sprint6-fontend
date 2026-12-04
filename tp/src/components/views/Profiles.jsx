import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useProfileContext } from "../../context/ProfileContext";
import ConfirmModal from "../ui/ConfirmModal";

const AVATARES = ["🎬", "🍿", "🦊", "🧸", "🚀", "🎮", "🦄", "😎"];

export default function ProfilesPage() {
    const {
        profiles,
        activeProfile,
        loadingProfiles,
        selectProfile,
        createProfile,
        updateProfile,
        deleteProfile,
    } = useProfileContext();

    const navigate = useNavigate();

    // Estado para el formulario de crear / editar
    const [mostrarForm, setMostrarForm] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [name, setName] = useState("");
    const [isChild, setIsChild] = useState(false);
    const [avatar, setAvatar] = useState("🎬");
    const [guardando, setGuardando] = useState(false);

    const [perfilAEliminar, setPerfilAEliminar] = useState(null);
    const [eliminando, setEliminando] = useState(false);

    const abrirCrear = () => {
        setEditandoId(null);
        setName("");
        setIsChild(false);
        setAvatar("🎬");
        setMostrarForm(true);
    };

    const abrirEditar = (perfil) => {
        setEditandoId(perfil._id);
        setName(perfil.name);
        setIsChild(perfil.isChild);
        setAvatar(perfil.avatar || "🎬");
        setMostrarForm(true);
    };

    const cerrarForm = () => {
        setMostrarForm(false);
        setEditandoId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (name.trim().length < 2) {
            toast.error("El nombre debe tener al menos 2 caracteres.");
            return;
        }

        setGuardando(true);
        try {
            if (editandoId) {
                await updateProfile(editandoId, { name: name.trim(), isChild, avatar });
                toast.success("Perfil actualizado");
            } else {
                await createProfile({ name: name.trim(), isChild, avatar });
                toast.success("Perfil creado");
            }
            cerrarForm();
        } catch (err) {
            toast.error(err.response?.data?.error || "Error al guardar el perfil");
        } finally {
            setGuardando(false);
        }
    };

    const handleEliminar = async () => {
        if (!perfilAEliminar) return;

        setEliminando(true);
        try {
            await deleteProfile(perfilAEliminar._id);
            toast.success("Perfil eliminado");
            setPerfilAEliminar(null);
        } catch {
            toast.error("No se pudo eliminar el perfil");
        } finally {
            setEliminando(false);
        }
    };

    const handleElegir = (perfil) => {
        selectProfile(perfil);
        toast.info(`Viendo como ${perfil.name}`);
        navigate("/movies");
    };

    if (loadingProfiles) {
        return (
            <div className="flex items-center justify-center py-24">
                <p className="text-on-surface-muted text-base sm:text-lg animate-pulse">
                    Cargando perfiles...
                </p>
            </div>
        );
    }

    return (
        <section className="w-full max-w-5xl mx-auto">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 pb-6 border-b border-on-surface/10">
                <div>
                    <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] sm:text-4xl lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.8px] font-bold text-on-surface text-balance">
                        ¿Quién está viendo?
                    </h1>
                    <p className="text-sm text-on-surface-muted mt-1 text-pretty">
                        Elegí un perfil para ver tu catálogo y tu lista personal.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={abrirCrear}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer shrink-0"
                >
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5v14" />
                    </svg>
                    <span>Nuevo perfil</span>
                </button>
            </header>

            {/* Formulario Crear / Editar */}
            {mostrarForm && (
                <form
                    onSubmit={handleSubmit}
                    className="mb-8 rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-8"
                >
                    <h2 className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-on-surface pb-4 mb-5 border-b border-on-surface/10">
                        {editandoId ? "Editar perfil" : "Crear nuevo perfil"}
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="profile-name" className="text-sm font-semibold text-on-surface">
                                Nombre
                            </label>
                            <input
                                id="profile-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ej: Sofía, Adulto..."
                                maxLength={30}
                                required
                                className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <span className="text-sm font-semibold text-on-surface">
                                Avatar
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {AVATARES.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => setAvatar(emoji)}
                                        className={`h-10 w-10 rounded-lg text-xl flex items-center justify-center border transition-all duration-150 cursor-pointer ${avatar === emoji
                                            ? "border-primary bg-primary/15 ring-1 ring-primary scale-105"
                                            : "border-on-surface/15 bg-surface-low hover:border-on-surface/30 hover:bg-surface-high"
                                            }`}
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <label className="mt-5 flex items-center gap-2.5 text-sm text-on-surface cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={isChild}
                            onChange={(e) => setIsChild(e.target.checked)}
                            className="h-4 w-4 rounded accent-primary"
                        />
                        <span>
                            <strong>Perfil infantil</strong>{" "}
                            <span className="text-on-surface-muted">(solo muestra películas ATP)</span>
                        </span>
                    </label>

                    <div className="mt-6 pt-5 border-t border-on-surface/10 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <button
                            type="button"
                            onClick={cerrarForm}
                            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high cursor-pointer"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={guardando}
                            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover disabled:opacity-50 cursor-pointer"
                        >
                            {guardando ? "Guardando..." : editandoId ? "Guardar cambios" : "Crear perfil"}
                        </button>
                    </div>
                </form>
            )}

            {/* Grilla de perfiles */}
            {profiles.length === 0 ? (
                <div className="rounded-xl border border-dashed border-on-surface/15 bg-surface p-8 sm:p-12 text-center flex flex-col items-center gap-3">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-on-surface/10 bg-surface-high text-2xl">
                        🍿
                    </div>
                    <p className="font-display text-lg font-semibold text-on-surface">
                        Todavía no tenés perfiles
                    </p>
                    <p className="text-sm text-on-surface-muted max-w-sm text-pretty">
                        Creá tu primer perfil para empezar a explorar y guardar títulos en Nodo Cine.
                    </p>
                    <button
                        type="button"
                        onClick={abrirCrear}
                        className="mt-2 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover cursor-pointer"
                    >
                        Crear mi primer perfil
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {profiles.map((perfil) => {
                        const esActivo = activeProfile?._id === perfil._id;
                        return (
                            <article
                                key={perfil._id}
                                className={`rounded-xl border p-5 sm:p-6 bg-surface transition-all duration-250 ease-out hover:-translate-y-1 flex flex-col justify-between ${esActivo
                                    ? "border-primary ring-1 ring-primary/40"
                                    : "border-on-surface/10 hover:border-on-surface/25"
                                    }`}
                            >
                                {/* Zona clickeable para seleccionar */}
                                <button
                                    type="button"
                                    onClick={() => handleElegir(perfil)}
                                    className="flex flex-col items-center text-center w-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1"
                                >
                                    <div className="h-20 w-20 rounded-full border border-on-surface/10 bg-surface-high flex items-center justify-center text-4xl mb-3.5 transition-transform duration-250 group-hover:scale-105">
                                        {perfil.avatar || "🎬"}
                                    </div>
                                    <h3 className="font-display text-lg font-bold text-on-surface group-hover:text-primary transition-colors duration-150 truncate max-w-full">
                                        {perfil.name}
                                    </h3>
                                    <span
                                        className={`mt-2 inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${perfil.isChild
                                            ? "bg-atp-bg text-atp-text border-atp-border"
                                            : "bg-surface-high text-on-surface-muted border-on-surface/10"
                                            }`}
                                    >
                                        {perfil.isChild ? "Infantil (ATP)" : "Adulto"}
                                    </span>
                                    <p className="text-xs text-on-surface-muted mt-2.5 tabular-nums">
                                        {perfil.watchlist?.length || 0} en Mi Lista
                                    </p>
                                </button>

                                {/* Acciones CRUD */}
                                <div className="mt-5 pt-4 border-t border-on-surface/10 flex items-center gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => abrirEditar(perfil)}
                                        className="flex-1 inline-flex items-center justify-center rounded-lg border border-on-surface/15 bg-surface-low py-2 text-xs font-semibold text-on-surface transition-colors duration-150 hover:border-on-surface/30 hover:bg-surface-high cursor-pointer"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPerfilAEliminar(perfil)}
                                        className="flex-1 inline-flex items-center justify-center rounded-lg border border-error/40 bg-error-bg/80 py-2 text-xs font-semibold text-error-text transition-colors duration-150 hover:bg-error hover:text-white hover:border-error cursor-pointer"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
            <ConfirmModal
                isOpen={Boolean(perfilAEliminar)}
                title="Eliminar perfil"
                confirmText="Sí, eliminar"
                loading={eliminando}
                onCancel={() => setPerfilAEliminar(null)}
                onConfirm={handleEliminar}
            >
                ¿Seguro que querés eliminar el perfil{" "}
                <strong className="text-on-surface">"{perfilAEliminar?.name}"</strong>? Se perderá su lista personal y esta acción no se puede deshacer.
            </ConfirmModal>
        </section>
    );
}
