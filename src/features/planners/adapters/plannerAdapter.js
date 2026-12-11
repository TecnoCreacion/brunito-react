import { createPlannerModel } from "../models/plannerModel";
import { plannerTagAdapter } from "./plannerTagAdapter";

const parseSqlToLocalParts = (rawDate) => {
    if (!rawDate) return { dateObj: null, dateStr: "", timeStr: "" };

    if (rawDate instanceof Date && !Number.isNaN(rawDate.getTime())) {
        const y = rawDate.getFullYear();
        const m = String(rawDate.getMonth() + 1).padStart(2, "0");
        const d = String(rawDate.getDate()).padStart(2, "0");
        const hh = String(rawDate.getHours()).padStart(2, "0");
        const mm = String(rawDate.getMinutes()).padStart(2, "0");
        return {
            dateObj: rawDate,
            dateStr: `${y}-${m}-${d}`,
            timeStr: `${hh}:${mm}`,
        };
    }

    const normalized = String(rawDate).replace("T", " ").trim();
    const [datePart = "", timePart = "00:00:00"] = normalized.split(" ");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hours = 0, minutes = 0, seconds = 0] = timePart.split(":").map(Number);

    const dateObj = year && month && day ? new Date(year, month - 1, day, hours, minutes, seconds) : null;

    return {
        dateObj,
        dateStr: datePart,
        timeStr: timePart.substring(0, 5),
    };
};

export const plannerAdapter = {
    toFrontend: (raw) => {
        if (!raw) return null;

        const entity = raw.data && typeof raw.data === "object" && !Array.isArray(raw.data) ? raw.data : raw;

        const startParsed = parseSqlToLocalParts(entity.start_date);
        const endParsed = parseSqlToLocalParts(entity.end_date || entity.start_date);

        return createPlannerModel({
            id: entity.id ?? null,
            userId: entity.user_id ?? null,
            plannerResourceId: entity.planner_resource_id ?? null,
            plannerFixedTaskId: entity.planner_fixed_task_id ?? null,
            title: entity.title ?? "",
            description: entity.description ?? "",
            sortOrder: entity.sort_order ?? null,
            start: startParsed.dateObj,
            end: endParsed.dateObj,
            startDate: startParsed.dateStr,
            startTime: startParsed.timeStr,
            endDate: endParsed.dateStr,
            endTime: endParsed.timeStr,
            allDay: Boolean(entity.all_day ?? false),
            status: Boolean(entity.status ?? false),
            tags: plannerTagAdapter.toFrontendList(entity.tags),
            fixedTask: entity.fixed_task
                ? {
                      id: entity.fixed_task.id,
                      title: entity.fixed_task.title,
                      recurrenceType: entity.fixed_task.recurrence_type,
                  }
                : null,
            createdAt: entity.created_at ?? null,
            updatedAt: entity.updated_at ?? null,
        });
    },

    toFrontendList: (rawList) => {
        const items = Array.isArray(rawList) ? rawList : (rawList?.data ?? []);
        return items.map((item) => plannerAdapter.toFrontend(item)).filter(Boolean);
    },

    toBackend: (formData) => {
        const isAllDay = Boolean(formData.allDay);
        const startDate = formData.startDate;
        const endDate = formData.endDate || formData.startDate;

        const startDateTime = isAllDay ? `${startDate} 00:00:00` : `${startDate} ${formData.startTime || "00:00"}:00`;

        const endDateTime = isAllDay ? `${endDate} 23:59:59` : `${endDate} ${formData.endTime || formData.startTime || "23:59"}:00`;

        return {
            title: String(formData.title ?? "").trim(),
            description: formData.description ? String(formData.description).trim() : null,
            start_date: startDateTime,
            end_date: endDateTime,
            all_day: isAllDay ? 1 : 0,
            status: formData.status !== undefined ? (formData.status ? 1 : 0) : 0,
            ...(formData.plannerResourceId !== undefined ? { planner_resource_id: formData.plannerResourceId ? Number(formData.plannerResourceId) : null } : {}),
            ...(formData.plannerFixedTaskId !== undefined ? { planner_fixed_task_id: formData.plannerFixedTaskId ? Number(formData.plannerFixedTaskId) : null } : {}),
            ...(Array.isArray(formData.tags)
                ? {
                      tags: formData.tags.map((tag) => (typeof tag === "string" ? { name: tag.trim(), color: "primary" } : { name: String(tag.name ?? "").trim(), color: tag.color || "primary" })),
                  }
                : {}),
        };
    },
};
