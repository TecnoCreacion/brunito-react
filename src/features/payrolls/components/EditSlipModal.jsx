import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";

export const EditSlipModal = ({ isOpen, onClose, slip = null, onSubmit, isSaving = false }) => {
    const [formData, setFormData] = useState({
        workedDays: 30,
        absentDays: 0,
        overtimeHours50: 0,
        taxableBonuses: 0,
        otherNonTaxable: 0,
        salaryAdvances: 0,
        otherDeductions: 0,
    });

    useEffect(() => {
        if (!isOpen || !slip) return;
        setFormData({
            workedDays: slip.workedDays ?? 30,
            absentDays: slip.absentDays ?? 0,
            overtimeHours50: slip.overtimeHours50 ?? 0,
            taxableBonuses: slip.taxableBonuses ?? 0,
            otherNonTaxable: slip.otherNonTaxable ?? 0,
            salaryAdvances: slip.salaryAdvances ?? 0,
            otherDeductions: slip.otherDeductions ?? 0,
        });
    }, [isOpen, slip]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await onSubmit(formData);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>Ajustar Liquidación: {slip?.employee?.full_name || "Trabajador"}</Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-6">
                            <label className="form-label">Días Trabajados (Base 30)</label>
                            <input type="number" min="0" max="30" className="form-control" value={formData.workedDays} onChange={(e) => setFormData({ ...formData, workedDays: Number(e.target.value) })} required />
                        </div>

                        <div className="col-6">
                            <label className="form-label">Horas Extras (50%)</label>
                            <input type="number" step="0.5" min="0" className="form-control" value={formData.overtimeHours50} onChange={(e) => setFormData({ ...formData, overtimeHours50: Number(e.target.value) })} />
                        </div>

                        <div className="col-6">
                            <label className="form-label">Bonos / Comisiones Imponibles</label>
                            <input type="number" min="0" className="form-control" value={formData.taxableBonuses} onChange={(e) => setFormData({ ...formData, taxableBonuses: Number(e.target.value) })} />
                        </div>

                        <div className="col-6">
                            <label className="form-label">Viáticos / Otros No Imponibles</label>
                            <input type="number" min="0" className="form-control" value={formData.otherNonTaxable} onChange={(e) => setFormData({ ...formData, otherNonTaxable: Number(e.target.value) })} />
                        </div>

                        <div className="col-6">
                            <label className="form-label">Anticipos de Sueldo</label>
                            <input type="number" min="0" className="form-control" value={formData.salaryAdvances} onChange={(e) => setFormData({ ...formData, salaryAdvances: Number(e.target.value) })} />
                        </div>

                        <div className="col-6">
                            <label className="form-label">Otros Descuentos</label>
                            <input type="number" min="0" className="form-control" value={formData.otherDeductions} onChange={(e) => setFormData({ ...formData, otherDeductions: Number(e.target.value) })} />
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer>
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        Recalcular Liquidación
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
