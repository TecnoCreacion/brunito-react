import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/Button";
import { IconCalendar, IconPlus, IconRepeat } from "@tabler/icons-react";
import moment from "moment/min/moment-with-locales";

export const DashboardGreeting = ({ userName }) => {
    const formattedToday = moment().locale("es").format("dddd, D [de] MMMM [de] YYYY");

    return (
        <div>
            <h2 className="page-title text-black mb-1">Hola, {userName || "Usuario"}</h2>
            <div className="text-muted small text-capitalize">{formattedToday}</div>
        </div>
    );
};

export const DashboardQuickActions = ({ onOpenNewEvent, onOpenNewFixedTask }) => {
    const navigate = useNavigate();

    return (
        <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-md-end gap-2 w-100">
            <Button type="button" variant="outline-primary" onClick={() => navigate("/planners")} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                <IconCalendar size={16} />
                <span>Ir a Agenda Completa</span>
            </Button>

            {onOpenNewFixedTask && (
                <Button type="button" variant="outline-secondary" onClick={onOpenNewFixedTask} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                    <IconRepeat size={16} />
                    <span>Nueva Tarea Fija</span>
                </Button>
            )}

            <Button type="button" variant="primary" onClick={onOpenNewEvent} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                <IconPlus size={16} />
                <span>Nuevo Recordatorio</span>
            </Button>
        </div>
    );
};
