import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconPaperclip, IconX } from "@tabler/icons-react";

const getCurrentDateTimeLocal = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 16);
};

export const PayRecurringExpenseModal = ({ isOpen, onClose, recurringExpense = null, onSubmit, isSaving = false }) => {
    const [form, setForm] = useState({
        amount: "",
        paidAt: getCurrentDateTimeLocal(),
        receiptFile: null,
        notes: "",
    });
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen || !recurringExpense) return;
        setError("");
        setForm({
            amount: recurringExpense.estimatedAmount !== null && recurringExpense.estimatedAmount !== undefined ? String(recurringExpense.estimatedAmount) : "",
            paidAt: getCurrentDateTimeLocal(),
            receiptFile: null,
            notes: "",
        });
    }, [isOpen, recurringExpense]);

    if (!recurringExpense) return null;

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        if (file && file.size > 5 * 1024 * 1024) {
            setError("El comprobante no debe superar los 5 MB.");
            return;
        }
        setError("");
        setForm((prev) => ({ ...prev, receiptFile: file }));
    };

    const handleSubmit = async (e) => {
        e?.preventDefault?.();
        const numericAmount = parseFloat(form.amount);
        if (!numericAmount || numericAmount <= 0) {
            setError("Ingresa el monto real pagado (mayor a 0).");
            return;
        }

        await onSubmit({
            id: recurringExpense.id,
            paymentForm: form,
        });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>Registrar Pago · {recurringExpense.title}</Modal.Header>

            <form onSubmit={handleSubmit} noValidate>
                <Modal.Body>
                    {(recurringExpense.providerName || recurringExpense.clientNumber) && (
                        <div className="card bg-light border-0 mb-3">
                            <div className="card-body py-2 px-3 small">
                                {recurringExpense.providerName && (
                                    <div>
                                        <span className="text-muted">Proveedor: </span>
                                        <strong>{recurringExpense.providerName}</strong>
                                    </div>
                                )}
                                {recurringExpense.clientNumber && (
                                    <div>
                                        <span className="text-muted">N° Cliente / Medidor: </span>
                                        <strong className="user-select-all">{recurringExpense.clientNumber}</strong>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="row g-3">
                        <div className="col-12 col-md-6">
                            <label className="form-label required">Monto real ({recurringExpense.currency})</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                disabled={isSaving}
                                className={`form-control ${error ? "is-invalid" : ""}`}
                                value={form.amount}
                                onChange={(e) => {
                                    setForm((prev) => ({ ...prev, amount: e.target.value }));
                                    setError("");
                                }}
                                autoFocus
                            />
                            {error && <div className="invalid-feedback">{error}</div>}
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label required">Fecha y hora del pago</label>
                            <input type="datetime-local" className="form-control" disabled={isSaving} value={form.paidAt} onChange={(e) => setForm((prev) => ({ ...prev, paidAt: e.target.value }))} />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Comprobante o boleta (PDF o Imagen, máx 5MB)</label>
                            {form.receiptFile ? (
                                <div className="input-group">
                                    <span className="form-control text-truncate small d-flex align-items-center gap-1">
                                        <IconPaperclip size={14} className="text-primary flex-shrink-0" />
                                        <span className="text-truncate">{form.receiptFile.name}</span>
                                    </span>
                                    <button type="button" className="btn btn-outline-danger" disabled={isSaving} onClick={() => setForm((prev) => ({ ...prev, receiptFile: null }))}>
                                        <IconX size={15} />
                                    </button>
                                </div>
                            ) : (
                                <input type="file" accept=".pdf,image/jpeg,image/png,image/webp" className="form-control" disabled={isSaving} onChange={handleFileChange} />
                            )}
                        </div>

                        <div className="col-12">
                            <label className="form-label">Observaciones</label>
                            <input type="text" className="form-control" disabled={isSaving} placeholder="Ej: Consumo 18 m3, recarga bidón 15kg..." value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="success" loading={isSaving} disabled={isSaving}>
                        Confirmar Pago
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
