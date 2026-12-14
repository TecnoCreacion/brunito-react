import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconCash, IconRepeat, IconBuilding, IconCheck } from "@tabler/icons-react";
import { INCOME_KINDS, INCOME_DOCUMENT_TYPES } from "../constants/incomeConstants";

const getCurrentTime = () => new Date().toTimeString().slice(0, 5);
const getTodayDate = () => new Date().toISOString().split("T")[0];

export const IncomeFormModal = ({ isOpen, onClose, initialData = null, defaultCompanyId = null, companies = [], onSubmit, isSaving = false }) => {
    const hasCompanies = Array.isArray(companies) && companies.length > 0;
    const isEditing = Boolean(initialData?.id);

    const [formData, setFormData] = useState({
        company_id: defaultCompanyId ?? "",
        income_kind: defaultCompanyId ? "sales" : "salary",
        title: "",
        amount: "",
        taxes: 0,
        income_date: getTodayDate(),
        income_time: getCurrentTime(),
        is_recurring: false,
        recurrence_day: "",
        document_type: "none",
        document_number: "",
        status: "received",
        description: "",
    });

    useEffect(() => {
        if (!isOpen) return;

        if (initialData) {
            setFormData({
                company_id: initialData.companyId ?? "",
                income_kind: initialData.incomeKind || "other",
                title: initialData.title || "",
                amount: initialData.amount || "",
                taxes: initialData.taxes ?? 0,
                income_date: initialData.incomeDate || getTodayDate(),
                income_time: initialData.incomeTime || "",
                is_recurring: Boolean(initialData.isRecurring),
                recurrence_day: initialData.recurrenceDay ?? "",
                document_type: initialData.documentType || "none",
                document_number: initialData.documentNumber || "",
                status: initialData.status || "received",
                description: initialData.description || "",
            });
        } else {
            setFormData({
                company_id: defaultCompanyId ?? "",
                income_kind: defaultCompanyId ? "sales" : "salary",
                title: "",
                amount: "",
                taxes: 0,
                income_date: getTodayDate(),
                income_time: getCurrentTime(),
                is_recurring: false,
                recurrence_day: "",
                document_type: "none",
                document_number: "",
                status: "received",
                description: "",
            });
        }
    }, [isOpen, initialData, defaultCompanyId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
            company_id: formData.company_id ? Number(formData.company_id) : null,
            amount: Number(formData.amount),
            taxes: Number(formData.taxes || 0),
            income_time: formData.income_time || null,
            recurrence_day: formData.is_recurring && formData.recurrence_day ? Number(formData.recurrence_day) : null,
        };

        if (isEditing) {
            await onSubmit({ id: initialData.id, data: payload });
        } else {
            await onSubmit(payload);
        }
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>
                <div className="d-flex align-items-center gap-2">
                    <IconCash size={20} className="text-success" />
                    <span>{isEditing ? "Editar Ingreso" : "Registrar Nuevo Ingreso"}</span>
                </div>
            </Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="row g-3">
                        {hasCompanies && (
                            <div className="col-12">
                                <label className="form-label d-flex align-items-center gap-1">
                                    <IconBuilding size={15} className="text-muted" />
                                    <span>Contexto del Ingreso</span>
                                </label>
                                <select
                                    className="form-select"
                                    value={formData.company_id}
                                    disabled={isSaving}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setFormData({
                                            ...formData,
                                            company_id: val,
                                            income_kind: val ? "sales" : "salary",
                                        });
                                    }}
                                >
                                    <option value="">Personal</option>
                                    {companies.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            Empresa: {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="col-12 col-sm-7">
                            <label className="form-label required">Concepto / Título</label>
                            <input type="text" className="form-control" placeholder="Ej: Sueldo mensual, Venta factura #104..." value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} disabled={isSaving} required />
                        </div>

                        <div className="col-12 col-sm-5">
                            <label className="form-label">Categoría de Ingreso</label>
                            <select className="form-select" value={formData.income_kind} onChange={(e) => setFormData({ ...formData, income_kind: e.target.value })} disabled={isSaving}>
                                {INCOME_KINDS.map((k) => (
                                    <option key={k.value} value={k.value}>
                                        {k.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-6">
                            <label className="form-label required">Monto Neto (CLP)</label>
                            <input type="number" step="1" min="1" className="form-control" placeholder="0" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} disabled={isSaving} required />
                        </div>

                        <div className="col-6">
                            <label className="form-label">Impuestos / IVA (Opcional)</label>
                            <input type="number" step="1" min="0" className="form-control" placeholder="0" value={formData.taxes} onChange={(e) => setFormData({ ...formData, taxes: e.target.value })} disabled={isSaving} />
                        </div>

                        <div className="col-6 col-sm-4">
                            <label className="form-label required">Fecha</label>
                            <input type="date" className="form-control" value={formData.income_date} onChange={(e) => setFormData({ ...formData, income_date: e.target.value })} disabled={isSaving} required />
                        </div>

                        <div className="col-6 col-sm-4">
                            <label className="form-label">Hora</label>
                            <input type="time" className="form-control" value={formData.income_time} onChange={(e) => setFormData({ ...formData, income_time: e.target.value })} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-sm-4">
                            <label className="form-label">Estado</label>
                            <select className="form-select" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} disabled={isSaving}>
                                <option value="received">Recibido</option>
                                <option value="pending">Por Cobrar</option>
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-check form-switch mb-0 cursor-pointer">
                                <input className="form-check-input" type="checkbox" checked={formData.is_recurring} onChange={(e) => setFormData({ ...formData, is_recurring: e.target.checked })} disabled={isSaving} />
                                <span className="form-check-label d-inline-flex align-items-center gap-1">
                                    <IconRepeat size={15} className="text-success" />
                                    <span>Ingreso fijo o recurrente mensual (sueldo, arriendo, iguala)</span>
                                </span>
                            </label>
                        </div>

                        <div className="col-6">
                            <label className="form-label">Documento Respaldo</label>
                            <select className="form-select" value={formData.document_type} onChange={(e) => setFormData({ ...formData, document_type: e.target.value })} disabled={isSaving}>
                                {INCOME_DOCUMENT_TYPES.map((d) => (
                                    <option key={d.value} value={d.value}>
                                        {d.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-6">
                            <label className="form-label">N° Documento</label>
                            <input type="text" className="form-control" placeholder={formData.document_type === "none" ? "No aplica" : "Opcional"} value={formData.document_number} onChange={(e) => setFormData({ ...formData, document_number: e.target.value })} disabled={isSaving || formData.document_type === "none"} />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Notas</label>
                            <textarea className="form-control" rows="2" placeholder="Observaciones adicionales..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} disabled={isSaving} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="bg-light">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="success" loading={isSaving}>
                        {!isSaving && <IconCheck size={16} className="me-1" />}
                        {isEditing ? "Guardar Cambios" : "Registrar Ingreso"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
