export const expensesKeys = {
    all: ["expenses"],
    lists: () => [...expensesKeys.all, "list"],
    list: (filters) => [...expensesKeys.lists(), filters],
    summaries: () => [...expensesKeys.all, "summary"],
    summary: (filters) => [...expensesKeys.summaries(), filters],
    annuals: () => [...expensesKeys.all, "annual"],
    annual: (filters) => [...expensesKeys.annuals(), filters],
};
