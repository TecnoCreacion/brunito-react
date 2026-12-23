export const servicesKeys = {
    all: ["service-orders"],
    lists: () => [...servicesKeys.all, "list"],
    list: (filters) => [...servicesKeys.lists(), filters],
    details: () => [...servicesKeys.all, "detail"],
    detail: (id) => [...servicesKeys.details(), String(id)],
};
