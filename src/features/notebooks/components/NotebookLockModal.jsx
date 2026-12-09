import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconEye, IconEyeOff, IconLock, IconLockOpen } from "@tabler/icons-react";

export const NotebookLockModal = ({
    isOpen,
    onClose,
    notebook = null,
    mode = "lock", // 'lock' | 'unlock-view' | 'remove-lock'
    onLock,
    onUnlock,
    isProcessing = false,
}) => {
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;
        setPassword("");
        setPasswordConfirmation("");
        setShowPassword(false);
        setError("");
    }, [isOpen, mode, notebook?.id]);

    const isLockMode = mode === "lock";
    const isPermanentUnlock = mode === "remove-lock";

    const title = isLockMode ? `Bloquear y Encriptar: ${notebook?.title || "Libreta"}` : isPermanentUnlock ? `Quitar Bloqueo: ${notebook?.title || "Libreta"}` : `Desbloquear Libreta: ${notebook?.title || "Libreta"}`;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (isLockMode && password !== passwordConfirmation) {
            setError("Las contraseñas ingresadas no coinciden.");
            return;
        }

        try {
            if (isLockMode) {
                await onLock({
                    id: notebook.id,
                    password,
                    passwordConfirmation,
                });
                onClose(null);
            } else {
                const unlockedNotebook = await onUnlock({
                    id: notebook.id,
                    password,
                    permanent: isPermanentUnlock,
                });
                onClose(unlockedNotebook);
            }
        } catch (err) {
            const msg = err?.response?.data?.errors?.password?.[0] || err?.response?.data?.message || "No se pudo procesar la solicitud.";
            setError(msg);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={() => onClose(null)} size="sm" disableClose={isProcessing}>
            <Modal.Header>
                <div className="d-flex align-items-center gap-2">
                    {isLockMode ? <IconLock size={20} className="text-warning" /> : <IconLockOpen size={20} className="text-primary" />}
                    <span>{title}</span>
                </div>
            </Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    {error && <div className="alert alert-danger py-2 small">{error}</div>}

                    <p className="text-muted small">
                        {isLockMode && "Todas las notas de esta libreta serán encriptadas con AES-256 usando tu contraseña. Si olvidas la clave, no podrás recuperar el contenido."}
                        {mode === "unlock-view" && "Ingresa la contraseña para desencriptar y visualizar las notas en esta sesión. La libreta seguirá protegida al cerrar."}
                        {isPermanentUnlock && "Ingresa la contraseña actual para desencriptar las notas y eliminar definitivamente el bloqueo de esta libreta."}
                    </p>

                    <div className="mb-3">
                        <label className="form-label required">Contraseña</label>
                        <div className="input-group">
                            <input type={showPassword ? "text" : "password"} className="form-control" placeholder="Mínimo 4 caracteres" minLength={4} value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword((prev) => !prev)} tabIndex={-1}>
                                {showPassword ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                            </button>
                        </div>
                    </div>

                    {isLockMode && (
                        <div className="mb-2">
                            <label className="form-label required">Confirmar Contraseña</label>
                            <input type={showPassword ? "text" : "password"} className="form-control" placeholder="Repite la contraseña" minLength={4} value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required />
                        </div>
                    )}
                </Modal.Body>

                <Modal.Footer>
                    <Button type="button" variant="outline-secondary" onClick={() => onClose(null)} disabled={isProcessing}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant={isLockMode ? "warning" : "primary"} loading={isProcessing}>
                        {isLockMode ? "Encriptar y Bloquear" : isPermanentUnlock ? "Quitar Bloqueo" : "Desbloquear"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
