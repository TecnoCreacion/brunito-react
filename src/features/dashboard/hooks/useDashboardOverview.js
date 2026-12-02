import { useMemo } from "react";
import moment from "moment";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { usePlanner } from "@/features/planners";
import { useNotebooksQuery } from "@/features/notebooks";

export const useDashboardOverview = () => {
    const { user } = useAuth();
    const { events = [], isLoading: isLoadingEvents, isError: isErrorEvents } = usePlanner(user?.id);
    const { data: notebooks = [], isLoading: isLoadingNotebooks, isError: isErrorNotebooks } = useNotebooksQuery({ userId: user?.id });

    const overview = useMemo(() => {
        const todayStart = moment().startOf("day");
        const todayEnd = moment().endOf("day");
        const weekStart = moment().startOf("isoWeek");
        const weekEnd = moment().endOf("isoWeek");

        const todayEvents = [];
        const upcomingEvents = [];
        let weekTotal = 0;

        const sortedEvents = [...events].sort((a, b) => new Date(a.start) - new Date(b.start));

        sortedEvents.forEach((event) => {
            const start = moment(event.start);
            const end = moment(event.end || event.start);

            if (start.isBetween(weekStart, weekEnd, null, "[]")) {
                weekTotal += 1;
            }

            if (todayStart.isBetween(start.clone().startOf("day"), end.clone().endOf("day"), null, "[]")) {
                todayEvents.push(event);
            } else if (start.isAfter(todayEnd) && upcomingEvents.length < 5) {
                upcomingEvents.push(event);
            }
        });

        const sortedNotebooks = [...notebooks].sort((a, b) => Number(Boolean(b.is_pinned)) - Number(Boolean(a.is_pinned)));

        return {
            todayEvents,
            upcomingEvents,
            stats: {
                todayTotal: todayEvents.length,
                weekTotal,
                upcomingTotal: upcomingEvents.length,
                notebooksTotal: notebooks.length,
            },
            recentNotebooks: sortedNotebooks.slice(0, 4),
        };
    }, [events, notebooks]);

    return {
        user,
        ...overview,
        isLoading: isLoadingEvents || isLoadingNotebooks,
        isError: isErrorEvents || isErrorNotebooks,
    };
};
