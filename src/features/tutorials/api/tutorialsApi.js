import { apiClient } from "@/config/axios";

export const tutorialsApi = {
    getProgress: () => apiClient.get("/tutorials"),
    completeTutorial: (payload) => apiClient.post("/tutorials/complete", payload),
    resetTutorial: (tourKey) => apiClient.delete(`/tutorials/${tourKey}/reset`),
};
