import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { INITIAL_EMPLOYEE_FORM } from "../models/employeeModel";
import { AFP_OPTIONS, BANK_ACCOUNT_TYPES, CONTRACT_TYPES, EMPLOYEE_STATUS_OPTIONS, FAMILY_TRANCHES, GRATIFICATION_TYPES, ISAPRE_OPTIONS, TERMINATION_REASONS_CHILE } from "../constants/employeeConstants";

export const EmployeeFormModal = ({ isOpen, onClose, initialData = null, branches = [], positions = [], companyUsers = [], onSubmit, isSaving = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [activeTab, setActiveTab] = useState("personal");
    const [formData, setFormData] = useState(INITIAL_EMPLOYEE_FORM);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isOpen) return;
        setActiveTab("personal");
        setErrors({});

        if (initialData) {
            setFormData({
                branchId: initialData.branchId ? String(initialData.branchId) : "",
                companyPositionId: initialData.companyPositionId ? String(initialData.companyPositionId) : "",
                userId: initialData.userId ? String(initialData.userId) : "",
                rut: initialData.rut ?? "",
                firstName: initialData.firstName ?? "",
                lastName: initialData.lastName ?? "",
                birthDate: initialData.birthDate ?? "",
                email: initialData.email ?? "",
                phone: initialData.phone ?? "",
                address: initialData.address ?? "",
                nationality: initialData.nationality ?? "Chilena",
                hireDate: initialData.hireDate ?? new Date().toISOString().slice(0, 10),
                terminationDate: initialData.terminationDate ?? "",
                terminationReason: initialData.terminationReason ?? "",
                contractType: initialData.contractType ?? "indefinite",
                contractEndDate: initialData.contractEndDate ?? "",
                weeklyHours: initialData.weeklyHours ?? 42,
                status: initialData.status ?? "active",
                baseSalary: String(initialData.baseSalary ?? ""),
                gratificationType: initialData.gratificationType ?? "art_50_monthly",
                transportationAllowance: String(initialData.transportationAllowance ?? "0"),
                mealAllowance: String(initialData.mealAllowance ?? "0"),
                afpCode: initialData.afpCode ?? "modelo",
                healthSystem: initialData.healthSystem ?? "fonasa",
                isapreName: initialData.isapreName ?? "",
                isaprePlanUf: String(initialData.isaprePlanUf ?? "0"),
                afcEnrolled: Boolean(initialData.afcEnrolled ?? true),
                familyAllowanceTranche: initialData.familyAllowanceTranche ?? "none",
                familyDependentsCount: String(initialData.familyDependentsCount ?? "0"),
                bankName: initialData.bankName ?? "",
                bankAccountType: initialData.bankAccountType ?? "",
                bankAccountNumber: initialData.bankAccountNumber ?? "",
                notes: initialData.notes ?? "",
            });
        } else {
            const defaultBranch = branches.find((b) => b.isMain) || branches[0];
            setFormData({
                ...INITIAL_EMPLOYEE_FORM,
                branchId: defaultBranch?.id ? String(defaultBranch.id) : "",
                hireDate: new Date().toISOString().slice(0, 10),
            });
        }
    }, [isOpen, initialData, branches]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const getFieldError = (key) => {
        const err = errors?.[key];
        return Array.isArray(err) ? err[0] : err || null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            if (err?.response?.status === 422) {
                const validationErrors = err.response.data?.errors || {};
                setErrors(validationErrors);
                if (validationErrors.hire_date || validationErrors.base_salary || validationErrors.contract_end_date) {
                    setActiveTab("contract");
                } else if (validationErrors.afp_code || validationErrors.isapre_name || validationErrors.isapre_plan_uf) {
                    setActiveTab("prevision");
                } else {
                    setActiveTab("personal");
                }
            } else {
                setErrors({ general: err?.response?.data?.message || "No se pudo guardar la ficha del trabajador." });
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" disableClose={isSaving}>
            <Modal.Header>{isEditing ? `Editar Trabajador: ${initialData.fullName}` : "Nuevo Trabajador"}</Modal.Header>

            <form onSubmit={handleSubmit}>
                <Modal.Body>
                    {errors.general && <div className="alert alert-danger py-2 small">{errors.general}</div>}

                    <ul className="nav nav-tabs mb-3">
                        <li className="nav-item">
                            <button type="button" className={`nav-link ${activeTab === "personal" ? "active" : ""}`} onClick={() => setActiveTab("personal")}>
                                1. Identificación y Puesto
                            </button>
                        </li>
                        <li className="nav-item">
                            <button type="button" className={`nav-link ${activeTab === "contract" ? "active" : ""}`} onClick={() => setActiveTab("contract")}>
                                2. Contrato e Inicio Período
                            </button>
                        </li>
                        <li className="nav-item">
                            <button type="button" className={`nav-link ${activeTab === "prevision" ? "active" : ""}`} onClick={() => setActiveTab("prevision")}>
                                3. Previsión, Salud y Banco
                            </button>
                        </li>
                    </ul>

                    {/* TAB 1: IDENTIFICACIÓN */}
                    {activeTab === "personal" && (
                        <div className="row g-3">
                            <div className="col-12 col-md-4">
                                <label className="form-label required">RUT (Chile)</label>
                                <input type="text" className={`form-control ${getFieldError("rut") ? "is-invalid" : ""}`} placeholder="12.345.678-9" value={formData.rut} onChange={(e) => handleChange("rut", e.target.value)} required />
                                {getFieldError("rut") && <div className="invalid-feedback">{getFieldError("rut")}</div>}
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label required">Nombres</label>
                                <input type="text" className={`form-control ${getFieldError("first_name") ? "is-invalid" : ""}`} value={formData.firstName} onChange={(e) => handleChange("firstName", e.target.value)} required />
                                {getFieldError("first_name") && <div className="invalid-feedback">{getFieldError("first_name")}</div>}
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label required">Apellidos</label>
                                <input type="text" className={`form-control ${getFieldError("last_name") ? "is-invalid" : ""}`} value={formData.lastName} onChange={(e) => handleChange("lastName", e.target.value)} required />
                                {getFieldError("last_name") && <div className="invalid-feedback">{getFieldError("last_name")}</div>}
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Fecha Nacimiento</label>
                                <input type="date" className="form-control" value={formData.birthDate} onChange={(e) => handleChange("birthDate", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Correo Electrónico</label>
                                <input type="email" className="form-control" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Teléfono</label>
                                <input type="text" className="form-control" placeholder="+56 9 ..." value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-8">
                                <label className="form-label">Domicilio</label>
                                <input type="text" className="form-control" value={formData.address} onChange={(e) => handleChange("address", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Nacionalidad</label>
                                <input type="text" className="form-control" value={formData.nationality} onChange={(e) => handleChange("nationality", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Sucursal Asignada</label>
                                <select className="form-select" value={formData.branchId} onChange={(e) => handleChange("branchId", e.target.value)}>
                                    <option value="">-- Sin sucursal fija --</option>
                                    {branches.map((b) => (
                                        <option key={b.id} value={b.id}>
                                            {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Cargo en la Empresa</label>
                                <select className="form-select" value={formData.companyPositionId} onChange={(e) => handleChange("companyPositionId", e.target.value)}>
                                    <option value="">-- Sin cargo asignado --</option>
                                    {positions.map((pos) => (
                                        <option key={pos.id} value={pos.id}>
                                            {pos.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Usuario BrunOS (Opcional)</label>
                                <select className="form-select" value={formData.userId} onChange={(e) => handleChange("userId", e.target.value)}>
                                    <option value="">Sin acceso al sistema</option>
                                    {companyUsers.map((u) => (
                                        <option key={u.id} value={u.id}>
                                            {u.name} ({u.email})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: CONTRATO E INICIO DE PERÍODO LABORAL */}
                    {activeTab === "contract" && (
                        <div className="row g-3">
                            <div className="col-12 col-md-4">
                                <label className="form-label required">Inicio Período Laboral</label>
                                <input type="date" className={`form-control ${getFieldError("hire_date") ? "is-invalid" : ""}`} value={formData.hireDate} onChange={(e) => handleChange("hireDate", e.target.value)} required />
                                {getFieldError("hire_date") && <div className="invalid-feedback">{getFieldError("hire_date")}</div>}
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label required">Tipo de Contrato</label>
                                <select className="form-select" value={formData.contractType} onChange={(e) => handleChange("contractType", e.target.value)}>
                                    {CONTRACT_TYPES.map((c) => (
                                        <option key={c.value} value={c.value}>
                                            {c.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Jornada Semanal (Horas)</label>
                                <input type="number" min="1" max="44" className={`form-control ${getFieldError("weekly_hours") ? "is-invalid" : ""}`} value={formData.weeklyHours} onChange={(e) => handleChange("weeklyHours", e.target.value)} required />
                                <small className="text-muted">Ley 40 Horas (máx. 42-44 hrs)</small>
                            </div>

                            {formData.contractType === "fixed_term" && (
                                <div className="col-12 col-md-6">
                                    <label className="form-label required">Fecha Vencimiento Plazo Fijo</label>
                                    <input type="date" className={`form-control ${getFieldError("contract_end_date") ? "is-invalid" : ""}`} value={formData.contractEndDate} onChange={(e) => handleChange("contractEndDate", e.target.value)} required />
                                    {getFieldError("contract_end_date") && <div className="invalid-feedback">{getFieldError("contract_end_date")}</div>}
                                </div>
                            )}

                            <div className="col-12 col-md-6">
                                <label className="form-label">Estado Laboral</label>
                                <select className="form-select" value={formData.status} onChange={(e) => handleChange("status", e.target.value)}>
                                    {EMPLOYEE_STATUS_OPTIONS.map((st) => (
                                        <option key={st.value} value={st.value}>
                                            {st.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {formData.status === "terminated" && (
                                <>
                                    <div className="col-12 col-md-4">
                                        <label className="form-label required">Fecha Término Contrato</label>
                                        <input type="date" className={`form-control ${getFieldError("termination_date") ? "is-invalid" : ""}`} value={formData.terminationDate} onChange={(e) => handleChange("terminationDate", e.target.value)} required />
                                    </div>
                                    <div className="col-12 col-md-8">
                                        <label className="form-label required">Causal Legal (Código del Trabajo)</label>
                                        <select className="form-select" value={formData.terminationReason} onChange={(e) => handleChange("terminationReason", e.target.value)} required>
                                            <option value="">-- Seleccionar causal --</option>
                                            {TERMINATION_REASONS_CHILE.map((reason) => (
                                                <option key={reason} value={reason}>
                                                    {reason}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </>
                            )}

                            <hr className="my-2" />

                            <div className="col-12 col-md-6">
                                <label className="form-label required">Sueldo Base Pactado (CLP)</label>
                                <input type="number" min="0" step="1" className={`form-control ${getFieldError("base_salary") ? "is-invalid" : ""}`} placeholder="Ej: 529000" value={formData.baseSalary} onChange={(e) => handleChange("baseSalary", e.target.value)} required />
                                {getFieldError("base_salary") && <div className="invalid-feedback">{getFieldError("base_salary")}</div>}
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label required">Gratificación Legal</label>
                                <select className="form-select" value={formData.gratificationType} onChange={(e) => handleChange("gratificationType", e.target.value)}>
                                    {GRATIFICATION_TYPES.map((g) => (
                                        <option key={g.value} value={g.value}>
                                            {g.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">Asignación Movilización (No Imponible)</label>
                                <input type="number" min="0" className="form-control" value={formData.transportationAllowance} onChange={(e) => handleChange("transportationAllowance", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">Asignación Colación (No Imponible)</label>
                                <input type="number" min="0" className="form-control" value={formData.mealAllowance} onChange={(e) => handleChange("mealAllowance", e.target.value)} />
                            </div>
                        </div>
                    )}

                    {/* TAB 3: PREVISIÓN, SALUD Y BANCO */}
                    {activeTab === "prevision" && (
                        <div className="row g-3">
                            <div className="col-12 col-md-6">
                                <label className="form-label required">AFP</label>
                                <select className="form-select" value={formData.afpCode} onChange={(e) => handleChange("afpCode", e.target.value)}>
                                    {AFP_OPTIONS.map((a) => (
                                        <option key={a.value} value={a.value}>
                                            {a.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label required">Sistema de Salud</label>
                                <select className="form-select" value={formData.healthSystem} onChange={(e) => handleChange("healthSystem", e.target.value)}>
                                    <option value="fonasa">FONASA (7% Legal)</option>
                                    <option value="isapre">ISAPRE (Plan en UF)</option>
                                </select>
                            </div>

                            {formData.healthSystem === "isapre" && (
                                <>
                                    <div className="col-12 col-md-6">
                                        <label className="form-label required">Nombre Isapre</label>
                                        <select className="form-select" value={formData.isapreName} onChange={(e) => handleChange("isapreName", e.target.value)} required>
                                            <option value="">-- Seleccionar Isapre --</option>
                                            {ISAPRE_OPTIONS.map((isp) => (
                                                <option key={isp} value={isp}>
                                                    {isp}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <label className="form-label required">Valor Plan Pactado (UF)</label>
                                        <input type="number" step="0.0001" min="0" className="form-control" placeholder="Ej: 2.8500" value={formData.isaprePlanUf} onChange={(e) => handleChange("isaprePlanUf", e.target.value)} required />
                                    </div>
                                </>
                            )}

                            <div className="col-12 col-md-6">
                                <label className="form-label">Tramo Asignación Familiar (DFL 150)</label>
                                <select className="form-select" value={formData.familyAllowanceTranche} onChange={(e) => handleChange("familyAllowanceTranche", e.target.value)}>
                                    {FAMILY_TRANCHES.map((t) => (
                                        <option key={t.value} value={t.value}>
                                            {t.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-6">
                                <label className="form-label">N° Cargas Familiares Acreditadas</label>
                                <input type="number" min="0" max="20" className="form-control" disabled={formData.familyAllowanceTranche === "none"} value={formData.familyDependentsCount} onChange={(e) => handleChange("familyDependentsCount", e.target.value)} />
                            </div>

                            <div className="col-12">
                                <label className="form-check form-switch">
                                    <input type="checkbox" className="form-check-input" checked={formData.afcEnrolled} onChange={(e) => handleChange("afcEnrolled", e.target.checked)} />
                                    <span className="form-check-label">Cotiza Seguro de Cesantía (AFC: 0,6% trabajador indefinido / 2,4% o 3,0% empleador)</span>
                                </label>
                            </div>

                            <hr className="my-2" />

                            <div className="col-12 col-md-4">
                                <label className="form-label">Banco Destino</label>
                                <input type="text" className="form-control" placeholder="Ej: BancoEstado" value={formData.bankName} onChange={(e) => handleChange("bankName", e.target.value)} />
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Tipo de Cuenta</label>
                                <select className="form-select" value={formData.bankAccountType} onChange={(e) => handleChange("bankAccountType", e.target.value)}>
                                    <option value="">-- Seleccionar --</option>
                                    {BANK_ACCOUNT_TYPES.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-12 col-md-4">
                                <label className="form-label">Número de Cuenta</label>
                                <input type="text" className="form-control" value={formData.bankAccountNumber} onChange={(e) => handleChange("bankAccountNumber", e.target.value)} />
                            </div>
                        </div>
                    )}
                </Modal.Body>

                <Modal.Footer>
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        {isEditing ? "Guardar Cambios" : "Registrar Trabajador"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
