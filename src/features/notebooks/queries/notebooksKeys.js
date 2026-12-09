export const notebooksKeys = {
    all: ["notebooks"],
    lists: () => [...notebooksKeys.all, "list"],
    list: (filters = {}) => [...notebooksKeys.lists(), filters],
    trashed: (userId) => [...notebooksKeys.all, "trashed", Number(userId)],
    details: () => [...notebooksKeys.all, "detail"],
    detail: (id) => [...notebooksKeys.details(), Number(id)],
};
