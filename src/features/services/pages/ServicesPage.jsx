import { useEffect, useMemo, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconBriefcase, IconEdit, IconPlus, IconTrash } from "@tabler/icons-react";
import { useCompanies, useCompanyDetailQuery } from "@/features/companies";
import { ClientFormModal, useClients } from "@/features/clients";
import { ProductFormModal, useProducts } from "@/features/products";
import { useServiceOrders } from "../hooks/useServiceOrders";
import { ServiceOrderFormModal } from "../components/ServiceOrderFormModal";
import { SERVICE_ORDER_STATUS_OPTIONS } from "../constants/serviceConstants";

const formatCurrency = (val) =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(val || 0);

export const ServicesPage = () => {
    useDocumentTitle("Servicios y Trabajos");

    const { companies = [], isLoading: loadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingOrder, setEditingOrder] = useState(null);
    const [deletingOrder, setDeletingOrder] = useState(null);

    // Modales rápidos
    const [quickClientOpen, setQuickClientOpen] = useState(false);
    const [quickProductOpen, setQuickProductOpen] = useState(false);
    const [autoSelectClientId, setAutoSelectClientId] = useState(null);
    const [autoSelectProduct, setAutoSelectProduct] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(String(companies[0].id));
        }
    }, [companies, selectedCompanyId]);

    const { data: companyDetail } = useCompanyDetailQuery(selectedCompanyId);
    const branches = companyDetail?.branches ?? [];

    const { clients, createClient, isSaving: isSavingClient } = useClients(selectedCompanyId);
    const { products = [], createProduct, isCreating: isCreatingProduct } = useProducts(selectedCompanyId);

    const catalogServices = useMemo(() => products.filter((p) => p.productType === "service"), [products]);
    const supplyProducts = useMemo(() => products.filter((p) => p.productType !== "service"), [products]);

    const { serviceOrders, isLoading, createServiceOrder, updateServiceOrder, deleteServiceOrder, isSaving, isDeleting } = useServiceOrders(selectedCompanyId);

    const handleSaveOrder = async (formData) => {
        if (editingOrder?.id) {
            await updateServiceOrder(editingOrder.id, formData);
        } else {
            await createServiceOrder(formData);
        }
        setEditingOrder(null);
    };

    const handleQuickCreateClient = async (formData) => {
        const created = await createClient(formData);
        if (created?.id) {
            setAutoSelectClientId(created.id);
        }
        return created;
    };

    const handleQuickCreateProduct = async (formData) => {
        const created = await createProduct(formData);
        if (created?.id) {
            setAutoSelectProduct(created);
        }
        return created;
    };

    const getStatusBadge = (status) =>
        SERVICE_ORDER_STATUS_OPTIONS.find((s) => s.value === status) ?? {
            label: status,
            badge: "bg-secondary-lt text-secondary",
        };

    if (loadingCompanies) return <SectionLoader />;

    return (
        <div className="container-fluid">
            <div className="page-header d-print-none mb-4">
                <div className="row align-items-center g-2">
                    <div className="col">
                        <h2 className="page-title d-flex align-items-center gap-2">
                            <IconBriefcase size={24} className="text-primary" />
                            <span>Servicios y Trabajos</span>
                        </h2>
                        <div className="text-muted small">Registro de trabajos realizados a clientes y consumo de insumos de inventario.</div>
                    </div>

                    <div className="col-auto d-flex flex-wrap align-items-center gap-2">
                        <select className="form-select w-auto" value={selectedCompanyId} onChange={(e) => setSelectedCompanyId(e.target.value)} aria-label="Seleccionar empresa" disabled={companies.length === 0}>
                            {companies.length === 0 ? (
                                <option value="">Sin empresas</option>
                            ) : (
                                companies.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))
                            )}
                        </select>

                        <Button
                            variant="primary"
                            onClick={() => {
                                setEditingOrder(null);
                                setModalOpen(true);
                            }}
                            disabled={!selectedCompanyId}
                            className="d-inline-flex align-items-center gap-1"
                        >
                            <IconPlus size={16} />
                            <span>Registrar Servicio</span>
                        </Button>
                    </div>
                </div>
            </div>

            <div className="card">
                {isLoading ? (
                    <div className="p-4">
                        <SectionLoader />
                    </div>
                ) : serviceOrders.length === 0 ? (
                    <div className="card-body text-center text-muted py-5">Aún no hay servicios registrados para esta empresa.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-vcenter card-table">
                            <thead>
                                <tr>
                                    <th>Folio / Fecha</th>
                                    <th>Servicio</th>
                                    <th>Cliente</th>
                                    <th>Insumos</th>
                                    <th className="text-end">Precio</th>
                                    <th className="text-end">Costo Mat.</th>
                                    <th>Estado</th>
                                    <th className="w-1 text-end">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {serviceOrders.map((order) => {
                                    const badge = getStatusBadge(order.status);
                                    return (
                                        <tr key={order.id}>
                                            <td>
                                                <div className="fw-semibold">{order.code || `#${order.id}`}</div>
                                                <div className="text-muted small">{order.serviceDate}</div>
                                            </td>
                                            <td>{order.title}</td>
                                            <td>{order.client?.name || "—"}</td>
                                            <td className="small text-muted">{order.items?.length > 0 ? `${order.items.length} producto(s)` : "Sin insumos"}</td>
                                            <td className="text-end fw-medium">{formatCurrency(order.servicePrice)}</td>
                                            <td className="text-end text-muted">{formatCurrency(order.materialsCost)}</td>
                                            <td>
                                                <span className={`badge ${badge.badge}`}>{badge.label}</span>
                                            </td>
                                            <td className="text-end">
                                                <div className="btn-list flex-nowrap justify-content-end">
                                                    <button
                                                        type="button"
                                                        className="btn btn-icon btn-sm btn-ghost-secondary"
                                                        title="Editar"
                                                        onClick={() => {
                                                            setEditingOrder(order);
                                                            setModalOpen(true);
                                                        }}
                                                    >
                                                        <IconEdit size={16} />
                                                    </button>
                                                    <button type="button" className="btn btn-icon btn-sm btn-ghost-danger" title="Eliminar" onClick={() => setDeletingOrder(order)}>
                                                        <IconTrash size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <ServiceOrderFormModal
                isOpen={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setEditingOrder(null);
                }}
                onSubmit={handleSaveOrder}
                initialData={editingOrder}
                clients={clients}
                catalogServices={catalogServices}
                supplyProducts={supplyProducts}
                branches={branches}
                isSaving={isSaving}
                onQuickCreateClient={() => setQuickClientOpen(true)}
                onQuickCreateProduct={() => setQuickProductOpen(true)}
                autoSelectClientId={autoSelectClientId}
                onClientAutoSelected={() => setAutoSelectClientId(null)}
                autoSelectProduct={autoSelectProduct}
                onProductAutoSelected={() => setAutoSelectProduct(null)}
            />

            <ClientFormModal isOpen={quickClientOpen} onClose={() => setQuickClientOpen(false)} onSubmit={handleQuickCreateClient} isSaving={isSavingClient} />

            <ProductFormModal isOpen={quickProductOpen} onClose={() => setQuickProductOpen(false)} onSubmit={handleQuickCreateProduct} branches={branches} isSaving={isCreatingProduct} />

            <ConfirmDialog
                isOpen={Boolean(deletingOrder)}
                onClose={() => setDeletingOrder(null)}
                onConfirm={async () => {
                    if (!deletingOrder) return;
                    await deleteServiceOrder(deletingOrder.id);
                    setDeletingOrder(null);
                }}
                title="Eliminar Servicio"
                message={`¿Eliminar el registro ${deletingOrder?.code || ""}? Si descontó insumos, se revertirá el stock en el Kardex.`}
                confirmText="Eliminar"
                variant="danger"
                isLoading={isDeleting}
            />
        </div>
    );
};
