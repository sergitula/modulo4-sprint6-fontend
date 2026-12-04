import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { getUsers, updateUser, deleteUser } from "../../services/usersApi";
import { useAuthContext } from "../../context/AuthContext";
import { can } from "../../utils/permissions";
import ConfirmModal from "../ui/ConfirmModal";

const UsersAdmin = () => {
    const { user } = useAuthContext();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingUser, setEditingUser] = useState(null);
    const [userToDelete, setUserToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    // Solo administradores pueden acceder
    if (!can(user, "delete:movies")) {
        return <Navigate to="/movies" replace />;
    }

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            console.error(err);
            toast.error("No se pudieron cargar los usuarios");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const openEditModal = (u) => {
        setEditingUser(u);
        reset({
            username: u.username,
            email: u.email,
            role: u.role?.name || "user",
        });
    };

    const closeEditModal = () => {
        setEditingUser(null);
        reset();
    };

    const onEditSubmit = async (data) => {
        try {
            const updated = await updateUser(editingUser._id, data);
            setUsers((prev) =>
                prev.map((u) => (u._id === editingUser._id ? updated : u))
            );
            toast.success("Usuario actualizado");
            closeEditModal();
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Error al actualizar el usuario");
        }
    };

    const handleDelete = async () => {
        if (!userToDelete) return;

        try {
            setDeleting(true);
            await deleteUser(userToDelete._id);
            setUsers((prev) => prev.filter((item) => item._id !== userToDelete._id));
            toast.success("Usuario eliminado");
            setUserToDelete(null);
        } catch (err) {
            console.error(err);
            toast.error("No se pudo eliminar el usuario");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <section className="w-full max-w-5xl mx-auto my-4 sm:my-8 rounded-xl border border-on-surface/10 bg-surface p-4 sm:p-8">
            <header className="mb-6 border-b border-on-surface/10 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                    <h1 className="font-display text-2xl sm:text-[32px] font-bold tracking-tight text-on-surface">
                        Gestión de Usuarios
                    </h1>
                    <p className="text-sm text-on-surface-muted mt-1">
                        Administrá las cuentas registradas en Nodo Cine.
                    </p>
                </div>
                <span className="inline-flex items-center self-start sm:self-center rounded-full border border-on-surface/15 bg-surface-low px-3 py-1 text-xs font-semibold text-on-surface-muted shrink-0">
                    Total: {users.length}
                </span>
            </header>

            {loading ? (
                <p className="text-sm text-on-surface-muted py-10 text-center">
                    Cargando usuarios...
                </p>
            ) : users.length === 0 ? (
                <p className="text-sm text-on-surface-muted py-10 text-center">
                    No hay usuarios registrados.
                </p>
            ) : (
                <>
                    {/* Vista móvil (< md, optimizada para 375px): Tarjetas */}
                    <div className="flex flex-col gap-3 md:hidden">
                        {users.map((u) => {
                            const esMiCuenta = u.email === user?.email;
                            return (
                                <article
                                    key={u._id}
                                    className="rounded-xl border border-on-surface/10 bg-surface-low p-4 flex flex-col gap-3"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="font-semibold text-on-surface text-sm truncate">
                                                {u.username}
                                                {esMiCuenta && (
                                                    <span className="ml-1.5 text-[11px] font-normal text-on-surface-muted">
                                                        (Vos)
                                                    </span>
                                                )}
                                            </p>
                                            <p className="text-xs text-on-surface-muted break-all mt-0.5">
                                                {u.email}
                                            </p>
                                        </div>
                                        <span className="inline-flex rounded-full border border-on-surface/15 bg-surface px-2.5 py-0.5 text-xs font-medium text-on-surface shrink-0">
                                            {u.role?.name || "user"}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-on-surface/10">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(u)}
                                            className="w-full rounded-lg border border-on-surface/15 bg-surface px-3 py-2 text-xs font-semibold text-on-surface hover:bg-surface-high transition-colors cursor-pointer"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            disabled={esMiCuenta}
                                            onClick={() => setUserToDelete(u)}
                                            title={esMiCuenta ? "No podés eliminar tu propia cuenta" : "Eliminar usuario"}
                                            className="w-full rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary-hover transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    {/* Vista escritorio (md+): Tabla */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-on-surface/10 text-xs uppercase tracking-wider text-on-surface-muted">
                                    <th className="py-3 px-4">Usuario</th>
                                    <th className="py-3 px-4">Email</th>
                                    <th className="py-3 px-4">Rol</th>
                                    <th className="py-3 px-4 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-on-surface/10 text-sm">
                                {users.map((u) => {
                                    const esMiCuenta = u.email === user?.email;
                                    return (
                                        <tr key={u._id} className="hover:bg-surface-low/60 transition-colors">
                                            <td className="py-3.5 px-4 font-semibold text-on-surface">
                                                {u.username}
                                                {esMiCuenta && (
                                                    <span className="ml-2 text-[11px] font-normal text-on-surface-muted">
                                                        (Vos)
                                                    </span>
                                                )}
                                            </td>
                                            <td className="py-3.5 px-4 text-on-surface-muted">{u.email}</td>
                                            <td className="py-3.5 px-4">
                                                <span className="inline-flex rounded-full border border-on-surface/15 bg-surface-low px-2.5 py-0.5 text-xs font-medium text-on-surface">
                                                    {u.role?.name || "user"}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEditModal(u)}
                                                        className="rounded-lg border border-on-surface/15 bg-surface-low px-3 py-1.5 text-xs font-semibold text-on-surface hover:bg-surface-high transition-colors cursor-pointer"
                                                    >
                                                        Editar
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={esMiCuenta}
                                                        onClick={() => setUserToDelete(u)}
                                                        title={esMiCuenta ? "No podés eliminar tu propia cuenta" : "Eliminar usuario"}
                                                        className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                                    >
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </>
            )}

            {/* Modal de edición (responsive 375px+) */}
            {editingUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4">
                    <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl border border-on-surface/15 bg-surface p-5 sm:p-6 shadow-xl">
                        <h2 className="font-display text-xl font-bold text-on-surface mb-4">
                            Editar usuario
                        </h2>

                        <form onSubmit={handleSubmit(onEditSubmit)} noValidate className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="edit-username" className="text-sm font-semibold text-on-surface">
                                    Usuario
                                </label>
                                <input
                                    id="edit-username"
                                    type="text"
                                    {...register("username", {
                                        required: "El usuario es obligatorio",
                                        minLength: { value: 3, message: "Mínimo 3 caracteres" },
                                    })}
                                    className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                                {errors.username && (
                                    <p className="text-xs text-error-text">{errors.username.message}</p>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="edit-email" className="text-sm font-semibold text-on-surface">
                                    Email
                                </label>
                                <input
                                    id="edit-email"
                                    type="email"
                                    {...register("email", {
                                        required: "El email es obligatorio",
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Email inválido",
                                        },
                                    })}
                                    className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                                {errors.email && (
                                    <p className="text-xs text-error-text">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="edit-role" className="text-sm font-semibold text-on-surface">
                                    Rol
                                </label>
                                <select
                                    id="edit-role"
                                    disabled={editingUser.email === user?.email}
                                    {...register("role", { required: "Seleccioná un rol" })}
                                    className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    <option value="user">user</option>
                                    <option value="editor">editor</option>
                                    <option value="admin">admin</option>
                                </select>
                                {editingUser.email === user?.email && (
                                    <p className="text-[11px] text-on-surface-muted">
                                        No podés cambiar tu propio rol de administrador.
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 sm:gap-3 pt-3 border-t border-on-surface/10">
                                <button
                                    type="button"
                                    onClick={closeEditModal}
                                    className="w-full sm:w-auto rounded-lg border border-on-surface/15 bg-surface-low px-4 py-2 text-xs font-semibold text-on-surface hover:bg-surface-high cursor-pointer"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:w-auto rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover cursor-pointer disabled:opacity-50"
                                >
                                    {isSubmitting ? "Guardando..." : "Guardar cambios"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal de confirmación para eliminar */}
            <ConfirmModal
                isOpen={Boolean(userToDelete)}
                title="Eliminar usuario"
                confirmText="Sí, eliminar"
                loading={deleting}
                onCancel={() => setUserToDelete(null)}
                onConfirm={handleDelete}
            >
                ¿Seguro que querés eliminar a{" "}
                <strong className="text-on-surface">"{userToDelete?.username}"</strong>? Esta acción no se puede deshacer.
            </ConfirmModal>
        </section>
    );
};

export default UsersAdmin;