import { useState, useEffect } from "react";
import { useScheduleTasksForWeekMutation } from "../mutations/useScheduleTasksForWeekMutation";

export const useWeekTasksForm = ({ fixedTasks = [], weekStart, isOpen, onClose }) => {
    const [selectedTaskIds, setSelectedTaskIds] = useState([]);
    const [errors, setErrors] = useState({});

    const { mutateAsync: scheduleWeek, isPending: isScheduling } = useScheduleTasksForWeekMutation();

    useEffect(() => {
        if (!isOpen) return;
        const activeIds = fixedTasks.filter((t) => t.status).map((t) => t.id);
        setSelectedTaskIds(activeIds);
        setErrors({});
    }, [isOpen, fixedTasks]);

    const toggleTask = (taskId) => {
        setSelectedTaskIds((prev) => (prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]));
    };

    const selectAll = () => setSelectedTaskIds(fixedTasks.map((t) => t.id));
    const clearAll = () => setSelectedTaskIds([]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        if (!selectedTaskIds.length) {
            setErrors({ general: "Selecciona al menos una tarea fija para programar." });
            return;
        }

        try {
            await scheduleWeek({
                week_start: weekStart,
                fixed_task_ids: selectedTaskIds,
            });
            if (onClose) onClose();
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: "Error al programar las tareas de la semana." });
            }
        }
    };

    return {
        selectedTaskIds,
        toggleTask,
        selectAll,
        clearAll,
        errors,
        isScheduling,
        handleSubmit,
    };
};
