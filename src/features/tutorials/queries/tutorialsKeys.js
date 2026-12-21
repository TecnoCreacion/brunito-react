export const tutorialsKeys = {
    all: ["tutorials"],
    progress: (userId) => [...tutorialsKeys.all, "progress", userId],
};
