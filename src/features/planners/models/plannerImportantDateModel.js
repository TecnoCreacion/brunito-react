import moment from "moment/min/moment-with-locales";

export const IMPORTANT_DATE_CATEGORIES = [
    { value: "birthday", label: "Cumpleaños", defaultColor: "danger" },
    { value: "holiday", label: "Feriado", defaultColor: "success" },
    { value: "anniversary", label: "Aniversario", defaultColor: "purple" },
    { value: "other", label: "Otro Hito", defaultColor: "info" },
];

export const IMPORTANT_DATE_COLORS = [
    { value: "danger", label: "Rojo" },
    { value: "primary", label: "Azul" },
    { value: "success", label: "Verde" },
    { value: "warning", label: "Amarillo" },
    { value: "info", label: "Celeste" },
    { value: "purple", label: "Morado" },
];

export const INITIAL_IMPORTANT_DATE_FORM = {
    title: "",
    description: "",
    category: "birthday",
    month: new Date().getMonth() + 1,
    day: new Date().getDate(),
    originYear: "",
    color: "danger",
    isAnnual: true,
};

export const createPlannerImportantDateModel = (raw = {}) => {
    const categoryMeta = IMPORTANT_DATE_CATEGORIES.find((c) => c.value === raw.category) || IMPORTANT_DATE_CATEGORIES[3];

    return {
        id: raw.id ?? null,
        userId: raw.userId ?? null,
        title: raw.title ?? "",
        description: raw.description ?? "",
        category: raw.category ?? "birthday",
        categoryLabel: categoryMeta.label,
        month: Number(raw.month ?? 1),
        day: Number(raw.day ?? 1),
        originYear: raw.originYear ? Number(raw.originYear) : null,
        color: raw.color || categoryMeta.defaultColor,
        isAnnual: Boolean(raw.isAnnual ?? true),
    };
};

export const projectImportantDatesToCalendarEvents = (importantDates = [], referenceDate = new Date()) => {
    const baseYear = moment(referenceDate).year();
    const targetYears = [baseYear - 1, baseYear, baseYear + 1];
    const events = [];

    importantDates.forEach((item) => {
        const yearsToGenerate = item.isAnnual ? targetYears : [item.originYear || baseYear];

        yearsToGenerate.forEach((year) => {
            // Manejo seguro para 29 de febrero en años no bisiestos
            const candidate = moment({ year, month: item.month - 1, day: item.day });
            const resolvedDate = candidate.isValid() ? candidate : moment({ year, month: item.month - 1, day: 28 });

            const yearsElapsed = item.originYear && year >= item.originYear ? year - item.originYear : null;

            const suffix = yearsElapsed && yearsElapsed > 0 ? (item.category === "birthday" ? ` (${yearsElapsed} años)` : ` (${yearsElapsed}° aniversario)`) : "";

            events.push({
                id: `important-${item.id}-${year}`,
                importantDateId: item.id,
                isImportantDate: true,
                title: `${item.title}${suffix}`,
                description: item.description || item.categoryLabel,
                start: resolvedDate.clone().startOf("day").toDate(),
                end: resolvedDate.clone().endOf("day").toDate(),
                allDay: true,
                tags: [
                    {
                        id: `cat-${item.category}`,
                        name: item.categoryLabel,
                        color: item.color || "danger",
                    },
                ],
            });
        });
    });

    return events;
};
