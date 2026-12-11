import { useFixedTasksQuery } from "../queries/useFixedTasksQuery";
import { usePlannerTagsQuery } from "../queries/usePlannerTagsQuery";
import { useCreateFixedTaskMutation } from "../mutations/useCreateFixedTaskMutation";
import { useUpdateFixedTaskMutation } from "../mutations/useUpdateFixedTaskMutation";
import { useDeleteFixedTaskMutation } from "../mutations/useDeleteFixedTaskMutation";
import { useScheduleTasksForWeekMutation } from "../mutations/useScheduleTasksForWeekMutation";

export const usePlannerSidebar = (userId) => {
    const { data: fixedTasks = [], isLoading: isLoadingTasks, isError: isErrorTasks } = useFixedTasksQuery(userId);

    const { data: tags = [], isLoading: isLoadingTags, isError: isErrorTags } = usePlannerTagsQuery(userId);

    const { mutateAsync: createFixedTask, isPending: isCreatingTask } = useCreateFixedTaskMutation();
    const { mutateAsync: updateFixedTask, isPending: isUpdatingTask } = useUpdateFixedTaskMutation();
    const { mutateAsync: deleteFixedTask, isPending: isDeletingTask } = useDeleteFixedTaskMutation();
    const { mutateAsync: scheduleWeek, isPending: isSchedulingWeek } = useScheduleTasksForWeekMutation();

    return {
        fixedTasks,
        tags,
        isLoading: isLoadingTasks || isLoadingTags,
        isError: isErrorTasks || isErrorTags,

        createFixedTask,
        updateFixedTask,
        deleteFixedTask,
        scheduleWeek,

        isSavingTask: isCreatingTask || isUpdatingTask,
        isDeletingTask,
        isSchedulingWeek,
    };
};
