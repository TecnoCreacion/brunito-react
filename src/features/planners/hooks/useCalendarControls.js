import { useState, useCallback, useEffect } from "react";
import moment from "moment/min/moment-with-locales";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";

const LOCALE_STORAGE_KEY = "brunos_planner_locale";
const MAX_EVENTS_STORAGE_KEY = "brunos_planner_max_events";

export const useCalendarControls = (initialView = "month") => {
    const isMobile = useMediaQuery("(max-width: 767px)");
    const [currentDate, setCurrentDate] = useState(() => new Date());
    const [currentView, setCurrentView] = useState(initialView);

    const [currentLocale, setCurrentLocale] = useState(() => {
        return localStorage.getItem(LOCALE_STORAGE_KEY) || "es";
    });

    const [maxEvents, setMaxEvents] = useState(() => {
        const saved = localStorage.getItem(MAX_EVENTS_STORAGE_KEY);
        return saved !== null ? Number(saved) : isMobile ? 2 : 3;
    });

    useEffect(() => {
        moment.locale(currentLocale);
    }, [currentLocale]);

    const changeDate = useCallback((newDate) => {
        setCurrentDate(newDate instanceof Date ? newDate : new Date(newDate));
    }, []);

    const changeView = useCallback((newView) => {
        setCurrentView(newView);
    }, []);

    const goToToday = useCallback(() => {
        setCurrentDate(new Date());
    }, []);

    const goToPrev = useCallback(() => {
        setCurrentDate((prev) => {
            const unit = currentView === "day" ? "days" : currentView === "week" || currentView === "agenda" ? "weeks" : "months";
            return moment(prev).subtract(1, unit).toDate();
        });
    }, [currentView]);

    const goToNext = useCallback(() => {
        setCurrentDate((prev) => {
            const unit = currentView === "day" ? "days" : currentView === "week" || currentView === "agenda" ? "weeks" : "months";
            return moment(prev).add(1, unit).toDate();
        });
    }, [currentView]);

    const changeLocale = useCallback((localeCode) => {
        moment.locale(localeCode);
        localStorage.setItem(LOCALE_STORAGE_KEY, localeCode);
        setCurrentLocale(localeCode);
    }, []);

    const changeMaxEvents = useCallback((limitValue) => {
        const numeric = Number(limitValue);
        localStorage.setItem(MAX_EVENTS_STORAGE_KEY, String(numeric));
        setMaxEvents(numeric);
    }, []);

    return {
        currentDate,
        currentView,
        currentLocale,
        maxEvents,
        changeDate,
        changeView,
        goToToday,
        goToPrev,
        goToNext,
        changeLocale,
        changeMaxEvents,
    };
};
