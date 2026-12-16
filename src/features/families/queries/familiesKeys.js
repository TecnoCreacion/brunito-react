export const familiesKeys = {
    all: ["families"],
    lists: () => [...familiesKeys.all, "list"],
    details: () => [...familiesKeys.all, "detail"],
    detail: (id) => [...familiesKeys.details(), String(id)],
};
