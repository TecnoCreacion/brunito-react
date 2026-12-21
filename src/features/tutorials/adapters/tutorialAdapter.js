import { createTutorialProgressModel } from "../models/tutorialProgressModel";

export const tutorialAdapter = {
    toFrontend(raw) {
        if (!raw) return null;

        return createTutorialProgressModel({
            tourKey: raw.tour_key,
            tourVersion: raw.tour_version,
            status: raw.status,
            completedAt: raw.completed_at,
        });
    },

    toFrontendList(rawList) {
        if (!Array.isArray(rawList)) return [];
        return rawList.map((item) => tutorialAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackendComplete({ tourKey, tourVersion = 1, status = "completed" }) {
        return {
            tour_key: tourKey,
            tour_version: tourVersion,
            status,
        };
    },
};
