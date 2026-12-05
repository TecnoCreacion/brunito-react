export const notificationKeys = {
    all: ["notifications"],
    list: (userId) => [...notificationKeys.all, "list", userId],
};
