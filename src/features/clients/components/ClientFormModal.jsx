import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { INITIAL_CLIENT_FORM } from "../models/clientModel";
import { CLIENT_STATUS_OPTIONS } from "../constants/clientConstants";

export const ClientFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [form, setForm] = useState(INITIAL_CLIENT_FORM);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;
        setError("");

        if (initialData) {
            setForm({
                country: initialData.country || "Chile",
                identifier: initialData.identifier || "",
                name: initialData.name || "",
                contactPerson: initialData.contactPerson || "",
                email: initialData.email || "",
                phone: initialData.phone || "",
                address: initialData.address || "",
                notes: initialData.notes || "",
                status: Boolean(initialData.status ?? true),
            });
        } else {
            setForm(INITIAL_CLIENT_FORM);
        }
    }, [isOpen, initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name.trim()) {
            setError("El nombre o razón social del cliente es obligatorio.");
            return;
        }

        try {
            setError("");
            await onSubmit(form);
            onClose();
        } catch (err) {
            setError(err?.response?.data?.message || "No se pudo guardar el cliente.");
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" title={isEditing ? "Editar Cliente" : "Nuevo Cliente"} disableClose={isSaving}>
            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    {error && (
                        <div className="alert alert-danger py-2 mb-3" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="row g-3">
                        <div className="col-12 col-md-8">
                            <label className="form-label required">Nombre / Razón Social</label>
                            <input type="text" className="form-control" placeholder="Ej: Juan Pérez o Constructora Norte SpA" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} disabled={isSaving} required />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">RUT / DNI</label>
                            <input type="text" className="form-control" placeholder="12.345.678-9" value={form.identifier} onChange={(e) => setForm((p) => ({ ...p, identifier: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Persona de contacto</label>
                            <input type="text" className="form-control" value={form.contactPerson} onChange={(e) => setForm((p) => ({ ...p, contactPerson: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Teléfono</label>
                            <input type="text" className="form-control" placeholder="+56 9 1234 5678" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Correo electrónico</label>
                            <input type="email" className="form-control" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Estado</label>
                            <select className="form-select" value={String(form.status)} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value === "true" }))} disabled={isSaving}>
                                {CLIENT_STATUS_OPTIONS.map((opt) => (
                                    <option key={String(opt.value)} value={String(opt.value)}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label">Dirección</label>
                            <input type="text" className="form-control" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Notas / Observaciones</label>
                            <textarea className="form-control" rows={2} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} disabled={isSaving} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" disabled={isSaving}>
                        {isSaving ? "Guardando..." : isEditing ? "Actualizar Cliente" : "Guardar Cliente"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
