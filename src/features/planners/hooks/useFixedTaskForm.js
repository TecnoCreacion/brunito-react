import { useState, useEffect } from "react";
import { INITIAL_FIXED_TASK_FORM } from "../models/plannerFixedTaskModel";
import { plannerTagAdapter } from "../adapters/plannerTagAdapter";

const DEFAULT_SCHEDULE = { daysOfWeek: [], startTime: "09:00", endTime: "18:00" };

export const useFixedTaskForm = ({ initialData = null, isOpen = false, onSubmitCallback }) => {
    const [formData, setFormData] = useState(INITIAL_FIXED_TASK_FORM);
    const [step, setStep] = useState(1);

    useEffect(() => {
        if (!isOpen) return;

        if (initialData) {
            const firstRule = initialData.rules?.[0] || {};
            const mappedSchedules =
                Array.isArray(initialData.rules) && initialData.rules.length > 0
                    ? initialData.rules.map((r) => ({
                          daysOfWeek: Array.isArray(r.daysOfWeek) ? r.daysOfWeek : [],
                          startTime: r.startTime || "09:00",
                          endTime: r.endTime || "18:00",
                      }))
                    : [{ ...DEFAULT_SCHEDULE }];

            setFormData({
                title: initialData.title || "",
                description: initialData.description || "",
                recurrenceType: initialData.recurrenceType || "work_shift",
                rotationWeek: firstRule.rotationWeek || "all",
                schedules: mappedSchedules,
                dayOfMonth: firstRule.dayOfMonth ?? 1,
                requiresBusinessDay: Boolean(firstRule.requiresBusinessDay ?? false),
                status: Boolean(initialData.status ?? true),
                tags: Array.isArray(initialData.tags) ? initialData.tags : [],
            });
            setStep(2);
        } else {
            setFormData(INITIAL_FIXED_TASK_FORM);
            setStep(1);
        }
    }, [isOpen, initialData]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleAddSchedule = () => {
        setFormData((prev) => ({
            ...prev,
            schedules: [...prev.schedules, { ...DEFAULT_SCHEDULE }],
        }));
    };

    const handleRemoveSchedule = (index) => {
        setFormData((prev) => ({
            ...prev,
            schedules: prev.schedules.filter((_, i) => i !== index),
        }));
    };

    const handleScheduleChange = (index, field, value) => {
        setFormData((prev) => {
            const updated = [...prev.schedules];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, schedules: updated };
        });
    };

    const handleToggleDay = (index, dayId) => {
        setFormData((prev) => {
            const updated = [...prev.schedules];
            const currentDays = updated[index].daysOfWeek || [];
            const nextDays = currentDays.includes(dayId) ? currentDays.filter((d) => d !== dayId) : [...currentDays, dayId];

            updated[index] = { ...updated[index], daysOfWeek: nextDays };
            return { ...prev, schedules: updated };
        });
    };

    const handleAddTag = (tagInput) => {
        const normalized = plannerTagAdapter.toFrontend(tagInput);
        if (!normalized) return;

        setFormData((prev) => {
            const exists = prev.tags.some((t) => t.name.toLowerCase() === normalized.name.toLowerCase());
            if (exists) return prev;
            return {
                ...prev,
                tags: [...prev.tags, { ...normalized, id: normalized.id ?? `temp-${Date.now()}` }],
            };
        });
    };

    const handleRemoveTag = (tagToRemove) => {
        const normalized = plannerTagAdapter.toFrontend(tagToRemove);
        if (!normalized) return;

        const targetName = normalized.name.toLowerCase();
        setFormData((prev) => ({
            ...prev,
            tags: prev.tags.filter((t) => t.name.toLowerCase() !== targetName),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmitCallback) {
            onSubmitCallback(formData);
        }
    };

    return {
        formData,
        step,
        setStep,
        handleChange,
        handleAddSchedule,
        handleRemoveSchedule,
        handleScheduleChange,
        handleToggleDay,
        handleNextStep: () => setStep(2),
        handleAddTag,
        handleRemoveTag,
        handleReset: () => {
            setFormData(INITIAL_FIXED_TASK_FORM);
            setStep(1);
        },
        handleSubmit,
        isEditing: Boolean(initialData?.id),
    };
};
