import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconPhotoPlus, IconStar, IconStarFilled, IconTrash } from "@tabler/icons-react";
import { INITIAL_PRODUCT_FORM } from "../models/productModel";
import { PRODUCT_TYPES, PRODUCT_UNITS } from "../constants/productConstants";

export const ProductFormModal = ({ isOpen, onClose, initialData = null, branches = [], defaultBranchId = null, onSubmit, onSetCoverImage, onDeleteExistingImage, isSaving = false, isUpdatingImages = false }) => {
    const isEditing = Boolean(initialData?.id);
    const [formData, setFormData] = useState(INITIAL_PRODUCT_FORM);
    const [existingImages, setExistingImages] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isOpen) return;
        setErrors({});

        if (initialData?.id) {
            const targetBranchId = defaultBranchId || initialData.originBranchId || branches[0]?.id || "";
            const branchStock = (initialData.stocks ?? []).find((s) => Number(s.branchId) === Number(targetBranchId));
            const branchPrice = (initialData.prices ?? []).find((p) => Number(p.branchId) === Number(targetBranchId));

            setFormData({
                branchId: targetBranchId ? String(targetBranchId) : "",
                sku: initialData.sku ?? "",
                barcode: initialData.barcode ?? "",
                name: initialData.name ?? "",
                brand: initialData.brand ?? "",
                unit: initialData.unit ?? "unidad",
                productType: initialData.productType ?? "merchandise",
                price: branchPrice ? String(branchPrice.price) : String(initialData.priceSale ?? ""),
                priceCost: branchPrice?.priceCost !== null && branchPrice?.priceCost !== undefined ? String(branchPrice.priceCost) : String(initialData.pricePurchase ?? ""),
                initialStock: "0",
                minStock: branchStock ? String(branchStock.minStock) : "0",
                location: branchStock?.location ?? "",
                description: initialData.description ?? "",
                status: Boolean(initialData.status ?? true),
                isPublished: Boolean(initialData.isPublished ?? false),
                images: [],
            });
            setExistingImages(initialData.images ?? []);
        } else {
            const mainBranch = branches.find((b) => b.isMain) ?? branches[0];
            setFormData({
                ...INITIAL_PRODUCT_FORM,
                branchId: defaultBranchId ? String(defaultBranchId) : mainBranch ? String(mainBranch.id) : "",
            });
            setExistingImages([]);
        }
    }, [isOpen, initialData, branches, defaultBranchId]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const handleFilesChange = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        setFormData((prev) => ({ ...prev, images: [...prev.images, ...files] }));
        e.target.value = "";
    };

    const handleRemoveNewFile = (index) => {
        setFormData((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index),
        }));
    };

    const handleSetCover = async (imageId) => {
        if (!initialData?.id || !onSetCoverImage) return;
        const updated = await onSetCoverImage({ productId: initialData.id, imageId });
        if (updated?.images) setExistingImages(updated.images);
    };

    const handleDeleteImage = async (imageId) => {
        if (!initialData?.id || !onDeleteExistingImage) return;
        const updated = await onDeleteExistingImage({ productId: initialData.id, imageId });
        if (updated?.images) setExistingImages(updated.images);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            const apiErrors = err?.response?.data?.errors;
            if (apiErrors) {
                setErrors(apiErrors);
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable disableClose={isSaving}>
            <Modal.Header>{isEditing ? `Editar producto: ${initialData.name}` : "Nuevo Producto / Insumo"}</Modal.Header>

            <form onSubmit={handleSubmit} className="d-flex flex-column flex-grow-1 overflow-hidden">
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-12 col-md-8">
                            <label className="form-label required">Nombre del producto</label>
                            <input type="text" className={`form-control ${errors.name ? "is-invalid" : ""}`} value={formData.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="Ej: Notebook Lenovo ThinkPad T14 / Resma Papel Carta" disabled={isSaving} required />
                            {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label required">Tipo de ítem</label>
                            <select className={`form-select ${errors.product_type ? "is-invalid" : ""}`} value={formData.productType} onChange={(e) => handleChange("productType", e.target.value)} disabled={isSaving}>
                                {PRODUCT_TYPES.map((t) => (
                                    <option key={t.value} value={t.value}>
                                        {t.label}
                                    </option>
                                ))}
                            </select>
                            {errors.product_type && <div className="invalid-feedback">{errors.product_type[0]}</div>}
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">SKU / Código interno</label>
                            <input type="text" className={`form-control ${errors.sku ? "is-invalid" : ""}`} value={formData.sku} onChange={(e) => handleChange("sku", e.target.value)} placeholder="PRD-001" disabled={isSaving} />
                            {errors.sku && <div className="invalid-feedback">{errors.sku[0]}</div>}
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Código de barras</label>
                            <input type="text" className={`form-control ${errors.barcode ? "is-invalid" : ""}`} value={formData.barcode} onChange={(e) => handleChange("barcode", e.target.value)} placeholder="7801234567890" disabled={isSaving} />
                            {errors.barcode && <div className="invalid-feedback">{errors.barcode[0]}</div>}
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Marca</label>
                            <input type="text" className="form-control" value={formData.brand} onChange={(e) => handleChange("brand", e.target.value)} placeholder="Ej: Lenovo, HP, Genérico" disabled={isSaving} />
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">{isEditing ? "Sucursal (precio / stock mín.)" : "Sucursal inicial"}</label>
                            <select className="form-select" value={formData.branchId} onChange={(e) => handleChange("branchId", e.target.value)} disabled={isSaving}>
                                {branches.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name} {b.isMain ? "(Casa Matriz)" : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Unidad de medida</label>
                            <select className="form-select" value={formData.unit} onChange={(e) => handleChange("unit", e.target.value)} disabled={isSaving}>
                                {PRODUCT_UNITS.map((u) => (
                                    <option key={u.value} value={u.value}>
                                        {u.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-12 col-md-4">
                            <label className="form-label">Ubicación en bodega</label>
                            <input type="text" className="form-control" value={formData.location} onChange={(e) => handleChange("location", e.target.value)} placeholder="Ej: Pasillo B - Estante 3" disabled={isSaving} />
                        </div>

                        <div className="col-6 col-md-3">
                            <label className="form-label">Costo compra</label>
                            <input type="number" step="0.01" min="0" className="form-control" value={formData.priceCost} onChange={(e) => handleChange("priceCost", e.target.value)} placeholder="0" disabled={isSaving} />
                        </div>

                        <div className="col-6 col-md-3">
                            <label className="form-label">Precio venta</label>
                            <input type="number" step="0.01" min="0" className="form-control" value={formData.price} onChange={(e) => handleChange("price", e.target.value)} placeholder="0" disabled={isSaving} />
                        </div>

                        {!isEditing && (
                            <div className="col-6 col-md-3">
                                <label className="form-label">Stock inicial</label>
                                <input type="number" step="0.001" min="0" className="form-control" value={formData.initialStock} onChange={(e) => handleChange("initialStock", e.target.value)} disabled={isSaving} />
                            </div>
                        )}

                        <div className={isEditing ? "col-12 col-md-6" : "col-6 col-md-3"}>
                            <label className="form-label">Stock mínimo alerta</label>
                            <input type="number" step="0.001" min="0" className="form-control" value={formData.minStock} onChange={(e) => handleChange("minStock", e.target.value)} disabled={isSaving} />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Descripción</label>
                            <textarea className="form-control" rows="2" value={formData.description} onChange={(e) => handleChange("description", e.target.value)} placeholder="Especificaciones técnicas, notas internas o detalles del producto..." disabled={isSaving} />
                        </div>

                        {/* Galería de Imágenes */}
                        <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <label className="form-label mb-0">Imágenes del producto</label>
                                <label className={`btn btn-sm btn-outline-primary mb-0 d-inline-flex align-items-center gap-1 ${isSaving ? "disabled" : "cursor-pointer"}`}>
                                    <IconPhotoPlus size={15} />
                                    <span>Agregar fotos</span>
                                    <input type="file" accept="image/*" multiple className="d-none" onChange={handleFilesChange} disabled={isSaving} />
                                </label>
                            </div>

                            {existingImages.length > 0 && (
                                <div className="row g-2 mb-2">
                                    {existingImages.map((img) => (
                                        <div key={img.id} className="col-4 col-sm-3 col-md-2">
                                            <div className={`border rounded p-1 position-relative ${img.isCover ? "border-primary border-2" : ""}`}>
                                                <img src={img.url} alt={img.originalName || "Producto"} className="w-100 rounded" style={{ height: "72px", objectFit: "cover" }} />
                                                <div className="d-flex justify-content-between align-items-center mt-1">
                                                    <button type="button" className={`btn btn-xs p-1 ${img.isCover ? "text-warning" : "text-muted"}`} title={img.isCover ? "Imagen de portada" : "Marcar como portada"} disabled={isSaving || isUpdatingImages || img.isCover} onClick={() => handleSetCover(img.id)}>
                                                        {img.isCover ? <IconStarFilled size={14} /> : <IconStar size={14} />}
                                                    </button>
                                                    <button type="button" className="btn btn-xs p-1 text-danger" title="Eliminar imagen" disabled={isSaving || isUpdatingImages} onClick={() => handleDeleteImage(img.id)}>
                                                        <IconTrash size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {formData.images.length > 0 && (
                                <div className="d-flex flex-wrap gap-2">
                                    {formData.images.map((file, idx) => (
                                        <span key={`${file.name}-${idx}`} className="badge bg-azure-lt d-inline-flex align-items-center gap-2 py-2 px-2">
                                            <span className="text-truncate" style={{ maxWidth: "160px" }}>
                                                {file.name}
                                            </span>
                                            <button type="button" className="btn-close btn-close-sm" aria-label="Quitar" disabled={isSaving} onClick={() => handleRemoveNewFile(idx)} />
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="col-12 d-flex flex-wrap gap-4 pt-1">
                            <label className="form-check form-switch mb-0">
                                <input className="form-check-input" type="checkbox" checked={formData.status} onChange={(e) => handleChange("status", e.target.checked)} disabled={isSaving} />
                                <span className="form-check-label">Producto activo</span>
                            </label>

                            <label className="form-check form-switch mb-0">
                                <input className="form-check-input" type="checkbox" checked={formData.isPublished} onChange={(e) => handleChange("isPublished", e.target.checked)} disabled={isSaving} />
                                <span className="form-check-label">Disponible en catálogo público</span>
                            </label>
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer className="justify-content-end gap-2">
                    <Button type="button" variant="outline-secondary" onClick={onClose} disabled={isSaving}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="primary" loading={isSaving}>
                        {isEditing ? "Guardar cambios" : "Registrar producto"}
                    </Button>
                </Modal.Footer>
            </form>
        </Modal>
    );
};
