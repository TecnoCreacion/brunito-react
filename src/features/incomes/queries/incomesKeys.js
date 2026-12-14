export const incomesKeys = {
    all: ["incomes"],
    lists: () => [...incomesKeys.all, "list"],
    list: (filters) => [...incomesKeys.lists(), filters],
};
