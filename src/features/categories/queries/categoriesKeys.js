export const categoriesKeys = {
    all: ["categories"],
    lists: () => [...categoriesKeys.all, "list"],
    list: (params = {}) => [...categoriesKeys.lists(), params],
    details: () => [...categoriesKeys.all, "detail"],
    detail: (id) => [...categoriesKeys.details(), Number(id)],
};
