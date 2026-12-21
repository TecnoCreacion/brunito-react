import { useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { PlannerModal, FixedTaskModal, usePlannersManagement } from "@/features/planners";
import { IconLayoutDashboard, IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { DashboardGreeting, DashboardQuickActions } from "../components/DashboardQuickActions";
import { WeeklySummaryCards } from "../components/WeeklySummaryCards";
import { TodayAgendaWidget } from "../components/TodayAgendaWidget";
import { RecentNotebooksWidget } from "../components/RecentNotebooksWidget";

export const DashboardPage = () => {
    useDocumentTitle("Dashboard");

    const { user, todayEvents, upcomingEvents, stats, recentNotebooks, isLoading, isError } = useDashboardOverview();
    const { saveFixedTask, isSavingFixedTask } = usePlannersManagement(user?.id);

    const [isPlannerModalOpen, setIsPlannerModalOpen] = useState(false);
    const [selectedPlannerId, setSelectedPlannerId] = useState(null);
    const [isFixedTaskModalOpen, setIsFixedTaskModalOpen] = useState(false);
    const [isMobileSummaryOpen, setIsMobileSummaryOpen] = useState(false);

    const todayIsoDate = new Date().toISOString().split("T")[0];

    const handleOpenNewEvent = () => {
        setSelectedPlannerId(null);
        setIsPlannerModalOpen(true);
    };

    const handleEditEvent = (eventId) => {
        setSelectedPlannerId(eventId);
        setIsPlannerModalOpen(true);
    };

    const handleSaveFixedTask = (formData) => {
        saveFixedTask(formData, {
            onSuccess: () => setIsFixedTaskModalOpen(false),
        });
    };

    if (isLoading) {
        return <SectionLoader message="Preparando tu centro de mando..." submessage="Sincronizando agenda diaria y cuadernos recientes" minHeight="350px" />;
    }

    if (isError) {
        return (
            <div className="container-fluid py-4">
                <div className="alert alert-danger" role="alert">
                    No se pudo cargar el resumen del dashboard. Intenta recargar la página.
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid pb-4">
            {/* Cabecera Superior: Nombre y fecha SIEMPRE visibles en móvil y escritorio */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3 mb-md-4">
                <DashboardGreeting userName={user?.name} />

                {/* En escritorio los botones van alineados a la derecha del saludo */}
                <div className="d-none d-md-block" data-tour="dashboard-quick-actions">
                    <DashboardQuickActions onOpenNewEvent={handleOpenNewEvent} onOpenNewFixedTask={() => setIsFixedTaskModalOpen(true)} />
                </div>
            </div>

            {/* Botón desplegable exclusivo para dispositivos móviles */}
            <div className="d-md-none mb-3">
                <button type="button" className="btn btn-white w-100 d-flex align-items-center justify-content-between shadow-sm border" onClick={() => setIsMobileSummaryOpen((prev) => !prev)} aria-expanded={isMobileSummaryOpen} aria-controls="dashboard-mobile-overview">
                    <span className="d-flex align-items-center gap-2 fw-medium">
                        <IconLayoutDashboard size={18} className="text-primary" />
                        <span>
                            Acciones rápidas y <br />
                            resumen semanal
                        </span>
                    </span>

                    <span className="d-flex align-items-center gap-2">
                        <span className="badge bg-primary-lt text-primary">{stats?.todayTotal ?? 0} hoy</span>
                        {isMobileSummaryOpen ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}
                    </span>
                </button>
            </div>

            {/* Contenido colapsable en móvil (botones + KPIs) | En escritorio solo muestra KPIs */}
            <div id="dashboard-mobile-overview" className={`${isMobileSummaryOpen ? "d-block card card-body shadow-sm border mb-4 bg-light-lt" : "d-none"} d-md-block`}>
                <div className="d-md-none mb-3">
                    <DashboardQuickActions
                        onOpenNewEvent={() => {
                            setIsMobileSummaryOpen(false);
                            handleOpenNewEvent();
                        }}
                        onOpenNewFixedTask={() => {
                            setIsMobileSummaryOpen(false);
                            setIsFixedTaskModalOpen(true);
                        }}
                    />
                </div>

                <div data-tour="dashboard-summary-cards">
                    <WeeklySummaryCards stats={stats} />
                </div>
            </div>

            {/* Widgets principales: Agenda de Hoy y Cuadernos Recientes */}
            <div className="row g-4">
                <div className="col-12 col-lg-8" data-tour="dashboard-today-agenda">
                    <TodayAgendaWidget todayEvents={todayEvents} upcomingEvents={upcomingEvents} onSelectEvent={handleEditEvent} />
                </div>

                <div className="col-12 col-lg-4" data-tour="dashboard-recent-notebooks">
                    <RecentNotebooksWidget notebooks={recentNotebooks} />
                </div>
            </div>

            <PlannerModal
                key={selectedPlannerId ? `dash-planner-${selectedPlannerId}` : `dash-planner-new-${todayIsoDate}`}
                isOpen={isPlannerModalOpen}
                onClose={() => {
                    setIsPlannerModalOpen(false);
                    setSelectedPlannerId(null);
                }}
                selectedDate={todayIsoDate}
                plannerId={selectedPlannerId}
                userId={user?.id}
            />

            <FixedTaskModal isOpen={isFixedTaskModalOpen} onClose={() => setIsFixedTaskModalOpen(false)} onSave={handleSaveFixedTask} isSaving={isSavingFixedTask} />
        </div>
    );
};
