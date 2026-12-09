export const productsKeys = {
    all: ["products"],
    lists: () => [...productsKeys.all, "list"],
    list: (filters) => [...productsKeys.lists(), filters],
    details: () => [...productsKeys.all, "detail"],
    detail: (id) => [...productsKeys.details(), String(id)],
    movements: () => [...productsKeys.all, "movements"],
    movementsList: (filters) => [...productsKeys.movements(), filters],
    transfers: () => [...productsKeys.all, "transfers"],
    transfersList: (filters) => [...productsKeys.transfers(), filters],
};
