import { useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { IconPlus, IconBuilding, IconUser, IconEdit, IconTrash } from "@tabler/icons-react";
import { useExpensesDashboard } from "../hooks/useExpensesDashboard";
import { AnnualPerformanceChart } from "../components/AnnualPerformanceChart";
import { MonthlySummarySidebar } from "../components/MonthlySummarySidebar";
import { ExpenseFormModal } from "../components/ExpenseFormModal";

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

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const ExpensesPage = () => {
    useDocumentTitle("Control de Gastos");

    const { userCompanies, hasCompanies, selectedYear, setSelectedYear, selectedMonth, setSelectedMonth, selectedCompanyId, setSelectedCompanyId, expenses, isLoadingExpenses, summary, isLoadingSummary, annualSeries, isLoadingAnnual, createExpense, updateExpense, deleteExpense, isSaving, isDeleting } = useExpensesDashboard();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);
    const [expenseIdToDelete, setExpenseIdToDelete] = useState(null);

    const activeCompany = userCompanies.find((c) => c.id === selectedCompanyId);
    const contextLabel = activeCompany ? activeCompany.name : "Personal";
    const comparisonCompany = activeCompany ?? userCompanies[0];

    const handleOpenCreate = () => {
        setEditingExpense(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (expense) => {
        setEditingExpense(expense);
        setIsModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!expenseIdToDelete) return;
        await deleteExpense(expenseIdToDelete);
        setExpenseIdToDelete(null);
    };

    return (
        <div className="container-fluid pb-4overflow-hidden">
            {/* Cabecera y Filtros de Contexto (mismo patrón limpio de Dashboard) */}
            {/* Cabecera y Filtros de Contexto */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div className="min-w-0">
                    <h2 className="page-title text-black mb-1">Control de Gastos</h2>
                    <div className="text-muted small">Gestión financiera {hasCompanies ? "personal y empresarial" : "personal"}</div>
                </div>

                <div className="d-flex flex-wrap align-items-center justify-content-md-end gap-2 flex-grow-1 flex-md-grow-0">
                    {hasCompanies && (
                        <div className="btn-group flex-wrap flex-grow-1 flex-md-grow-0" role="group" aria-label="Contexto de gastos">
                            <button type="button" className={`btn ${selectedCompanyId === null ? "btn-primary" : "btn-outline-primary"} d-inline-flex align-items-center justify-content-center gap-1`} onClick={() => setSelectedCompanyId(null)}>
                                <IconUser size={16} />
                                <span>Personal</span>
                            </button>
                            {userCompanies.map((company) => (
                                <button key={company.id} type="button" className={`btn ${selectedCompanyId === company.id ? "btn-teal" : "btn-outline-teal"} d-inline-flex align-items-center justify-content-center gap-1`} onClick={() => setSelectedCompanyId(company.id)}>
                                    <IconBuilding size={16} />
                                    <span>{company.name}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Mes y Año juntos al 100% en móvil, compactos en escritorio */}
                    <div className="d-flex align-items-center gap-2 flex-grow-1 flex-md-grow-0">
                        <select className="form-select" value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))} aria-label="Mes">
                            {MONTHS.map((m) => (
                                <option key={m.value} value={m.value}>
                                    {m.label}
                                </option>
                            ))}
                        </select>

                        <select className="form-select" value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} aria-label="Año">
                            {[selectedYear - 1, selectedYear, selectedYear + 1].map((y) => (
                                <option key={y} value={y}>
                                    {y}
                                </option>
                            ))}
                        </select>
                    </div>

                    <Button variant="primary" onClick={handleOpenCreate} className="d-inline-flex align-items-center justify-content-center gap-1 flex-grow-1 flex-md-grow-0 text-nowrap">
                        <IconPlus size={16} />
                        <span>Nuevo Gasto</span>
                    </Button>
                </div>
            </div>

            {/* Layout Principal: Gráfico Anual + Tabla (Izquierda) | Barra Lateral Resumen Mensual (Derecha) */}
            <div className="row g-4">
                <div className="col-12 col-lg-8 min-w-0">
                    <AnnualPerformanceChart data={annualSeries} year={selectedYear} hasCompanies={hasCompanies} companyName={comparisonCompany?.name || "Empresa"} isLoading={isLoadingAnnual} />

                    {/* Listado de Movimientos del Contexto Activo */}
                    <div className="card shadow-sm border-0">
                        <div className="card-header">
                            <h3 className="card-title mb-0">Movimientos ({contextLabel})</h3>
                        </div>

                        <div className="table-responsive">
                            <table className="table table-vcenter card-table">
                                <thead>
                                    <tr>
                                        <th>Fecha</th>
                                        <th>Concepto</th>
                                        <th>Tipo</th>
                                        <th className="text-end">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoadingExpenses ? (
                                        <tr>
                                            <td colSpan="4" className="text-center py-4 text-muted">
                                                Cargando movimientos...
                                            </td>
                                        </tr>
                                    ) : expenses.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="text-center py-4 text-muted">
                                                No hay gastos registrados en este contexto.
                                            </td>
                                        </tr>
                                    ) : (
                                        expenses.map((expense) => (
                                            <tr key={expense.id}>
                                                <td className="text-muted">{expense.expenseDate}</td>
                                                <td>
                                                    <div className="fw-medium">{expense.title}</div>
                                                    {expense.category && <div className="text-muted small">{expense.category.name}</div>}
                                                </td>
                                                <td>{expense.isFixed ? <span className="badge bg-warning-lt text-warning">Gasto Fijo</span> : <span className="badge bg-primary-lt text-primary">Gasto Actual</span>}</td>
                                                <td className="text-end fw-bold">{formatCurrency(expense.total)}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Barra Lateral: Resumen Mensual (Gastos Actuales vs Gastos Fijos) */}
                <div className="col-12 col-lg-4">
                    <MonthlySummarySidebar summary={summary} isLoading={isLoadingSummary} contextLabel={contextLabel} />
                </div>
            </div>

            <ExpenseFormModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingExpense(null);
                }}
                initialData={editingExpense}
                defaultCompanyId={selectedCompanyId}
                companies={userCompanies}
                onSubmit={editingExpense ? updateExpense : createExpense}
                isSaving={isSaving}
            />
            <ConfirmDialog isOpen={Boolean(expenseIdToDelete)} title="Eliminar gasto" message="¿Estás seguro de que deseas eliminar este gasto? Podrás recuperarlo desde la papelera." variant="danger" confirmLabel="Eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setExpenseIdToDelete(null)} />
        </div>
    );
};
