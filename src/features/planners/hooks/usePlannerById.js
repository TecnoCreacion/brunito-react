import { usePlannerDetailQuery } from "../queries/usePlannerDetailQuery";

export const usePlannerById = (plannerId) => {
    const { data: planner = null, isLoading, isError, refetch } = usePlannerDetailQuery(plannerId);

    return {
        planner,
        isLoading,
        isError,
        refetch,
    };
};
