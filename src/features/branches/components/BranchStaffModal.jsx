import { useMemo, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconUserPlus, IconTrash, IconStar } from "@tabler/icons-react";

export const BranchStaffModal = ({ isOpen, onClose, branch = null, companyMembers = [], ownerId = null, onAssignStaff, onRemoveStaff, isProcessing = false }) => {
    const [selectedUserId, setSelectedUserId] = useState("");
    const [isPrimary, setIsPrimary] = useState(false);

    const assignedStaff = branch?.staff ?? [];
    const assignedIds = useMemo(() => new Set(assignedStaff.map((u) => Number(u.id))), [assignedStaff]);

    const availableMembers = useMemo(() => companyMembers.filter((m) => !assignedIds.has(Number(m.id))), [companyMembers, assignedIds]);

    const handleAssign = async (e) => {
        e.preventDefault();
        if (!selectedUserId || !branch?.id) return;

        await onAssignStaff(branch.id, {
            userId: Number(selectedUserId),
            isPrimary,
            isActive: true,
        });

        setSelectedUserId("");
        setIsPrimary(false);
    };

    const handleRemove = async (userId) => {
        if (!branch?.id) return;
        await onRemoveStaff(branch.id, userId);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isProcessing}>
            <Modal.Header>Personal de {branch?.name || "Sucursal"}</Modal.Header>

            <Modal.Body>
                {/* Formulario para asignar colaborador */}
                <form onSubmit={handleAssign} className="card bg-light border-0 mb-4">
                    <div className="card-body">
                        <div className="row g-2 align-items-end">
                            <div className="col-12 col-md-6">
                                <label className="form-label small fw-semibold mb-1">Seleccionar miembro de la empresa</label>
                                <select className="form-select" value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} disabled={isProcessing || availableMembers.length === 0}>
                                    <option value="">{availableMembers.length === 0 ? "Todos los miembros activos ya están asignados" : "-- Elegir colaborador --"}</option>
                                    {availableMembers.map((member) => (
                                        <option key={member.id} value={member.id}>
                                            {member.name} ({member.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-3">
                                <label className="form-check form-switch mb-2 cursor-pointer">
                                    <input type="checkbox" className="form-check-input" checked={isPrimary} onChange={(e) => setIsPrimary(e.target.checked)} disabled={isProcessing || !selectedUserId} />
                                    <span className="form-check-label small">Sede habitual</span>
                                </label>
                            </div>

                            <div className="col-12 col-md-3">
                                <Button type="submit" variant="primary" className="w-100 d-inline-flex align-items-center justify-content-center gap-1" loading={isProcessing} disabled={!selectedUserId}>
                                    <IconUserPlus size={16} />
                                    <span>Asignar</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>

                {/* Listado de personal asignado */}
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <h4 className="mb-0">Equipo asignado ({assignedStaff.length})</h4>
                </div>

                {assignedStaff.length === 0 ? (
                    <div className="text-center text-muted py-4 border rounded">Esta sucursal aún no tiene colaboradores asignados.</div>
                ) : (
                    <div className="table-responsive border rounded">
                        <table className="table table-vcenter card-table mb-0">
                            <thead>
                                <tr>
                                    <th>Colaborador</th>
                                    <th>Asignación</th>
                                    <th className="text-end">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assignedStaff.map((person) => {
                                    const isProtectedOwner = branch?.isMain && Number(person.id) === Number(ownerId);

                                    return (
                                        <tr key={person.id}>
                                            <td>
                                                <div className="fw-medium">{person.name}</div>
                                                <div className="text-muted small">{person.email}</div>
                                            </td>
                                            <td>
                                                {person.isPrimary ? (
                                                    <span className="badge bg-amber-lt text-amber d-inline-flex align-items-center gap-1">
                                                        <IconStar size={12} />
                                                        <span>Sede habitual</span>
                                                    </span>
                                                ) : (
                                                    <span className="badge bg-azure-lt">Apoyo / Asignado</span>
                                                )}
                                            </td>
                                            <td className="text-end">
                                                {!isProtectedOwner && (
                                                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleRemove(person.id)} disabled={isProcessing} title="Desvincular de esta sucursal">
                                                        <IconTrash size={14} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </Modal.Body>

            <Modal.Footer className="justify-content-end">
                <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isProcessing}>
                    Cerrar
                </Button>
            </Modal.Footer>
        </Modal>
    );
};
