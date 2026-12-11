import { useState } from "react";
import { INITIAL_PLANNER_TAG_FORM } from "../models/plannerTagModel";
import { useCreatePlannerTagMutation } from "../mutations/useCreatePlannerTagMutation";
import { useDeletePlannerTagMutation } from "../mutations/useDeletePlannerTagMutation";

export const usePlannerTagForm = () => {
    const [formData, setFormData] = useState(INITIAL_PLANNER_TAG_FORM);
    const [errors, setErrors] = useState({});

    const { mutateAsync: createTag, isPending: isCreating } = useCreatePlannerTagMutation();
    const { mutateAsync: deleteTag, isPending: isDeleting } = useDeletePlannerTagMutation();

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleCreateTag = async (e) => {
        if (e) e.preventDefault();
        setErrors({});

        if (!formData.name.trim()) {
            setErrors({ name: ["El nombre de la etiqueta es obligatorio."] });
            return false;
        }

        try {
            await createTag(formData);
            setFormData(INITIAL_PLANNER_TAG_FORM);
            return true;
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: "No se pudo crear la etiqueta." });
            }
            return false;
        }
    };

    const handleDeleteTag = async (tagId) => {
        setErrors({});
        try {
            await deleteTag(tagId);
            return true;
        } catch {
            setErrors({ general: "No se pudo eliminar la etiqueta." });
            return false;
        }
    };

    return {
        formData,
        errors,
        isCreating,
        isDeleting,
        handleChange,
        handleCreateTag,
        handleDeleteTag,
    };
};
