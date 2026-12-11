import { createPlannerFixedTaskModel } from "../models/plannerFixedTaskModel";
import { plannerTagAdapter } from "./plannerTagAdapter";

const normalizeRotationWeek = (rawRotation) => {
    if (rawRotation === null || rawRotation === undefined || rawRotation === "" || rawRotation === "all") {
        return null;
    }
    if (rawRotation === "odd" || Number(rawRotation) === 1) return 1;
    if (rawRotation === "even" || Number(rawRotation) === 2) return 2;
    return null;
};

export const plannerFixedTaskAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        const rules = Array.isArray(entity.rules)
            ? entity.rules.map((rule) => ({
                  id: rule.id ?? null,
                  daysOfWeek: Array.isArray(rule.days_of_week) ? rule.days_of_week.map(Number) : [],
                  startTime: rule.start_time ? String(rule.start_time).substring(0, 5) : "",
                  endTime: rule.end_time ? String(rule.end_time).substring(0, 5) : "",
                  rotationWeek: rule.rotation_week !== null && rule.rotation_week !== undefined ? String(rule.rotation_week) : "",
                  dayOfMonth: rule.day_of_month !== null && rule.day_of_month !== undefined ? Number(rule.day_of_month) : null,
                  requiresBusinessDay: Boolean(rule.requires_business_day ?? false),
              }))
            : [];

        return createPlannerFixedTaskModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            title: entity.title ?? "",
            description: entity.description ?? "",
            recurrenceType: entity.recurrence_type ?? "work_shift",
            status: Boolean(entity.status ?? true),
            rules,
            tags: plannerTagAdapter.toFrontendList(entity.tags),
            createdAt: entity.created_at ?? null,
            updatedAt: entity.updated_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => plannerFixedTaskAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => {
        const recurrenceType = formData.recurrenceType || "work_shift";

        const basePayload = {
            title: String(formData.title ?? "").trim(),
            description: formData.description ? String(formData.description).trim() : null,
            recurrence_type: recurrenceType,
            status: formData.status !== undefined ? (formData.status ? 1 : 0) : 1,
            tags: Array.isArray(formData.tags) ? formData.tags.map((tag) => (typeof tag === "string" ? { name: tag.trim(), color: "primary" } : { name: String(tag.name ?? "").trim(), color: tag.color || "primary" })) : [],
        };

        if (recurrenceType === "work_shift") {
            return {
                ...basePayload,
                rotation_week: formData.recurrenceType === "work_shift" ? normalizeRotationWeek(formData.rotationWeek) : null,
                schedules: Array.isArray(formData.schedules)
                    ? formData.schedules.map((s) => ({
                          days_of_week: Array.isArray(s.daysOfWeek) ? s.daysOfWeek.map(Number) : [],
                          start_time: s.startTime,
                          end_time: s.endTime,
                      }))
                    : [],
            };
        }

        return {
            ...basePayload,
            day_of_month: Number(formData.dayOfMonth ?? 1),
            requires_business_day: Boolean(formData.requiresBusinessDay ?? false),
        };
    },
};
