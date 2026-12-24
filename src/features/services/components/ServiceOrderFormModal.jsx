import { useEffect, useMemo, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { INITIAL_SERVICE_ORDER_FORM } from "../models/serviceOrderModel";
import { INITIAL_SERVICE_ITEM_ROW } from "../models/serviceOrderItemModel";
import { PRODUCT_UNIT_OPTIONS, SERVICE_ORDER_STATUS_OPTIONS } from "../constants/serviceConstants";

const PRESET_UNIT_VALUES = new Set(PRODUCT_UNIT_OPTIONS.filter((u) => u.value !== "otro").map((u) => u.value));

const formatCurrency = (val) =>
    new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
    }).format(val || 0);

const buildItemRow = (item = {}) => {
    const rawUnit = String(item.unit || "unidad").trim() || "unidad";
    const isCustom = !PRESET_UNIT_VALUES.has(rawUnit);

    return {
        productId: item.productId ? String(item.productId) : "",
        quantity: item.quantity !== undefined && item.quantity !== null ? String(item.quantity) : "1",
        unit: rawUnit,
        unitSelect: isCustom ? "otro" : rawUnit,
        unitCost: item.unitCost !== undefined && item.unitCost !== null ? String(item.unitCost) : "0",
    };
};

export const ServiceOrderFormModal = ({ isOpen, onClose, onSubmit, initialData = null, clients = [], catalogServices = [], supplyProducts = [], branches = [], isSaving = false, onQuickCreateClient, onQuickCreateService, onQuickCreateProduct, autoSelectClientId = null, onClientAutoSelected, autoSelectProduct = null, onProductAutoSelected }) => {
    const isEditing = Boolean(initialData?.id);
    const [form, setForm] = useState(INITIAL_SERVICE_ORDER_FORM);
    const [error, setError] = useState("");

    // Inicializar formulario al abrir el modal
    useEffect(() => {
        if (!isOpen) return;
        setError("");

        if (initialData) {
            setForm({
                branchId: initialData.branchId ? String(initialData.branchId) : "",
                clientId: initialData.clientId ? String(initialData.clientId) : "",
                serviceProductId: initialData.serviceProductId ? String(initialData.serviceProductId) : "",
                title: initialData.title || "",
                description: initialData.description || "",
                serviceDate: initialData.serviceDate || new Date().toISOString().slice(0, 10),
                status: initialData.status || "completed",
                servicePrice: String(initialData.servicePrice ?? 0),
                deductStock: Boolean(initialData.deductStock ?? true),
                items: (initialData.items || []).map((item) => buildItemRow(item)),
            });
        } else {
            setForm({
                ...INITIAL_SERVICE_ORDER_FORM,
                branchId: branches[0]?.id ? String(branches[0].id) : "",
            });
        }
    }, [isOpen, initialData, branches]);

    // Autoseleccionar cliente recién creado
    useEffect(() => {
        if (!isOpen || !autoSelectClientId) return;
        setForm((prev) => ({ ...prev, clientId: String(autoSelectClientId) }));
        onClientAutoSelected?.();
    }, [isOpen, autoSelectClientId, onClientAutoSelected]);

    // Autoseleccionar producto/insumo recién creado (con cantidad base 1 y su costo)
    useEffect(() => {
        if (!isOpen || !autoSelectProduct?.id) return;

        const rawUnit = String(autoSelectProduct.unit || "unidad").trim() || "unidad";
        const newRow = buildItemRow({
            productId: autoSelectProduct.id,
            quantity: "1",
            unit: rawUnit,
            unitCost: autoSelectProduct.pricePurchase ?? 0,
        });

        setForm((prev) => {
            const nextItems = [...prev.items];
            const emptyIndex = nextItems.findIndex((row) => !row.productId);

            if (emptyIndex >= 0) {
                nextItems[emptyIndex] = newRow;
            } else {
                nextItems.push(newRow);
            }

            return { ...prev, items: nextItems };
        });

        onProductAutoSelected?.();
    }, [isOpen, autoSelectProduct, onProductAutoSelected]);

    const materialsCost = useMemo(() => form.items.reduce((acc, row) => acc + (Number(row.quantity) || 0) * (Number(row.unitCost) || 0), 0), [form.items]);

    const estimatedProfit = (Number(form.servicePrice) || 0) - materialsCost;

    const handleServiceCatalogChange = (productId) => {
        const selected = catalogServices.find((s) => String(s.id) === String(productId));
        setForm((prev) => ({
            ...prev,
            serviceProductId: productId,
            title: prev.title || selected?.name || "",
            servicePrice: Number(prev.servicePrice) > 0 ? prev.servicePrice : String(selected?.priceSale ?? 0),
        }));
    };

    const handleAddItemRow = () => {
        setForm((prev) => ({
            ...prev,
            items: [...prev.items, buildItemRow(INITIAL_SERVICE_ITEM_ROW)],
        }));
    };

    const handleItemChange = (index, field, value) => {
        setForm((prev) => {
            const nextItems = [...prev.items];
            const row = { ...nextItems[index], [field]: value };

            if (field === "productId") {
                const product = supplyProducts.find((p) => String(p.id) === String(value));
                if (product) {
                    const productUnit = String(product.unit || "unidad").trim() || "unidad";
                    row.unit = productUnit;
                    row.unitSelect = PRESET_UNIT_VALUES.has(productUnit) ? productUnit : "otro";
                    row.unitCost = String(product.pricePurchase ?? 0);
                    if (!row.quantity || Number(row.quantity) <= 0) {
                        row.quantity = "1";
                    }
                }
            }

            if (field === "unitSelect") {
                row.unitSelect = value;
                if (value === "otro") {
                    row.unit = PRESET_UNIT_VALUES.has(row.unit) ? "" : row.unit;
                } else {
                    row.unit = value;
                }
            }

            nextItems[index] = row;
            return { ...prev, items: nextItems };
        });
    };

    const handleRemoveItemRow = (index) => {
        setForm((prev) => ({
            ...prev,
            items: prev.items.filter((_, idx) => idx !== index),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.clientId) {
            setError("Debes seleccionar un cliente.");
            return;
        }
        if (!form.title.trim()) {
            setError("Debes indicar el título o descripción del servicio realizado.");
            return;
        }

        try {
            setError("");
            await onSubmit(form);
            onClose();
        } catch (err) {
            setError(err?.response?.data?.message || "No se pudo guardar el servicio.");
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="xl" scrollable title={isEditing ? `Editar Servicio ${initialData?.code || ""}` : "Registrar Servicio Realizado"} disableClose={isSaving}>
            <form onSubmit={handleSubmit} className="d-flex flex-column flex-grow-1 overflow-hidden" style={{ minHeight: 0 }}>
                <Modal.Body className="overflow-y-auto" style={{ minHeight: 0 }}>
                    {error && (
                        <div className="alert alert-danger py-2 mb-3" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="row g-3 mb-4">
                        <div className="col-12 col-md-6">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                                <label className="form-label required mb-0">Cliente</label>
                                {onQuickCreateClient && (
                                    <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={onQuickCreateClient}>
                                        + Nuevo cliente
                                    </button>
                                )}
                            </div>
                            <select className="form-select" value={form.clientId} onChange={(e) => setForm((p) => ({ ...p, clientId: e.target.value }))} disabled={isSaving} required>
                                <option value="">Seleccionar cliente...</option>
                                {clients.map((client) => (
                                    <option key={client.id} value={client.id}>
                                        {client.name} {client.identifier ? `(${client.identifier})` : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-6">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                                <label className="form-label mb-0">Servicio del catálogo (opcional)</label>
                                {onQuickCreateService && (
                                    <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={onQuickCreateService}>
                                        + Nuevo servicio
                                    </button>
                                )}
                            </div>
                            <select className="form-select" value={form.serviceProductId} onChange={(e) => handleServiceCatalogChange(e.target.value)} disabled={isSaving}>
                                <option value="">— Seleccionar o escribir abajo —</option>
                                {catalogServices.map((srv) => (
                                    <option key={srv.id} value={srv.id}>
                                        {srv.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label required">Trabajo / Servicio realizado</label>
                            <input type="text" className="form-control" placeholder="Ej: Limpieza hogar profundo" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} disabled={isSaving} required />
                        </div>

                        <div className="col-6 col-md-3">
                            <label className="form-label required">Fecha</label>
                            <input type="date" className="form-control" value={form.serviceDate} onChange={(e) => setForm((p) => ({ ...p, serviceDate: e.target.value }))} disabled={isSaving} required />
                        </div>

                        <div className="col-6 col-md-3">
                            <label className="form-label">Estado</label>
                            <select className="form-select" value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))} disabled={isSaving}>
                                {SERVICE_ORDER_STATUS_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {branches.length > 0 && (
                            <div className="col-12 col-md-4">
                                <label className="form-label">Sucursal</label>
                                <select className="form-select" value={form.branchId} onChange={(e) => setForm((p) => ({ ...p, branchId: e.target.value }))} disabled={isSaving}>
                                    {branches.map((b) => (
                                        <option key={b.id} value={b.id}>
                                            {b.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="col-12 col-md-4">
                            <label className="form-label">Precio cobrado al cliente</label>
                            <input type="number" min="0" step="1" className="form-control" value={form.servicePrice} onChange={(e) => setForm((p) => ({ ...p, servicePrice: e.target.value }))} disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-4 d-flex align-items-end">
                            <label className="form-check form-switch mb-2">
                                <input type="checkbox" className="form-check-input" checked={form.deductStock} onChange={(e) => setForm((p) => ({ ...p, deductStock: e.target.checked }))} disabled={isSaving} />
                                <span className="form-check-label">Descontar insumos del stock</span>
                            </label>
                        </div>

                        <div className="col-12">
                            <label className="form-label">Detalle / Observaciones</label>
                            <textarea className="form-control" rows={2} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} disabled={isSaving} />
                        </div>
                    </div>

                    {/* Productos / Insumos utilizados */}
                    <div className="border-top pt-3">
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                            <h4 className="mb-0">Productos / Insumos utilizados</h4>
                            <div className="d-flex gap-2">
                                {onQuickCreateProduct && (
                                    <Button type="button" variant="outline-secondary" size="sm" onClick={onQuickCreateProduct}>
                                        + Nuevo producto
                                    </Button>
                                )}
                                <Button type="button" variant="outline-primary" size="sm" onClick={handleAddItemRow} className="d-inline-flex align-items-center gap-1">
                                    <IconPlus size={14} />
                                    <span>Agregar insumo</span>
                                </Button>
                            </div>
                        </div>

                        {form.items.length === 0 ? (
                            <div className="text-muted small py-2">Sin productos asociados. Haz clic en «Agregar insumo» si utilizaste materiales en este trabajo.</div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-sm table-vcenter">
                                    <thead>
                                        <tr>
                                            <th>Producto / Insumo</th>
                                            <th style={{ width: 100 }}>Cantidad</th>
                                            <th style={{ width: 180 }}>Unidad</th>
                                            <th style={{ width: 120 }}>Costo Unit.</th>
                                            <th style={{ width: 115 }} className="text-end">
                                                Subtotal
                                            </th>
                                            <th style={{ width: 40 }} />
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {form.items.map((row, idx) => (
                                            <tr key={idx}>
                                                <td>
                                                    <select className="form-select form-select-sm" value={row.productId} onChange={(e) => handleItemChange(idx, "productId", e.target.value)} required>
                                                        <option value="">Seleccionar producto...</option>
                                                        {supplyProducts.map((p) => (
                                                            <option key={p.id} value={p.id}>
                                                                {p.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td>
                                                    <input type="number" min="0.001" step="any" className="form-control form-control-sm" value={row.quantity} onChange={(e) => handleItemChange(idx, "quantity", e.target.value)} required />
                                                </td>
                                                <td>
                                                    <div className="d-flex flex-column gap-1">
                                                        <select className="form-select form-select-sm" value={row.unitSelect} onChange={(e) => handleItemChange(idx, "unitSelect", e.target.value)}>
                                                            {PRODUCT_UNIT_OPTIONS.map((opt) => (
                                                                <option key={opt.value} value={opt.value}>
                                                                    {opt.label}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        {row.unitSelect === "otro" && <input type="text" className="form-control form-control-sm" placeholder="Escribir unidad..." value={row.unit} onChange={(e) => handleItemChange(idx, "unit", e.target.value)} required />}
                                                    </div>
                                                </td>
                                                <td>
                                                    <input type="number" min="0" step="1" className="form-control form-control-sm" value={row.unitCost} onChange={(e) => handleItemChange(idx, "unitCost", e.target.value)} />
                                                </td>
                                                <td className="text-end fw-medium">{formatCurrency((Number(row.quantity) || 0) * (Number(row.unitCost) || 0))}</td>
                                                <td className="text-end">
                                                    <button type="button" className="btn btn-icon btn-sm btn-ghost-danger" onClick={() => handleRemoveItemRow(idx)}>
                                                        <IconTrash size={15} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div className="d-flex justify-content-end gap-4 pt-2 border-top small">
                            <div>
                                Costo insumos: <strong>{formatCurrency(materialsCost)}</strong>
                            </div>
                            <div>
                                Margen estimado: <strong className={estimatedProfit >= 0 ? "text-success" : "text-danger"}>{formatCurrency(estimatedProfit)}</strong>
                            </div>
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2 flex-shrink-0">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" disabled={isSaving}>
                        {isSaving ? "Guardando..." : isEditing ? "Actualizar Servicio" : "Guardar Servicio"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
