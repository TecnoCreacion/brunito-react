import { useState, useEffect, useMemo } from "react";

const INITIAL_FORM_STATE = {
    title: "",
    company_id: null,
    amount: "",
    taxes: "0",
    expense_date: new Date().toISOString().split("T")[0],
    is_fixed: false,
    document_type: "none",
    document_number: "",
    is_reimbursable: false,
    status: "paid",
    description: "",
};

export const useExpenseForm = ({ isOpen, initialData = null, defaultCompanyId = null, onSubmitAction, onClose }) => {
    const isEditing = Boolean(initialData?.id);
    const [formData, setFormData] = useState(INITIAL_FORM_STATE);
    const [errors, setErrors] = useState({});

    const getCurrentTime = () => new Date().toTimeString().slice(0, 5);
    const getTodayDate = () => new Date().toISOString().split("T")[0];

    useEffect(() => {
        if (!isOpen) return;

        if (initialData) {
            setFormData({
                title: initialData.title || "",
                company_id: initialData.companyId ?? null,
                amount: String(initialData.amount ?? ""),
                taxes: String(initialData.taxes ?? "0"),
                expense_date: initialData.expenseDate || getTodayDate(),
                expense_time: initialData.expenseTime || "",
                is_fixed: Boolean(initialData.isFixed),
                document_type: initialData.documentType || "none",
                document_number: initialData.documentNumber || "",
                is_reimbursable: Boolean(initialData.isReimbursable),
                status: initialData.status || "paid",
                description: initialData.description || "",
            });
        } else {
            setFormData({
                ...INITIAL_FORM_STATE,
                company_id: defaultCompanyId ?? null,
                expense_date: getTodayDate(),
                expense_time: getCurrentTime(),
            });
        }
        setErrors({});
    }, [isOpen, initialData, defaultCompanyId]);

    const calculatedTotal = useMemo(() => {
        const net = parseFloat(formData.amount) || 0;
        const tax = parseFloat(formData.taxes) || 0;
        return Math.max(0, net + tax);
    }, [formData.amount, formData.taxes]);

    const handleChange = (field, value) => {
        setFormData((prev) => {
            const next = { ...prev, [field]: value };
            // Si cambia a ámbito personal (company_id = null), desactiva reembolso empresarial
            if (field === "company_id" && !value) {
                next.is_reimbursable = false;
            }
            return next;
        });

        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        const payload = {
            ...formData,
            company_id: formData.company_id ? Number(formData.company_id) : null,
            amount: parseFloat(formData.amount) || 0,
            taxes: parseFloat(formData.taxes) || 0,
            total: calculatedTotal,
        };

        try {
            if (isEditing) {
                await onSubmitAction({ id: initialData.id, data: payload });
            } else {
                await onSubmitAction(payload);
            }
            onClose();
        } catch (err) {
            if (err?.response?.status === 422) {
                setErrors(err.response.data?.errors || {});
            } else {
                setErrors({ general: "No se pudo guardar el gasto. Intenta nuevamente." });
            }
        }
    };

    return {
        formData,
        calculatedTotal,
        isEditing,
        errors,
        handleChange,
        handleSubmit,
    };
};
