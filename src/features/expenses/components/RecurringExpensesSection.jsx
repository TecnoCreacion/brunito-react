import { useState } from "react";
import { IconCash, IconEdit, IconHistory, IconPlus, IconRepeat, IconTrash } from "@tabler/icons-react";
import { Button } from "@/shared/components/Button";
import { ActionDropdown } from "@/shared/components/ActionDropdown";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { useRecurringExpensesQuery } from "../queries/useRecurringExpensesQuery";
import { useCreateRecurringExpenseMutation } from "../mutations/useSaveRecurringExpenseMutation";
import { useDeleteRecurringExpenseMutation } from "../mutations/useDeleteRecurringExpenseMutation";
import { useUpdateRecurringExpenseMutation } from "../mutations/useUpdateRecurringExpenseMutation";
import { usePayRecurringExpenseMutation } from "../mutations/usePayRecurringExpenseMutation";
import { RECURRING_FREQUENCY_META } from "../constants/recurringExpenseConstants";
import { RecurringExpenseFormModal } from "./RecurringExpenseFormModal";
import { PayRecurringExpenseModal } from "./PayRecurringExpenseModal";
import { RecurringExpenseHistoryModal } from "./RecurringExpenseHistoryModal";

const formatCurrency = (val, currency = "CLP") =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "CLP" ? 0 : 2,
    }).format(val || 0);

export const RecurringExpensesSection = ({ selectedCompanyId = null, companies = [], categories = [] }) => {
    const queryParams = selectedCompanyId !== null ? { company_id: selectedCompanyId } : {};
    const { data: items = [], isLoading } = useRecurringExpensesQuery(queryParams);

    const createMutation = useCreateRecurringExpenseMutation();
    const updateMutation = useUpdateRecurringExpenseMutation();
    const deleteMutation = useDeleteRecurringExpenseMutation();
    const payMutation = usePayRecurringExpenseMutation();

    const [formModal, setFormModal] = useState({ open: false, data: null });
    const [payTarget, setPayTarget] = useState(null);
    const [historyTarget, setHistoryTarget] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    const handleSave = async (formData) => {
        if (formModal.data?.id) {
            await updateMutation.mutateAsync({ id: formModal.data.id, data: formData });
        } else {
            await createMutation.mutateAsync(formData);
        }
    };

    const handleConfirmDelete = async () => {
        if (!deleteId) return;
        await deleteMutation.mutateAsync(deleteId);
        setDeleteId(null);
    };

    return (
        <div className="card border-0 shadow-sm mb-3 mt-3">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2">
                    <IconRepeat size={18} className="text-primary" />
                    <h3 className="card-title mb-0">Gastos Fijos y Servicios Variables</h3>
                </div>
                <Button type="button" size="sm" variant="primary" onClick={() => setFormModal({ open: true, data: null })} className="d-inline-flex align-items-center gap-1">
                    <IconPlus size={15} />
                    <span>Agregar Servicio</span>
                </Button>
            </div>

            {isLoading ? (
                <div className="card-body">
                    <SectionLoader message="Cargando gastos fijos y servicios..." />
                </div>
            ) : items.length === 0 ? (
                <div className="card-body text-center text-muted small py-4">Aún no tienes gastos fijos registrados (ej: agua, luz, gas, internet). Agrega uno para registrar sus pagos rápidamente.</div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-vcenter card-table">
                        <thead>
                            <tr>
                                <th>Servicio / Proveedor</th>
                                <th>Frecuencia</th>
                                <th>Último Pago</th>
                                <th>Próximo Vencimiento</th>
                                <th className="text-end">Referencia</th>
                                <th className="text-end">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => {
                                const freqMeta = RECURRING_FREQUENCY_META[item.frequency] || RECURRING_FREQUENCY_META.monthly;

                                return (
                                    <tr key={item.id}>
                                        <td>
                                            <div className="fw-medium">{item.title}</div>
                                            <div className="text-muted small">
                                                {item.providerName || "Sin proveedor"}
                                                {item.clientNumber ? ` · Cliente: ${item.clientNumber}` : ""}
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${freqMeta.badgeClass}`}>{freqMeta.label}</span>
                                        </td>
                                        <td className="small text-muted">{item.lastPaidAt || "Sin pagos"}</td>
                                        <td className="small">
                                            {item.nextDueDate ? (
                                                <span className={item.isOverdue ? "text-danger fw-bold" : "text-muted"}>
                                                    {item.nextDueDate}
                                                    {item.isOverdue && " (Vencido)"}
                                                </span>
                                            ) : (
                                                <span className="text-muted">A demanda</span>
                                            )}
                                        </td>
                                        <td className="text-end fw-medium">{item.estimatedAmount !== null ? formatCurrency(item.estimatedAmount, item.currency) : "Variable"}</td>
                                        <td className="text-end">
                                            <ActionDropdown
                                                triggerTitle={`Acciones para ${item.title}`}
                                                actions={[
                                                    {
                                                        key: "pay",
                                                        label: "Registrar pago",
                                                        icon: IconCash,
                                                        variant: "success",
                                                        onClick: () => setPayTarget(item),
                                                    },
                                                    {
                                                        key: "history",
                                                        label: "Variación de precios",
                                                        icon: IconHistory,
                                                        variant: "azure",
                                                        onClick: () => setHistoryTarget(item),
                                                    },
                                                    {
                                                        key: "edit",
                                                        label: "Editar servicio",
                                                        icon: IconEdit,
                                                        variant: "primary",
                                                        onClick: () => setFormModal({ open: true, data: item }),
                                                    },
                                                    { divider: true },
                                                    {
                                                        key: "delete",
                                                        label: "Eliminar servicio",
                                                        icon: IconTrash,
                                                        variant: "danger",
                                                        onClick: () => setDeleteId(item.id),
                                                    },
                                                ]}
                                            />
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            <RecurringExpenseFormModal isOpen={formModal.open} onClose={() => setFormModal({ open: false, data: null })} initialData={formModal.data} defaultCompanyId={selectedCompanyId} companies={companies} categories={categories} onSubmit={handleSave} isSaving={createMutation.isPending || updateMutation.isPending} />

            <PayRecurringExpenseModal isOpen={Boolean(payTarget)} onClose={() => setPayTarget(null)} recurringExpense={payTarget} onSubmit={payMutation.mutateAsync} isSaving={payMutation.isPending} />

            <RecurringExpenseHistoryModal isOpen={Boolean(historyTarget)} onClose={() => setHistoryTarget(null)} recurringExpense={historyTarget} />

            <ConfirmDialog isOpen={Boolean(deleteId)} title="Eliminar gasto fijo" message="¿Deseas eliminar este servicio de tu lista? Los pagos ya registrados en tus gastos no se borrarán." variant="danger" confirmLabel="Eliminar" loading={deleteMutation.isPending} onConfirm={handleConfirmDelete} onCancel={() => setDeleteId(null)} />
        </div>
    );
};
