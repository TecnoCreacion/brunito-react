import { useState, useMemo, useCallback } from "react";
import moment from "moment/min/moment-with-locales";

export const useWeekSelector = (baseDate = new Date()) => {
    const [referenceDate, setReferenceDate] = useState(() => moment(baseDate).startOf("isoWeek"));

    const weekInfo = useMemo(() => {
        const start = referenceDate.clone().startOf("isoWeek");
        const end = referenceDate.clone().endOf("isoWeek");
        return {
            weekStart: start.format("YYYY-MM-DD"),
            weekEnd: end.format("YYYY-MM-DD"),
            weekNumber: start.isoWeek(),
            label: `${start.format("D MMM")} - ${end.format("D MMM YYYY")}`,
        };
    }, [referenceDate]);

    const nextWeek = useCallback(() => {
        setReferenceDate((prev) => prev.clone().add(1, "week"));
    }, []);

    const prevWeek = useCallback(() => {
        setReferenceDate((prev) => prev.clone().subtract(1, "week"));
    }, []);

    const setWeekFromDate = useCallback((date) => {
        setReferenceDate(moment(date).startOf("isoWeek"));
    }, []);

    return {
        ...weekInfo,
        nextWeek,
        prevWeek,
        setWeekFromDate,
    };
};
