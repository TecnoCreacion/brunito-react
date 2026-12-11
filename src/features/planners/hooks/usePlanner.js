import { useMemo, useState } from "react";
import { usePlannersQuery } from "../queries/usePlannersQuery";
import { useCreatePlannerMutation } from "../mutations/useCreatePlannerMutation";
import { useUpdatePlannerMutation } from "../mutations/useUpdatePlannerMutation";
import { useDeletePlannerMutation } from "../mutations/useDeletePlannerMutation";
import { useReorderPlannerEventsMutation } from "../mutations/useReorderPlannerEventsMutation";

export const usePlanner = (userId, filters = {}) => {
    const [selectedTags, setSelectedTags] = useState([]);

    const { data: events = [], isLoading, isError, refetch } = usePlannersQuery(userId, filters);

    const { mutateAsync: createPlanner, isPending: isCreating } = useCreatePlannerMutation();
    const { mutateAsync: updatePlanner, isPending: isUpdating } = useUpdatePlannerMutation();
    const { mutateAsync: deletePlanner, isPending: isDeleting } = useDeletePlannerMutation();
    const { mutateAsync: reorderEvents, isPending: isReordering } = useReorderPlannerEventsMutation();

    const filteredEvents = useMemo(() => {
        if (!selectedTags.length) return events;

        return events.filter((event) => {
            const eventTagIds = (event.tags || []).map((t) => t.id);
            return selectedTags.some((tagId) => eventTagIds.includes(tagId));
        });
    }, [events, selectedTags]);

    const toggleTagFilter = (tagId) => {
        setSelectedTags((prev) => (prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]));
    };

    const clearTagFilters = () => setSelectedTags([]);

    return {
        events,
        filteredEvents,
        selectedTags,
        toggleTagFilter,
        clearTagFilters,

        isLoading,
        isError,
        refetch,

        createPlanner,
        updatePlanner,
        deletePlanner,
        reorderEvents,

        isCreating,
        isUpdating,
        isDeleting,
        isReordering,
    };
};
