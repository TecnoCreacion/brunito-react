export const expensesKeys = {
    all: ["expenses"],
    lists: () => [...expensesKeys.all, "list"],
    list: (filters) => [...expensesKeys.lists(), filters],
    summaries: () => [...expensesKeys.all, "summary"],
    summary: (filters) => [...expensesKeys.summaries(), filters],
    annuals: () => [...expensesKeys.all, "annual"],
    annual: (filters) => [...expensesKeys.annuals(), filters],

    recurringAll: () => [...expensesKeys.all, "recurring"],
    recurringList: (params = {}) => [...expensesKeys.recurringAll(), "list", params],
    recurringHistory: (id) => [...expensesKeys.recurringAll(), "history", Number(id)],
};
