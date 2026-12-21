export const createTutorialProgressModel = (data = {}) => ({
    tourKey: data.tourKey ?? "",
    tourVersion: Number(data.tourVersion ?? 1),
    status: data.status ?? "completed", // "completed" | "skipped"
    completedAt: data.completedAt ?? null,
});
