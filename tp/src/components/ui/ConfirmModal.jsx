export default function ConfirmModal({
    isOpen,
    title,
    onConfirm,
    onCancel,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    loading = false,
    children,
}) {
    if (!isOpen) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
            <div className="w-full max-w-md rounded-xl bg-surface border border-on-surface/15 p-5 sm:p-6 shadow-2xl">
                <h2 className="font-display text-xl font-bold tracking-tight text-on-surface">
                    {title}
                </h2>

                <div className="mt-3 text-sm text-on-surface-muted leading-relaxed text-pretty">
                    {children}
                </div>

                <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3 pt-4 border-t border-on-surface/10">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-on-surface/15 bg-surface text-sm font-semibold text-on-surface hover:border-on-surface/30 hover:bg-surface-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface/40 disabled:opacity-50 cursor-pointer"
                    >
                        {cancelText}
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 cursor-pointer"
                    >
                        {loading ? "Procesando..." : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
