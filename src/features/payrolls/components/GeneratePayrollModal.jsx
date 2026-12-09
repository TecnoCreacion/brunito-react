import { useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";

const MONTHS = [
    { value: 1, label: "Enero" },
    { value: 2, label: "Febrero" },
    { value: 3, label: "Marzo" },
    { value: 4, label: "Abril" },
    { value: 5, label: "Mayo" },
    { value: 6, label: "Junio" },
    { value: 7, label: "Julio" },
    { value: 8, label: "Agosto" },
    { value: 9, label: "Septiembre" },
    { value: 10, label: "Octubre" },
    { value: 11, label: "Noviembre" },
    { value: 12, label: "Diciembre" },
];

export const GeneratePayrollModal = ({ isOpen, onClose, onSubmit, isSaving = false }) => {
    const now = new Date();
    const [formData, setFormData] = useState({
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        ufValue: "38500",
        utmValue: "67500",
        minimumWage: "529000",
        notes: "",
    });
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const created = await onSubmit(formData);
            onClose(created);
        } catch (err) {
            setError(err?.response?.data?.message || "No se pudo generar la nómina mensual.");
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={() => onClose(null)} size="md" disableClose={isSaving}>
            <Modal.Header>Generar Remuneraciones Mensuales</Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    {error && <div className="alert alert-danger py-2 small">{error}</div>}

                    <div className="row g-3">
                        <div className="col-6">
                            <label className="form-label required">Mes</label>
                            <select className="form-select" value={formData.month} onChange={(e) => setFormData({ ...formData, month: Number(e.target.value) })}>
                                {MONTHS.map((m) => (
                                    <option key={m.value} value={m.value}>
                                        {m.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-6">
                            <label className="form-label required">Año</label>
                            <input type="number" className="form-control" value={formData.year} onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })} required />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label required">Valor UF (CLP)</label>
                            <input type="number" step="0.01" className="form-control" value={formData.ufValue} onChange={(e) => setFormData({ ...formData, ufValue: e.target.value })} required />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label required">Valor UTM (CLP)</label>
                            <input type="number" step="0.01" className="form-control" value={formData.utmValue} onChange={(e) => setFormData({ ...formData, utmValue: e.target.value })} required />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label required">Sueldo Mínimo (IMM)</label>
                            <input type="number" step="1" className="form-control" value={formData.minimumWage} onChange={(e) => setFormData({ ...formData, minimumWage: e.target.value })} required />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Observaciones del cierre</label>
                            <textarea className="form-control" rows="2" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer>
                    <Button type="button" variant="outline-secondary" onClick={() => onClose(null)} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        Calcular Nómina
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
