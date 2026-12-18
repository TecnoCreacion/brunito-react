export const debtsKeys = {
    all: ["debts"],
    lists: () => [...debtsKeys.all, "list"],
    list: (filters) => [...debtsKeys.lists(), filters],
    summaries: () => [...debtsKeys.all, "summary"],
    summary: (filters) => [...debtsKeys.summaries(), filters],
    details: () => [...debtsKeys.all, "detail"],
    detail: (id) => [...debtsKeys.details(), String(id)],
    history: (id) => [...debtsKeys.detail(id), "history"],
};
