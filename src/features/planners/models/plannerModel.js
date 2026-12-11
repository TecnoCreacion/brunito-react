export const createPlannerModel = (data = {}) => ({
    id: data.id ?? null,
    userId: data.userId ?? null,
    plannerResourceId: data.plannerResourceId ?? null,
    plannerFixedTaskId: data.plannerFixedTaskId ?? null,
    title: data.title ?? "",
    description: data.description ?? "",
    sortOrder: data.sortOrder !== null && data.sortOrder !== undefined ? Number(data.sortOrder) : null,
    // Objetos Date nativos requeridos por react-big-calendar
    start: data.start ?? null,
    end: data.end ?? null,
    // Strings formateados para inputs HTML (<input type="date"> / <input type="time">)
    startDate: data.startDate ?? "",
    startTime: data.startTime ?? "",
    endDate: data.endDate ?? "",
    endTime: data.endTime ?? "",
    allDay: Boolean(data.allDay ?? false),
    status: Boolean(data.status ?? false),
    tags: Array.isArray(data.tags) ? data.tags : [],
    fixedTask: data.fixedTask ?? null,
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
});

export const INITIAL_PLANNER_FORM = {
    title: "",
    description: "",
    startDate: "",
    startTime: "09:00",
    endDate: "",
    endTime: "10:00",
    allDay: false,
    status: false,
    tags: [],
};
