import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { IconPlus, IconBuilding, IconUser, IconEdit, IconTrash, IconArrowUpRight, IconArrowDownRight } from "@tabler/icons-react";
import { IncomeFormModal } from "@/features/incomes";
import { FINANCE_MONTHS } from "../constants/expenseConstants";
import { useExpensesDashboard } from "../hooks/useExpensesDashboard";
import { AnnualPerformanceChart } from "../components/AnnualPerformanceChart";
import { MonthlySummarySidebar } from "../components/MonthlySummarySidebar";
import { ExpenseFormModal } from "../components/ExpenseFormModal";
import { MonthlyEvolutionChart } from "../components/MonthlyEvolutionChart";
import { RecurringExpensesSection } from "../components/RecurringExpensesSection";

const formatCurrency = (amount) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(amount || 0);

export const ExpensesPage = () => {
    useDocumentTitle("Finanzas y Control de Gastos");

    const {
        userCompanies,
        categories,
        isLoadingCategories,
        hasCompanies,
        contextLabel,
        comparisonCompany,
        isAnnualView,
        periodLabel,
        selectedYear,
        setSelectedYear,
        selectedMonth,
        setSelectedMonth,
        selectedCompanyId,
        setSelectedCompanyId,
        flowFilter,
        setFlowFilter,
        movements,
        filteredMovements,
        isLoadingMovements,
        summary,
        isLoadingSummary,
        annualSeries,
        isLoadingAnnual,
        expenseModalState,
        openCreateExpense,
        closeExpenseModal,
        incomeModalState,
        openCreateIncome,
        closeIncomeModal,
        openEditMovement,
        itemToDelete,
        setItemToDelete,
        confirmDeleteMovement,
        saveExpense,
        isSavingExpense,
        saveIncome,
        isSavingIncome,
        isDeletingMovement,
    } = useExpensesDashboard();

    return (
        <div className="container-fluid">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-4">
                <div className="min-w-0">
                    <h2 className="page-title text-black mb-1">{isAnnualView ? `Rendimiento Anual (${selectedYear})` : `Detalle Financiero — ${periodLabel}`}</h2>
                    <div className="text-muted small">Ingresos, egresos y rendimiento {hasCompanies ? "personal y empresarial" : "personal"}</div>
                </div>

                <div className="d-flex flex-wrap align-items-center justify-content-md-end gap-2 flex-grow-1 flex-md-grow-0">
                    {hasCompanies && (
                        <div className="btn-group flex-wrap flex-grow-1 flex-md-grow-0" role="group" aria-label="Contexto financiero">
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

                    <div className="d-flex align-items-center gap-2 flex-grow-1 flex-md-grow-0">
                        <select className="form-select" value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))} aria-label="Mes">
                            {FINANCE_MONTHS.map((m) => (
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

                    <div className="d-flex align-items-center gap-2 flex-grow-1 flex-md-grow-0">
                        <Button variant="success" onClick={openCreateIncome} className="d-inline-flex align-items-center justify-content-center gap-1 flex-fill text-nowrap">
                            <IconPlus size={16} />
                            <span>Nuevo Ingreso</span>
                        </Button>

                        <Button variant="primary" onClick={openCreateExpense} className="d-inline-flex align-items-center justify-content-center gap-1 flex-fill text-nowrap">
                            <IconPlus size={16} />
                            <span>Nuevo Gasto</span>
                        </Button>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-12 col-lg-8 min-w-0">
                    {isAnnualView ? (
                        <AnnualPerformanceChart
                            data={annualSeries} // Calculos
                            year={selectedYear}
                            selectedMonth={selectedMonth}
                            onSelectMonth={setSelectedMonth}
                            selectedCompanyId={selectedCompanyId}
                            hasCompanies={hasCompanies}
                            companyName={comparisonCompany?.name || "Empresa"}
                            isLoading={isLoadingAnnual}
                        />
                    ) : (
                        <MonthlyEvolutionChart
                            movements={movements} // Lista de movimientos
                            year={selectedYear}
                            month={selectedMonth}
                            monthLabel={FINANCE_MONTHS.find((m) => m.value === selectedMonth)?.label || ""}
                            contextLabel={contextLabel}
                            onBackToAnnual={() => setSelectedMonth(0)}
                            isLoading={isLoadingMovements}
                        />
                    )}

                    <RecurringExpensesSection selectedCompanyId={selectedCompanyId} companies={userCompanies} categories={categories} />

                    <div className="card shadow-sm mt-4 border-0">
                        <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                            <h3 className="card-title mb-0">Movimientos del Mes ({contextLabel})</h3>

                            <div className="btn-group btn-group-sm" role="group" aria-label="Filtrar movimientos">
                                <button type="button" className={`btn ${flowFilter === "all" ? "btn-dark" : "btn-outline-secondary"}`} onClick={() => setFlowFilter("all")}>
                                    Todos ({movements.length})
                                </button>
                                <button type="button" className={`btn ${flowFilter === "income" ? "btn-success" : "btn-outline-success"}`} onClick={() => setFlowFilter("income")}>
                                    Ingresos
                                </button>
                                <button type="button" className={`btn ${flowFilter === "expense" ? "btn-danger" : "btn-outline-danger"}`} onClick={() => setFlowFilter("expense")}>
                                    Egresos
                                </button>
                            </div>
                        </div>

                        <div className="table-responsive">
                            <table className="table table-vcenter card-table">
                                <thead>
                                    <tr>
                                        <th>Fecha / Hora</th>
                                        <th>Concepto</th>
                                        <th>Clasificación</th>
                                        <th className="text-end">Monto</th>
                                        <th className="text-end">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoadingMovements ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-4 text-muted">
                                                Cargando movimientos del mes...
                                            </td>
                                        </tr>
                                    ) : filteredMovements.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-4 text-muted">
                                                No hay movimientos registrados en este período y contexto.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredMovements.map((item) => {
                                            const isIncome = item.flowType === "income";

                                            return (
                                                <tr key={`${item.flowType}-${item.id}`}>
                                                    <td className="text-muted text-nowrap">
                                                        <div>{item.movementDate}</div>
                                                        {item.movementTime && <div className="small text-secondary">{item.movementTime} hrs</div>}
                                                    </td>
                                                    <td>
                                                        <div className="fw-medium d-flex align-items-center gap-1">
                                                            {isIncome ? <IconArrowUpRight size={15} className="text-success flex-shrink-0" /> : <IconArrowDownRight size={15} className="text-danger flex-shrink-0" />}
                                                            <span>{item.title}</span>
                                                        </div>
                                                        {item.category && <div className="text-muted small">{item.category.name}</div>}
                                                    </td>
                                                    <td>{isIncome ? item.isRecurring ? <span className="badge bg-success-lt text-success">Ingreso Fijo</span> : <span className="badge bg-teal-lt text-teal">Ingreso Variable</span> : item.isFixed ? <span className="badge bg-warning-lt text-warning">Gasto Fijo</span> : <span className="badge bg-primary-lt text-primary">Gasto Actual</span>}</td>
                                                    <td className={`text-end fw-bold text-nowrap ${isIncome ? "text-success" : "text-dark"}`}>{isIncome ? `+${formatCurrency(item.total)}` : `-${formatCurrency(item.total)}`}</td>
                                                    <td className="text-end text-nowrap">
                                                        <div className="btn-group btn-group-sm">
                                                            <button type="button" className="btn btn-outline-secondary" title="Editar movimiento" onClick={() => openEditMovement(item)}>
                                                                <IconEdit size={14} />
                                                            </button>
                                                            <button type="button" className="btn btn-outline-danger" title="Eliminar movimiento" onClick={() => setItemToDelete(item)}>
                                                                <IconTrash size={14} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-lg-4">
                    <MonthlySummarySidebar
                        summary={summary} // Calculos desde la base de datos
                        isLoading={isLoadingSummary}
                        contextLabel={`${periodLabel} · ${contextLabel}`}
                    />
                </div>
            </div>

            <ExpenseFormModal isOpen={expenseModalState.isOpen} onClose={closeExpenseModal} initialData={expenseModalState.editingItem} defaultCompanyId={selectedCompanyId} companies={userCompanies} onSubmit={saveExpense} isSaving={isSavingExpense} />

            <IncomeFormModal isOpen={incomeModalState.isOpen} onClose={closeIncomeModal} initialData={incomeModalState.editingItem} defaultCompanyId={selectedCompanyId} companies={userCompanies} onSubmit={saveIncome} isSaving={isSavingIncome} />

            <ConfirmDialog isOpen={Boolean(itemToDelete)} title={itemToDelete?.flowType === "income" ? "Eliminar ingreso" : "Eliminar gasto"} message={`¿Estás seguro de que deseas eliminar "${itemToDelete?.title || ""}"? Podrás recuperarlo desde la papelera.`} variant="danger" confirmLabel="Eliminar" loading={isDeletingMovement} onConfirm={confirmDeleteMovement} onCancel={() => setItemToDelete(null)} />
        </div>
    );
};
