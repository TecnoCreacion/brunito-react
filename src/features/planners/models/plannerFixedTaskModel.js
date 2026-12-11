export const createPlannerFixedTaskModel = (data = {}) => ({
    id: data.id ?? null,
    userId: data.userId ?? null,
    title: data.title ?? "",
    description: data.description ?? "",
    recurrenceType: data.recurrenceType ?? "work_shift", // 'work_shift' | 'monthly_reminder'
    status: Boolean(data.status ?? true),
    rules: Array.isArray(data.rules) ? data.rules : [],
    tags: Array.isArray(data.tags) ? data.tags : [],
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
});

export const INITIAL_FIXED_TASK_FORM = {
    title: "",
    description: "",
    recurrenceType: "work_shift",
    rotationWeek: "all",
    schedules: [{ daysOfWeek: [1, 2, 3, 4, 5], startTime: "09:00", endTime: "18:00" }],
    dayOfMonth: 1,
    requiresBusinessDay: false,
    status: true,
    tags: [],
};
