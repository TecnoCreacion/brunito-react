import { useState, useMemo, useCallback } from "react";
import moment from "moment";
import { usePlanner } from "./usePlanner";
import { usePlannerSidebar } from "./usePlannerSidebar";
import { useCalendarControls } from "./useCalendarControls";
import { useCreateFixedTaskMutation } from "../mutations/useCreateFixedTaskMutation";
import { useUpdateFixedTaskMutation } from "../mutations/useUpdateFixedTaskMutation";
import { useScheduleTasksForWeekMutation } from "../mutations/useScheduleTasksForWeekMutation";
import { useDeletePlannerMutation } from "../mutations/useDeletePlannerMutation";
import { useReorderPlannerEventsMutation } from "../mutations/useReorderPlannerEventsMutation";
import { useImportantDatesQuery } from "../queries/useImportantDatesQuery";
import { useCreateImportantDateMutation } from "../mutations/useCreateImportantDateMutation";
import { useUpdateImportantDateMutation } from "../mutations/useUpdateImportantDateMutation";
import { useDeleteImportantDateMutation } from "../mutations/useDeleteImportantDateMutation";
import { projectImportantDatesToCalendarEvents } from "../models/plannerImportantDateModel";
import { PLANNER_DEFAULT_VIEW } from "../constants/plannerConstants";

export const usePlannersManagement = (userId) => {
    const calendarControls = useCalendarControls(PLANNER_DEFAULT_VIEW);
    const [selectedTags, setSelectedTags] = useState([]);

    const { events = [], isLoading: isLoadingEvents, isError } = usePlanner(userId);
    const { fixedTasks = [], tags = [], isLoading: isLoadingSidebar } = usePlannerSidebar(userId);

    const { mutateAsync: createFixedTask, isPending: isCreatingFixedTask } = useCreateFixedTaskMutation(userId);
    const { mutateAsync: updateFixedTask, isPending: isUpdatingFixedTask } = useUpdateFixedTaskMutation(userId);
    const { mutateAsync: scheduleTasksForWeek, isPending: isSchedulingWeek } = useScheduleTasksForWeekMutation(userId);
    const { mutateAsync: deletePlannerEvent, isPending: isDeletingEvent } = useDeletePlannerMutation(userId);
    const { mutateAsync: reorderDayEvents } = useReorderPlannerEventsMutation(userId);

    const { data: importantDates = [], isLoading: isLoadingImportantDates } = useImportantDatesQuery(userId);
    const { mutateAsync: createImportantDate, isPending: isCreatingImportantDate } = useCreateImportantDateMutation(userId);
    const { mutateAsync: updateImportantDate, isPending: isUpdatingImportantDate } = useUpdateImportantDateMutation(userId);
    const { mutateAsync: deleteImportantDate, isPending: isDeletingImportantDate } = useDeleteImportantDateMutation(userId);

    const filteredEvents = useMemo(() => {
        if (selectedTags.length === 0) return events;

        return events.filter((event) => {
            const eventTags = event.tags ?? [];
            return eventTags.some((tag) => selectedTags.includes(tag.id));
        });
    }, [events, selectedTags]);

    // Cero snake_case en la UI: usa la propiedad normalizada del modelo
    const manualFixedTasks = useMemo(() => {
        return fixedTasks.filter((task) => task.isManual ?? !task.rotationWeek);
    }, [fixedTasks]);

    const toggleTag = useCallback((tagId) => {
        setSelectedTags((prev) => (prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]));
    }, []);

    const clearTags = useCallback(() => setSelectedTags([]), []);

    const saveFixedTask = async (formData) => {
        if (formData.id) {
            return await updateFixedTask({ id: formData.id, data: formData });
        }
        return await createFixedTask(formData);
    };

    const focusEventInAgenda = useCallback(
        (event) => {
            calendarControls.changeDate(new Date(event.start));
            if (calendarControls.currentView !== "agenda") {
                calendarControls.changeView("agenda");
            }
        },
        [calendarControls],
    );

    const projectedImportantEvents = useMemo(() => {
        return projectImportantDatesToCalendarEvents(importantDates, calendarControls.currentDate);
    }, [importantDates, calendarControls.currentDate]);

    const combinedEvents = useMemo(() => {
        const baseEvents = [...events, ...projectedImportantEvents];
        if (selectedTags.length === 0) return baseEvents;

        return baseEvents.filter((event) => {
            const eventTags = event.tags ?? [];
            return eventTags.some((tag) => selectedTags.includes(tag.id));
        });
    }, [events, projectedImportantEvents, selectedTags]);

    const saveImportantDate = async (formData) => {
        if (formData.id) {
            return await updateImportantDate({ id: formData.id, data: formData });
        }
        return await createImportantDate(formData);
    };

    const formatSlotDate = (dateValue = new Date()) => moment(dateValue).format("YYYY-MM-DD");
    const getIsoWeekYear = (dateValue) => moment(dateValue).isoWeekYear();

    return {
        calendarControls,
        events: combinedEvents,
        fixedTasks,
        manualFixedTasks,
        tags,
        selectedTags,
        toggleTag,
        clearTags,

        isLoadingEvents,
        isLoadingSidebar: isLoadingSidebar || isLoadingImportantDates,
        isError,
        isSavingFixedTask: isCreatingFixedTask || isUpdatingFixedTask,
        isSchedulingWeek,
        isDeletingEvent,

        saveFixedTask,
        scheduleTasksForWeek,
        deletePlannerEvent,
        reorderDayEvents,
        focusEventInAgenda,
        formatSlotDate,
        getIsoWeekYear,

        importantDates,
        isSavingImportantDate: isCreatingImportantDate || isUpdatingImportantDate,
        isDeletingImportantDate,
        saveImportantDate,
        deleteImportantDate,
    };
};
