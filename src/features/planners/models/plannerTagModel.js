export const createPlannerTagModel = (data = {}) => ({
    id: data.id ?? null,
    userId: data.userId ?? null,
    name: data.name ?? "",
    color: data.color ?? "primary",
    status: Boolean(data.status ?? true),
});

export const INITIAL_PLANNER_TAG_FORM = {
    name: "",
    color: "primary",
};
