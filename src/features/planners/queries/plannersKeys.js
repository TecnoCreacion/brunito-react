export const plannersKeys = {
    all: ["planners"],
    lists: () => [...plannersKeys.all, "list"],
    list: (userId, filters = {}) => [...plannersKeys.lists(), Number(userId), filters],
    details: () => [...plannersKeys.all, "detail"],
    detail: (id) => [...plannersKeys.details(), String(id)],

    fixedTasks: () => [...plannersKeys.all, "fixed-tasks"],
    fixedTasksByUser: (userId) => [...plannersKeys.fixedTasks(), Number(userId)],

    tags: () => [...plannersKeys.all, "tags"],
    tagsByUser: (userId) => [...plannersKeys.tags(), Number(userId)],

    importantDatesAll: () => [...plannersKeys.all, "importantDates"],
    importantDates: (userId) => [...plannersKeys.importantDatesAll(), Number(userId)],
};
