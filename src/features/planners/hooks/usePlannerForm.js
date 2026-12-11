import { useState, useEffect, useMemo } from "react";
import { useCreatePlannerMutation } from "../mutations/useCreatePlannerMutation";
import { useUpdatePlannerMutation } from "../mutations/useUpdatePlannerMutation";
import { usePlannerTagsQuery } from "../queries/usePlannerTagsQuery";
import { plannerTagAdapter } from "../adapters/plannerTagAdapter";
import { INITIAL_PLANNER_FORM } from "../models/plannerModel";

const DEFAULT_RECOMMENDED_TAGS = [
    { id: "rec-importante", name: "Importante", color: "danger" },
    { id: "rec-medico", name: "Médico", color: "info" },
    { id: "rec-trabajo", name: "Trabajo", color: "primary" },
    { id: "rec-familia", name: "Familia", color: "success" },
    { id: "rec-urgente", name: "Urgente", color: "warning" },
    { id: "rec-reunion", name: "Reunión", color: "secondary" },
    { id: "rec-proyecto", name: "Proyecto", color: "dark" },
];

export const usePlannerForm = ({ initialData, selectedDate, userId, onClose }) => {
    const isEditing = Boolean(initialData?.id);

    const [formData, setFormData] = useState(INITIAL_PLANNER_FORM);
    const [errors, setErrors] = useState({});

    const { data: userSavedTags = [] } = usePlannerTagsQuery(userId);
    const { mutateAsync: createPlanner, isPending: isCreating } = useCreatePlannerMutation();
    const { mutateAsync: updatePlanner, isPending: isUpdating } = useUpdatePlannerMutation();
    const isPending = isCreating || isUpdating;

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || "",
                description: initialData.description || "",
                startDate: initialData.startDate || "",
                startTime: initialData.allDay ? "" : initialData.startTime || "",
                endDate: initialData.endDate || "",
                endTime: initialData.allDay ? "" : initialData.endTime || "",
                allDay: Boolean(initialData.allDay),
                status: Boolean(initialData.status),
                tags: Array.isArray(initialData.tags) ? initialData.tags : [],
            });
        } else {
            setFormData({
                ...INITIAL_PLANNER_FORM,
                startDate: selectedDate || "",
                startTime: "",
                endDate: "",
                endTime: "",
            });
        }
        setErrors({});
    }, [initialData, selectedDate]);

    const updateField = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const availableTags = useMemo(() => {
        const mergedMap = new Map();

        userSavedTags.forEach((tag) => {
            if (tag?.name) {
                mergedMap.set(tag.name.toLowerCase(), tag);
            }
        });

        DEFAULT_RECOMMENDED_TAGS.forEach((recTag) => {
            const key = recTag.name.toLowerCase();
            if (!mergedMap.has(key)) {
                mergedMap.set(key, recTag);
            }
        });

        const selectedNames = new Set(formData.tags.map((t) => t.name.toLowerCase()));
        return Array.from(mergedMap.values()).filter((tag) => !selectedNames.has(tag.name.toLowerCase()));
    }, [userSavedTags, formData.tags]);

    const handleAddTag = (tagInput) => {
        const normalized = plannerTagAdapter.toFrontend(tagInput);
        if (!normalized) return;

        const exists = formData.tags.some((t) => t.name.toLowerCase() === normalized.name.toLowerCase());
        if (exists) return;

        const existingMatch = availableTags.find((t) => t.name.toLowerCase() === normalized.name.toLowerCase());
        const tagToAdd = existingMatch ? { ...existingMatch, color: existingMatch.color || normalized.color } : { ...normalized, id: `temp-${Date.now()}` };

        setFormData((prev) => ({ ...prev, tags: [...prev.tags, tagToAdd] }));
    };

    const handleRemoveTag = (tagToRemove) => {
        const normalized = plannerTagAdapter.toFrontend(tagToRemove);
        if (!normalized) return;

        const targetName = normalized.name.toLowerCase();
        setFormData((prev) => ({
            ...prev,
            tags: prev.tags.filter((t) => {
                if (typeof t.id === "number" && typeof normalized.id === "number") {
                    return t.id !== normalized.id;
                }
                return t.name.toLowerCase() !== targetName;
            }),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
            setErrors({ end_date: ["La fecha final no puede ser anterior a la fecha de inicio."] });
            return;
        }

        const isAllDay = !formData.startTime && !formData.endTime;
        const payload = {
            ...formData,
            allDay: isAllDay,
        };

        try {
            if (isEditing) {
                await updatePlanner({ id: initialData.id, data: payload });
            } else {
                await createPlanner(payload);
            }
            onClose();
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: "Error al guardar el recordatorio. Intenta nuevamente." });
            }
        }
    };

    return {
        formData,
        title: formData.title,
        setTitle: (val) => updateField("title", val),
        description: formData.description,
        setDescription: (val) => updateField("description", val),
        startDate: formData.startDate,
        setStartDate: (val) => updateField("startDate", val),
        startTime: formData.startTime,
        setStartTime: (val) => updateField("startTime", val),
        endDate: formData.endDate,
        setEndDate: (val) => updateField("endDate", val),
        endTime: formData.endTime,
        setEndTime: (val) => updateField("endTime", val),
        tags: formData.tags,
        availableTags,
        handleAddTag,
        handleRemoveTag,
        isPending,
        isEditing,
        errors,
        handleSubmit,
    };
};
