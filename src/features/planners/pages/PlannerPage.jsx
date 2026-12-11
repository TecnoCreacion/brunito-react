import { useState } from "react";

import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";

import { useAuth } from "@/features/auth/hooks/useAuth";

import { FAB } from "@/shared/components/FAB";
import { MiniCalendarPicker } from "@/shared/components/MiniCalendarPicker";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";

import { usePlannersManagement } from "../hooks/usePlannersManagement";
import { useDeletePlannerTagMutation } from "../mutations/useDeletePlannerTagMutation";
import { BigCalendarView } from "../components/BigCalendarView";
import { PlannerToolbar } from "../components/PlannerToolbar";
import { SidebarWidget } from "../components/SidebarWidget";
import { PlannerModal } from "../components/PlannerModal";
import { FixedTaskModal } from "../components/FixedTaskModal";
import { WeekTasksModal } from "../components/WeekTasksModal";
import { PlannerTagFormModal } from "../components/PlannerTagFormModal";
import { EventSummaryModal } from "../components/EventSummaryModal";
import { ImportantDateModal } from "../components/ImportantDateModal";

export const PlannerPage = () => {
    useDocumentTitle("Agenda y Calendario");

    const { user } = useAuth();
    const isMobile = useMediaQuery("(max-width: 767px)");

    const { calendarControls, events, fixedTasks, manualFixedTasks, tags, selectedTags, toggleTag, clearTags, isLoadingEvents, isLoadingSidebar, isError, isSavingFixedTask, isSchedulingWeek, isDeletingEvent, saveFixedTask, scheduleTasksForWeek, deletePlannerEvent, reorderDayEvents, focusEventInAgenda, formatSlotDate, getIsoWeekYear, importantDates, isSavingImportantDate, isDeletingImportantDate, saveImportantDate, deleteImportantDate } = usePlannersManagement(user?.id);

    const { mutateAsync: deletePlannerTag, isPending: isDeletingTag } = useDeletePlannerTagMutation();

    // Estado local exclusivamente de UI (modales y selección visual)
    const [plannerModal, setPlannerModal] = useState({ isOpen: false, date: "", plannerId: null });
    const [fixedTaskModal, setFixedTaskModal] = useState({ isOpen: false, task: null });
    const [weekModal, setWeekModal] = useState({ isOpen: false, weekNumber: null, isoYear: null });
    const [isTagModalOpen, setIsTagModalOpen] = useState(false);
    const [tagToDelete, setTagToDelete] = useState(null);
    const [summaryEvent, setSummaryEvent] = useState(null);
    const [eventIdToDelete, setEventIdToDelete] = useState(null);
    const [importantDateModal, setImportantDateModal] = useState({ isOpen: false, item: null });

    const handleOpenNewEvent = (dateValue = new Date()) => {
        setPlannerModal({ isOpen: true, date: formatSlotDate(dateValue), plannerId: null });
    };

    const handleEditEvent = (eventId) => {
        if (typeof eventId === "string" && eventId.startsWith("important-")) {
            const rawId = Number(eventId.split("-")[1]);
            const found = importantDates.find((d) => d.id === rawId) || null;
            setImportantDateModal({ isOpen: true, item: found });
            return;
        }
        setPlannerModal({ isOpen: true, date: "", plannerId: eventId });
    };

    const handleClosePlannerModal = () => {
        setPlannerModal({ isOpen: false, date: "", plannerId: null });
    };

    const handleSaveFixedTask = async (formData) => {
        await saveFixedTask(formData);
        setFixedTaskModal({ isOpen: false, task: null });
    };

    const handleConfirmDeleteEvent = async () => {
        if (!eventIdToDelete) return;
        await deletePlannerEvent(eventIdToDelete);
        setEventIdToDelete(null);
    };

    const handleConfirmDeleteTag = async () => {
        if (!tagToDelete?.id) return;
        await deletePlannerTag(tagToDelete.id);
        if (selectedTags.includes(tagToDelete.id)) {
            toggleTag(tagToDelete.id);
        }
        setTagToDelete(null);
    };

    const handleWeekClick = (weekNumber, dateValue) => {
        setWeekModal({
            isOpen: true,
            weekNumber,
            isoYear: getIsoWeekYear(dateValue),
        });
    };

    const handleScheduleWeek = async (selectedTaskIds) => {
        await scheduleTasksForWeek({
            weekNumber: weekModal.weekNumber,
            taskIds: selectedTaskIds,
            isoYear: weekModal.isoYear,
        });
        setWeekModal({ isOpen: false, weekNumber: null, isoYear: null });
    };

    if (isError) {
        return (
            <div className="alert alert-danger" role="alert">
                Error al cargar los recordatorios desde el servidor.
            </div>
        );
    }

    const sidebarContent = (
        <>
            <div className="card shadow-sm border-0 mb-3">
                <div className="card-body">
                    <MiniCalendarPicker selectedDate={calendarControls.currentDate} onChange={(date) => calendarControls.changeDate(date)} />
                </div>
            </div>

            <SidebarWidget
                fixedTasks={fixedTasks}
                importantDates={importantDates}
                tags={tags}
                selectedTags={selectedTags}
                onToggleTag={toggleTag}
                onClearTags={clearTags}
                onAddFixedTask={() => setFixedTaskModal({ isOpen: true, task: null })}
                onEditFixedTask={(task) => setFixedTaskModal({ isOpen: true, task })}
                onAddImportantDate={() => setImportantDateModal({ isOpen: true, item: null })}
                onEditImportantDate={(item) => setImportantDateModal({ isOpen: true, item })}
                isLoading={isLoadingSidebar}
                onAddTag={() => setIsTagModalOpen(true)}
                onDeleteTag={(tag) => setTagToDelete(tag)}
            />
        </>
    );

    return (
        <div className="container-fluid">
            <div className="row g-3">
                {!isMobile && <div className="col-lg-2 col-md-3">{sidebarContent}</div>}

                <div className={isMobile ? "col-12" : "col-lg-10 col-md-9"}>
                    {isLoadingEvents ? (
                        <SectionLoader message="Sincronizando agenda..." submessage="Calculando tareas fijas y bloques horarios" minHeight="350px" />
                    ) : (
                        <>
                            <PlannerToolbar controls={calendarControls} mobileSidebarSlot={sidebarContent} activeFiltersCount={selectedTags.length} />

                            <BigCalendarView events={events} controls={calendarControls} selectedTags={selectedTags} onSummaryEvent={setSummaryEvent} onEditEvent={handleEditEvent} onOrderEvent={focusEventInAgenda} onDeleteEvent={setEventIdToDelete} onDateSelect={(slotInfo) => handleOpenNewEvent(slotInfo.start)} onWeekClick={handleWeekClick} onReorderDayEvents={reorderDayEvents} />
                        </>
                    )}
                </div>
            </div>

            <PlannerModal key={plannerModal.plannerId ? `planner-modal-${plannerModal.plannerId}` : `planner-modal-new-${plannerModal.date}`} isOpen={plannerModal.isOpen} onClose={handleClosePlannerModal} selectedDate={plannerModal.date} plannerId={plannerModal.plannerId} userId={user?.id} />

            <EventSummaryModal
                isOpen={Boolean(summaryEvent)}
                event={summaryEvent}
                onClose={() => setSummaryEvent(null)}
                onEdit={(id) => {
                    setSummaryEvent(null);
                    handleEditEvent(id);
                }}
            />

            <ConfirmDialog isOpen={Boolean(eventIdToDelete)} title="Eliminar evento" message="¿Estás seguro de que deseas eliminar este recordatorio? Esta acción se puede revertir desde la papelera." variant="danger" confirmLabel="Eliminar" loading={isDeletingEvent} onConfirm={handleConfirmDeleteEvent} onCancel={() => setEventIdToDelete(null)} />

            <ConfirmDialog isOpen={Boolean(tagToDelete)} title="Eliminar etiqueta" message={`¿Deseas eliminar la etiqueta "${tagToDelete?.name}"? Se desvinculará de los recordatorios asociados.`} variant="danger" confirmLabel="Eliminar" loading={isDeletingTag} onConfirm={handleConfirmDeleteTag} onCancel={() => setTagToDelete(null)} />

            <FixedTaskModal isOpen={fixedTaskModal.isOpen} onClose={() => setFixedTaskModal({ isOpen: false, task: null })} availableTags={tags} onSave={handleSaveFixedTask} isSaving={isSavingFixedTask} initialData={fixedTaskModal.task} />

            <WeekTasksModal isOpen={weekModal.isOpen} onClose={() => setWeekModal({ isOpen: false, weekNumber: null, isoYear: null })} onSave={handleScheduleWeek} weekNumber={weekModal.weekNumber} availableManualTasks={manualFixedTasks} isSaving={isSchedulingWeek} />

            <PlannerTagFormModal isOpen={isTagModalOpen} onClose={() => setIsTagModalOpen(false)} />

            <ImportantDateModal isOpen={importantDateModal.isOpen} onClose={() => setImportantDateModal({ isOpen: false, item: null })} initialData={importantDateModal.item} onSave={saveImportantDate} onDelete={deleteImportantDate} isSaving={isSavingImportantDate} isDeleting={isDeletingImportantDate} />

            {isMobile && !plannerModal.isOpen && <FAB onClick={() => handleOpenNewEvent()} ariaLabel="Agregar nuevo evento" />}
        </div>
    );
};
