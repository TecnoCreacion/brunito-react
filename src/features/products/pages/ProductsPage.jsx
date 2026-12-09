import { useEffect, useMemo, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconArrowsExchange, IconBuilding, IconCopy, IconEdit, IconHistory, IconPackage, IconPhoto, IconPlus, IconShoppingCartPlus, IconTrash } from "@tabler/icons-react";
import { useCompanies, useCompanyDetailQuery } from "@/features/companies";
import { useProducts } from "../hooks/useProducts";
import { useInventoryOperations } from "../hooks/useInventoryOperations";
import { ProductFormModal } from "../components/ProductFormModal";
import { CloneProductModal } from "../components/CloneProductModal";
import { StockMovementModal } from "../components/StockMovementModal";
import { StockTransferModal } from "../components/StockTransferModal";
import { StockMovementsTable } from "../components/StockMovementsTable";
import { StockTransfersList } from "../components/StockTransfersList";

const formatCurrency = (val, currency = "CLP") => new Intl.NumberFormat("es-CL", { style: "currency", currency, maximumFractionDigits: 0 }).format(val || 0);

export const ProductsPage = () => {
    useDocumentTitle("Productos e Inventario");

    const { companies, isLoading: isLoadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [selectedBranchId, setSelectedBranchId] = useState("");
    const [productTypeFilter, setProductTypeFilter] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [activeTab, setActiveTab] = useState("catalog");

    // Modales y confirmaciones
    const [productModal, setProductModal] = useState({ open: false, data: null });
    const [cloneModal, setCloneModal] = useState({ open: false, product: null });
    const [movementModal, setMovementModal] = useState({ open: false, product: null, type: "purchase" });
    const [transferModalOpen, setTransferModalOpen] = useState(false);
    const [confirmDeleteProduct, setConfirmDeleteProduct] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(companies[0].id);
        } else if (selectedCompanyId && companies.length > 0 && !companies.some((c) => c.id === selectedCompanyId)) {
            setSelectedCompanyId(companies[0].id);
        }
    }, [companies, selectedCompanyId]);

    useEffect(() => {
        setSelectedBranchId("");
    }, [selectedCompanyId]);

    const { data: companyDetail } = useCompanyDetailQuery(selectedCompanyId);
    const activeCompany = companyDetail || companies.find((c) => c.id === selectedCompanyId) || null;
    const branches = useMemo(() => companyDetail?.branches ?? [], [companyDetail]);

    const branchIdNumber = selectedBranchId ? Number(selectedBranchId) : null;

    const {
        products,
        isLoading: isLoadingProducts,
        permissions,
        createProduct,
        updateProduct,
        deleteProduct,
        cloneProduct,
        setCoverImage,
        deleteProductImage,
        isSaving,
        isDeleting,
        isCloning,
        isUpdatingImages,
    } = useProducts({
        company: activeCompany,
        branchId: branchIdNumber,
        productType: productTypeFilter,
        search: searchTerm,
    });

    const { movements, isLoadingMovements, transfers, isLoadingTransfers, inTransitCount, recordMovement, createTransfer, confirmTransferReceipt, cancelTransfer, isRecordingMovement, isCreatingTransfer, isProcessingTransferAction } = useInventoryOperations({
        companyId: selectedCompanyId,
        branchId: branchIdNumber,
    });

    const handleSaveProduct = async (formData) => {
        if (productModal.data?.id) {
            await updateProduct({
                id: productModal.data.id,
                companyId: selectedCompanyId,
                formData,
            });
        } else {
            await createProduct({
                companyId: selectedCompanyId,
                formData,
            });
        }
    };

    const handleConfirmDelete = async () => {
        if (!confirmDeleteProduct) return;
        await deleteProduct(confirmDeleteProduct.id);
        setConfirmDeleteProduct(null);
    };

    if (isLoadingCompanies) {
        return <SectionLoader message="Cargando empresas y sucursales..." />;
    }

    if (companies.length === 0) {
        return (
            <div className="container-fluid">
                <div className="card border-0 shadow-sm">
                    <div className="card-body text-center py-5">
                        <IconBuilding size={42} className="text-muted mb-3" />
                        <h3 className="mb-1">No tienes empresas asociadas</h3>
                        <p className="text-muted mb-0">
                            Crea o únete a una empresa en el módulo de <strong>Empresas</strong> para gestionar productos e inventario.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            {/* Cabecera y Acciones Principales */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div>
                    <h2 className="page-title text-black mb-1">Productos e Inventario</h2>
                    <div className="text-muted small">Catálogo multisucursal, kardex con comprobantes y envíos entre sedes</div>
                </div>

                <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2">
                    {permissions.canManageStock && (
                        <Button variant="outline-primary" onClick={() => setMovementModal({ open: true, product: null, type: "purchase" })} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                            <IconShoppingCartPlus size={16} />
                            <span>Compra / Venta Stock</span>
                        </Button>
                    )}

                    {permissions.canTransferStock && branches.length > 1 && (
                        <Button variant="outline-secondary" onClick={() => setTransferModalOpen(true)} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                            <IconArrowsExchange size={16} />
                            <span>Traspaso / Envío</span>
                        </Button>
                    )}

                    {permissions.canCreate && (
                        <Button variant="primary" onClick={() => setProductModal({ open: true, data: null })} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                            <IconPlus size={16} />
                            <span>Nuevo Producto</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Barra de Filtros: Empresa, Sucursal, Tipo y Buscador */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <div className="row g-3 align-items-end">
                        <div className="col-12 col-md-3">
                            <label className="form-label small text-muted mb-1">Empresa</label>
                            <select className="form-select" value={selectedCompanyId || ""} onChange={(e) => setSelectedCompanyId(Number(e.target.value))}>
                                {companies.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-3">
                            <label className="form-label small text-muted mb-1">Sucursal</label>
                            <select className="form-select" value={selectedBranchId} onChange={(e) => setSelectedBranchId(e.target.value)}>
                                <option value="">Todas las sucursales (Consolidado)</option>
                                {branches.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-2">
                            <label className="form-label small text-muted mb-1">Tipo</label>
                            <select className="form-select" value={productTypeFilter} onChange={(e) => setProductTypeFilter(e.target.value)}>
                                <option value="">Todos</option>
                                <option value="merchandise">Mercadería</option>
                                <option value="supply">Insumos internos</option>
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label small text-muted mb-1">Buscar producto</label>
                            <input type="search" className="form-control" placeholder="Nombre, SKU, código de barras o marca..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Contenedor con Pestañas */}
            <div className="card border-0 shadow-sm">
                <div className="card-header border-bottom-0 pb-0">
                    <ul className="nav nav-tabs card-header-tabs">
                        <li className="nav-item">
                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-1 ${activeTab === "catalog" ? "active" : ""}`} onClick={() => setActiveTab("catalog")}>
                                <IconPackage size={16} />
                                <span>Catálogo ({products.length})</span>
                            </button>
                        </li>

                        <li className="nav-item">
                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-1 ${activeTab === "movements" ? "active" : ""}`} onClick={() => setActiveTab("movements")}>
                                <IconHistory size={16} />
                                <span>Kardex y Comprobantes ({movements.length})</span>
                            </button>
                        </li>

                        <li className="nav-item">
                            <button type="button" className={`nav-link d-inline-flex align-items-center gap-1 ${activeTab === "transfers" ? "active" : ""}`} onClick={() => setActiveTab("transfers")}>
                                <IconArrowsExchange size={16} />
                                <span>Traspasos y Envíos</span>
                                {inTransitCount > 0 && <span className="badge bg-warning text-dark ms-1">{inTransitCount} en tránsito</span>}
                            </button>
                        </li>
                    </ul>
                </div>

                <div className="card-body">
                    {/* TAB 1: CATÁLOGO */}
                    {activeTab === "catalog" && (
                        <>
                            {isLoadingProducts ? (
                                <SectionLoader message="Cargando catálogo de productos..." />
                            ) : products.length === 0 ? (
                                <div className="text-center py-5 text-muted">No se encontraron productos con los filtros actuales.</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-vcenter card-table">
                                        <thead>
                                            <tr>
                                                <th>Producto</th>
                                                <th>Tipo / Origen</th>
                                                <th className="text-end">Costo</th>
                                                <th className="text-end">Precio Venta</th>
                                                <th className="text-end">Stock</th>
                                                <th className="text-end">Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map((prod) => {
                                                const activeStockObj = branchIdNumber ? prod.stocks.find((s) => Number(s.branchId) === branchIdNumber) : null;
                                                const displayQty = branchIdNumber ? (activeStockObj?.quantity ?? 0) : prod.totalStock;
                                                const isLowStock = activeStockObj && activeStockObj.minStock > 0 && activeStockObj.quantity <= activeStockObj.minStock;

                                                return (
                                                    <tr key={prod.id}>
                                                        <td>
                                                            <div className="d-flex align-items-center gap-2">
                                                                {prod.coverImageUrl ? (
                                                                    <img src={prod.coverImageUrl} alt={prod.name} className="rounded border flex-shrink-0" style={{ width: "42px", height: "42px", objectFit: "cover" }} />
                                                                ) : (
                                                                    <span className="avatar avatar-sm bg-secondary-lt flex-shrink-0">
                                                                        <IconPhoto size={18} />
                                                                    </span>
                                                                )}
                                                                <div className="min-w-0">
                                                                    <div className="fw-semibold text-truncate">{prod.name}</div>
                                                                    <div className="text-muted small">
                                                                        {prod.sku ? `SKU: ${prod.sku}` : "Sin SKU"}
                                                                        {prod.brand ? ` · ${prod.brand}` : ""}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td>
                                                            <div>
                                                                <span className={`badge ${prod.productType === "supply" ? "bg-purple-lt" : "bg-blue-lt"}`}>{prod.productType === "supply" ? "Insumo" : "Mercadería"}</span>
                                                            </div>
                                                            {prod.originBranch && <div className="text-muted small mt-1">Origen: {prod.originBranch.name}</div>}
                                                        </td>

                                                        <td className="text-end text-muted small">{formatCurrency(prod.pricePurchase, activeCompany?.currency)}</td>

                                                        <td className="text-end fw-medium">{formatCurrency(prod.priceSale, activeCompany?.currency)}</td>

                                                        <td className="text-end">
                                                            <span className={`badge ${displayQty <= 0 ? "bg-danger-lt" : isLowStock ? "bg-warning-lt" : "bg-success-lt"}`}>
                                                                {displayQty} {prod.unit}
                                                            </span>
                                                        </td>

                                                        <td className="text-end">
                                                            <div className="btn-list justify-content-end flex-nowrap">
                                                                {permissions.canManageStock && (
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-primary"
                                                                        title="Registrar compra o venta de stock"
                                                                        onClick={() =>
                                                                            setMovementModal({
                                                                                open: true,
                                                                                product: prod,
                                                                                type: "purchase",
                                                                            })
                                                                        }
                                                                    >
                                                                        <IconShoppingCartPlus size={14} />
                                                                    </button>
                                                                )}

                                                                {permissions.canCreate && branches.length > 1 && (
                                                                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Clonar a otra sucursal" onClick={() => setCloneModal({ open: true, product: prod })}>
                                                                        <IconCopy size={14} />
                                                                    </button>
                                                                )}

                                                                {permissions.canUpdate && (
                                                                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Editar producto" onClick={() => setProductModal({ open: true, data: prod })}>
                                                                        <IconEdit size={14} />
                                                                    </button>
                                                                )}

                                                                {permissions.canDelete && (
                                                                    <button type="button" className="btn btn-sm btn-outline-danger" title="Eliminar producto" onClick={() => setConfirmDeleteProduct(prod)}>
                                                                        <IconTrash size={14} />
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}

                    {/* TAB 2: KARDEX */}
                    {activeTab === "movements" && (isLoadingMovements ? <SectionLoader message="Cargando movimientos de inventario..." /> : <StockMovementsTable movements={movements} />)}

                    {/* TAB 3: TRASPASOS Y ENVÍOS */}
                    {activeTab === "transfers" && (isLoadingTransfers ? <SectionLoader message="Cargando envíos entre sucursales..." /> : <StockTransfersList transfers={transfers} canTransferStock={permissions.canTransferStock} onConfirmReceipt={(id) => confirmTransferReceipt(id)} onCancelTransfer={(id) => cancelTransfer(id)} isProcessing={isProcessingTransferAction} />)}
                </div>
            </div>

            {/* Modales */}
            <ProductFormModal isOpen={productModal.open} onClose={() => setProductModal({ open: false, data: null })} initialData={productModal.data} branches={branches} defaultBranchId={branchIdNumber} onSubmit={handleSaveProduct} onSetCoverImage={setCoverImage} onDeleteExistingImage={deleteProductImage} isSaving={isSaving} isUpdatingImages={isUpdatingImages} />

            <CloneProductModal isOpen={cloneModal.open} onClose={() => setCloneModal({ open: false, product: null })} sourceProduct={cloneModal.product} branches={branches} onSubmit={cloneProduct} isSaving={isCloning} />

            <StockMovementModal isOpen={movementModal.open} onClose={() => setMovementModal({ open: false, product: null, type: "purchase" })} products={products} branches={branches} defaultBranchId={branchIdNumber} defaultProduct={movementModal.product} defaultType={movementModal.type} onSubmit={(formData) => recordMovement({ companyId: selectedCompanyId, formData })} isSaving={isRecordingMovement} />

            <StockTransferModal isOpen={transferModalOpen} onClose={() => setTransferModalOpen(false)} products={products} branches={branches} defaultFromBranchId={branchIdNumber} onSubmit={(formData) => createTransfer({ companyId: selectedCompanyId, formData })} isSaving={isCreatingTransfer} />

            <ConfirmDialog isOpen={Boolean(confirmDeleteProduct)} title="Eliminar producto" message={`¿Estás seguro de eliminar "${confirmDeleteProduct?.name}" del catálogo?`} variant="danger" confirmLabel="Eliminar" loading={isDeleting} onConfirm={handleConfirmDelete} onCancel={() => setConfirmDeleteProduct(null)} />
        </div>
    );
};
