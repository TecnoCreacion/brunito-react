import { tutorialsApi } from "../api/tutorialsApi";
import { tutorialAdapter } from "../adapters/tutorialAdapter";

export const tutorialService = {
    async getProgress() {
        const { data } = await tutorialsApi.getProgress();
        return tutorialAdapter.toFrontendList(data?.data ?? data);
    },

    async completeTutorial(payload) {
        const body = tutorialAdapter.toBackendComplete(payload);
        const { data } = await tutorialsApi.completeTutorial(body);
        return tutorialAdapter.toFrontend(data?.data ?? data);
    },

    async resetTutorial(tourKey) {
        await tutorialsApi.resetTutorial(tourKey);
        return true;
    },
};
