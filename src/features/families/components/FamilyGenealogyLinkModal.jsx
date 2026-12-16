import { useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconHeart, IconGitFork } from "@tabler/icons-react";

export const FamilyGenealogyLinkModal = ({ isOpen, onClose, members = [], unions = [], onCreateUnion, onCreateFiliation, isSaving = false }) => {
    const [mode, setMode] = useState("union"); // 'union' | 'filiation'
    const [unionForm, setUnionForm] = useState({
        partner_a_id: "",
        partner_b_id: "",
        union_type: "marriage",
        start_date: "",
    });
    const [filiationForm, setFiliationForm] = useState({
        union_id: "",
        parent_member_id: "",
        child_member_id: "",
        filiation_type: "biological",
    });

    const memberMap = Object.fromEntries(members.map((m) => [String(m.id), m]));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (mode === "union") {
            if (!unionForm.partner_a_id || !unionForm.partner_b_id) return;
            await onCreateUnion(unionForm);
        } else {
            if (!filiationForm.child_member_id) return;
            await onCreateFiliation({
                union_id: filiationForm.union_id || null,
                parent_member_ids: filiationForm.parent_member_id ? [filiationForm.parent_member_id] : [],
                child_member_id: filiationForm.child_member_id,
                filiation_type: filiationForm.filiation_type,
            });
        }
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md" disableClose={isSaving}>
            <Modal.Header>Vincular Relaciones Genealógicas</Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="btn-group w-100 mb-3" role="group">
                        <button type="button" className={`btn ${mode === "union" ? "btn-teal" : "btn-outline-teal"} d-inline-flex align-items-center justify-content-center gap-1`} onClick={() => setMode("union")}>
                            <IconHeart size={16} />
                            <span>Vincular Pareja / Unión</span>
                        </button>
                        <button type="button" className={`btn ${mode === "filiation" ? "btn-primary" : "btn-outline-primary"} d-inline-flex align-items-center justify-content-center gap-1`} onClick={() => setMode("filiation")}>
                            <IconGitFork size={16} />
                            <span>Vincular Hijo/a a Padres</span>
                        </button>
                    </div>

                    {mode === "union" ? (
                        <div className="row g-3">
                            <div className="col-12 col-md-6">
                                <label className="form-label required">Integrante 1</label>
                                <select className="form-select" value={unionForm.partner_a_id} onChange={(e) => setUnionForm((p) => ({ ...p, partner_a_id: e.target.value }))} required>
                                    <option value="">Seleccionar...</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label required">Integrante 2</label>
                                <select className="form-select" value={unionForm.partner_b_id} onChange={(e) => setUnionForm((p) => ({ ...p, partner_b_id: e.target.value }))} required>
                                    <option value="">Seleccionar...</option>
                                    {members
                                        .filter((m) => String(m.id) !== String(unionForm.partner_a_id))
                                        .map((m) => (
                                            <option key={m.id} value={m.id}>
                                                {m.name}
                                            </option>
                                        ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">Tipo de vínculo</label>
                                <select className="form-select" value={unionForm.union_type} onChange={(e) => setUnionForm((p) => ({ ...p, union_type: e.target.value }))}>
                                    <option value="marriage">Matrimonio</option>
                                    <option value="partnership">Pareja / Convivencia</option>
                                    <option value="separated">Separados (Ex-pareja)</option>
                                    <option value="divorced">Divorciados (Ex-pareja)</option>
                                </select>
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">Fecha inicio (Opcional)</label>
                                <input type="date" className="form-control" value={unionForm.start_date} onChange={(e) => setUnionForm((p) => ({ ...p, start_date: e.target.value }))} />
                            </div>
                        </div>
                    ) : (
                        <div className="row g-3">
                            {unions.length > 0 && (
                                <div className="col-12">
                                    <label className="form-label">Pareja / Unión de origen (Recomendado)</label>
                                    <select
                                        className="form-select"
                                        value={filiationForm.union_id}
                                        onChange={(e) =>
                                            setFiliationForm((p) => ({
                                                ...p,
                                                union_id: e.target.value,
                                                parent_member_id: e.target.value ? "" : p.parent_member_id,
                                            }))
                                        }
                                    >
                                        <option value="">-- Seleccionar pareja (vincula ambos padres) --</option>
                                        {unions.map((u) => {
                                            const a = memberMap[String(u.partner_a_id ?? u.partnerAId)]?.name || "?";
                                            const b = memberMap[String(u.partner_b_id ?? u.partnerBId)]?.name || "?";
                                            return (
                                                <option key={u.id} value={u.id}>
                                                    {a} & {b}
                                                </option>
                                            );
                                        })}
                                    </select>
                                </div>
                            )}

                            {!filiationForm.union_id && (
                                <div className="col-12">
                                    <label className="form-label required">Padre o Madre individual</label>
                                    <select className="form-select" value={filiationForm.parent_member_id} onChange={(e) => setFiliationForm((p) => ({ ...p, parent_member_id: e.target.value }))} required={!filiationForm.union_id}>
                                        <option value="">Seleccionar progenitor...</option>
                                        {members.map((m) => (
                                            <option key={m.id} value={m.id}>
                                                {m.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="col-12 col-md-7">
                                <label className="form-label required">Hijo / Hija</label>
                                <select className="form-select" value={filiationForm.child_member_id} onChange={(e) => setFiliationForm((p) => ({ ...p, child_member_id: e.target.value }))} required>
                                    <option value="">Seleccionar hijo/a...</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-5">
                                <label className="form-label">Tipo filiación</label>
                                <select className="form-select" value={filiationForm.filiation_type} onChange={(e) => setFiliationForm((p) => ({ ...p, filiation_type: e.target.value }))}>
                                    <option value="biological">Biológico/a</option>
                                    <option value="adoptive">Adoptivo/a</option>
                                    <option value="step">Hijastro/a</option>
                                </select>
                            </div>
                        </div>
                    )}
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="teal" loading={isSaving}>
                        Guardar Vínculo
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
