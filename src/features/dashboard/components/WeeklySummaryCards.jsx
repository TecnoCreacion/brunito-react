import { IconCalendarEvent, IconCalendarStats, IconClockPlay, IconNotebook } from "@tabler/icons-react";

export const WeeklySummaryCards = ({ stats }) => {
    const cards = [
        {
            label: "Tareas para hoy",
            value: stats?.todayTotal ?? 0,
            color: "primary",
            icon: IconCalendarEvent,
        },
        {
            label: "Compromisos esta semana",
            value: stats?.weekTotal ?? 0,
            color: "teal",
            icon: IconCalendarStats,
        },
        {
            label: "Próximos agendados",
            value: stats?.upcomingTotal ?? 0,
            color: "warning",
            icon: IconClockPlay,
        },
        {
            label: "Cuadernos activos",
            value: stats?.notebooksTotal ?? 0,
            color: "indigo",
            icon: IconNotebook,
        },
    ];

    return (
        <div className="row g-3 mb-4">
            {cards.map((item) => {
                const IconComponent = item.icon;

                return (
                    <div key={item.label} className="col-12 col-sm-6 col-xl-3">
                        <div className="card card-sm shadow-sm border-0">
                            <div className="card-body">
                                <div className="row align-items-center">
                                    <div className="col-auto">
                                        <span className={`bg-${item.color} text-white avatar`}>
                                            <IconComponent size={20} />
                                        </span>
                                    </div>
                                    <div className="col">
                                        <div className="font-weight-medium h3 mb-0">{item.value}</div>
                                        <div className="text-muted small">{item.label}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
