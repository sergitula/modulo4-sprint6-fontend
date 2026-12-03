import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useProfileContext } from "../../context/ProfileContext";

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

    const handleEliminar = async (perfil) => {
        const confirmar = window.confirm(`¿Eliminar el perfil "${perfil.name}"?`);
        if (!confirmar) return;

        try {
            await deleteProfile(perfil._id);
            toast.success("Perfil eliminado");
        } catch {
            toast.error("No se pudo eliminar el perfil");
        }
    };

    const handleElegir = (perfil) => {
        selectProfile(perfil);
        toast.info(`Viendo como ${perfil.name}`);
        navigate("/movies");
    };

    if (loadingProfiles) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <p className="text-on-surface-muted">Cargando perfiles...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-on-surface">¿Quién está viendo?</h1>
                    <p className="text-sm text-on-surface-muted mt-1">
                        Elegí un perfil para ver tu catálogo y tu lista personal.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={abrirCrear}
                    className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover cursor-pointer"
                >
                    [+] Nuevo perfil
                </button>
            </div>

            {/* Formulario Crear / Editar */}
            {mostrarForm && (
                <form
                    onSubmit={handleSubmit}
                    className="mb-8 rounded-xl border border-on-surface/15 bg-surface p-6 shadow-lg"
                >
                    <h2 className="text-lg font-bold text-on-surface mb-4">
                        {editandoId ? "Editar perfil" : "Crear nuevo perfil"}
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-on-surface mb-1">
                                Nombre
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ej: Sofía, Adulto..."
                                maxLength={30}
                                required
                                className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-4 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-on-surface mb-1">
                                Avatar
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {AVATARES.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => setAvatar(emoji)}
                                        className={`h-10 w-10 rounded-lg text-xl flex items-center justify-center border transition cursor-pointer ${avatar === emoji
                                            ? "border-primary bg-primary/20 scale-105"
                                            : "border-on-surface/15 bg-surface-low hover:bg-surface-high"
                                            }`}
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <label className="mt-4 flex items-center gap-2 text-sm text-on-surface cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={isChild}
                            onChange={(e) => setIsChild(e.target.checked)}
                            className="h-4 w-4 accent-primary"
                        />
                        <span>
                            <strong>Perfil infantil</strong> (solo muestra películas ATP)
                        </span>
                    </label>

                    <div className="mt-6 flex items-center gap-3">
                        <button
                            type="submit"
                            disabled={guardando}
                            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-50 cursor-pointer"
                        >
                            {guardando ? "Guardando..." : editandoId ? "Guardar cambios" : "Crear perfil"}
                        </button>
                        <button
                            type="button"
                            onClick={cerrarForm}
                            className="rounded-lg border border-on-surface/15 bg-surface-high px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-outline cursor-pointer"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            )}

            {/* Grilla de perfiles */}
            {profiles.length === 0 ? (
                <div className="rounded-xl border border-dashed border-on-surface/20 bg-surface p-10 text-center">
                    <p className="text-4xl mb-3">🍿</p>
                    <p className="text-on-surface font-semibold">Todavía no tenés perfiles</p>
                    <p className="text-sm text-on-surface-muted mt-1 mb-4">
                        Creá tu primer perfil para empezar a usar Nodo Cine.
                    </p>
                    <button
                        type="button"
                        onClick={abrirCrear}
                        className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover cursor-pointer"
                    >
                        Crear mi primer perfil
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {profiles.map((perfil) => {
                        const esActivo = activeProfile?._id === perfil._id;
                        return (
                            <div
                                key={perfil._id}
                                className={`rounded-xl border p-5 bg-surface transition flex flex-col justify-between ${esActivo
                                    ? "border-primary ring-2 ring-primary/30"
                                    : "border-on-surface/15 hover:border-on-surface/30"
                                    }`}
                            >
                                {/* Zona clickeable para seleccionar */}
                                <button
                                    type="button"
                                    onClick={() => handleElegir(perfil)}
                                    className="flex flex-col items-center text-center w-full cursor-pointer group"
                                >
                                    <div className="h-20 w-20 rounded-full bg-surface-high flex items-center justify-center text-4xl mb-3 group-hover:scale-105 transition">
                                        {perfil.avatar || "🎬"}
                                    </div>
                                    <h3 className="text-lg font-bold text-on-surface">
                                        {perfil.name}
                                    </h3>
                                    <span
                                        className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${perfil.isChild
                                            ? "bg-atp-bg text-atp-text border border-atp-border"
                                            : "bg-surface-high text-on-surface-muted"
                                            }`}
                                    >
                                        {perfil.isChild ? "Infantil (ATP)" : "Adulto"}
                                    </span>
                                    <p className="text-xs text-on-surface-muted mt-2">
                                        {perfil.watchlist?.length || 0} en Mi Lista
                                    </p>
                                </button>

                                {/* Acciones CRUD */}
                                <div className="mt-4 pt-3 border-t border-on-surface/10 flex items-center justify-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => abrirEditar(perfil)}
                                        className="flex-1 rounded-lg border border-on-surface/15 bg-surface-low py-1.5 text-xs font-semibold text-on-surface hover:bg-surface-high cursor-pointer"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleEliminar(perfil)}
                                        className="flex-1 rounded-lg border border-error/30 bg-error-bg/40 py-1.5 text-xs font-semibold text-error-text hover:bg-error-bg cursor-pointer"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}