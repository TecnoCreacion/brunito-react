import { useState } from "react";
import { Modal } from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/Button";
import { IconBriefcase, IconCheck, IconArrowRight, IconArrowLeft, IconCalendarPlus, IconClock } from "@tabler/icons-react";

export const WeekTasksModal = ({ isOpen, onClose, onSave, weekNumber, availableManualTasks = [], isSaving = false }) => {
    const [selectedTaskId, setSelectedTaskId] = useState(null);
    const [step, setStep] = useState(1); // 1: Seleccionar tarea fija | 2: Confirmar y enviar a API
    const [errorMessage, setErrorMessage] = useState("");

    const selectedTask = availableManualTasks.find((t) => t.id === selectedTaskId) || null;

    const handleClose = () => {
        if (isSaving) return;
        setSelectedTaskId(null);
        setStep(1);
        setErrorMessage("");
        onClose();
    };

    const handleContinueToConfirm = () => {
        if (!selectedTaskId) return;
        setErrorMessage("");
        setStep(2);
    };

    const handleSubmitToApi = async (e) => {
        e.preventDefault();
        if (!selectedTaskId || isSaving) return;

        setErrorMessage("");
        try {
            // Envía el arreglo con el ID seleccionado hacia scheduleTasksForWeek -> API Laravel
            await onSave([selectedTaskId]);
            setSelectedTaskId(null);
            setStep(1);
        } catch (err) {
            setErrorMessage(err?.response?.data?.message || "No se pudieron generar los eventos en el servidor.");
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} size="md" disableClose={isSaving}>
            <Modal.Header>{`Planificar Semana ${weekNumber || ""}`}</Modal.Header>

            <form onSubmit={handleSubmitToApi} className="d-flex flex-column flex-grow-1 overflow-hidden">
                <Modal.Body className="position-relative">
                    {isSaving && (
                        <div
                            className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
                            style={{
                                zIndex: 10,
                                backgroundColor: "rgba(255,255,255,0.88)",
                                backdropFilter: "blur(2px)",
                            }}
                            role="status"
                            aria-live="polite"
                        >
                            <span className="spinner-border text-primary mb-3" style={{ width: "2.5rem", height: "2.5rem" }} />
                            <h4 className="text-primary fw-bold mb-1">Generando eventos...</h4>
                            <p className="text-muted small mb-0">Sincronizando con el calendario de BrunOS</p>
                        </div>
                    )}

                    {errorMessage && (
                        <div className="alert alert-danger py-2 small mb-3" role="alert">
                            {errorMessage}
                        </div>
                    )}

                    {/* PASO 1: SELECCIÓN DE TAREA FIJA */}
                    {step === 1 && (
                        <div>
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <span className="bg-primary-lt text-primary p-2 rounded">
                                    <IconCalendarPlus size={20} />
                                </span>
                                <div>
                                    <h4 className="h5 mb-0 text-dark">1. Selecciona una Tarea Fija</h4>
                                    <div className="text-muted small">Elige la plantilla que deseas aplicar a la Semana {weekNumber || "--"}</div>
                                </div>
                            </div>

                            {availableManualTasks.length === 0 ? (
                                <div className="d-flex flex-column align-items-center justify-content-center p-4 text-center border border-dashed rounded bg-light">
                                    <IconBriefcase size={32} className="text-muted opacity-50 mb-2" />
                                    <span className="text-muted small fw-medium">No hay tareas fijas manuales disponibles</span>
                                </div>
                            ) : (
                                <div className="d-flex flex-column gap-2" style={{ maxHeight: "340px", overflowY: "auto" }}>
                                    {availableManualTasks.map((task) => {
                                        const isSelected = task.id === selectedTaskId;
                                        return (
                                            <div
                                                key={task.id}
                                                role="button"
                                                tabIndex={0}
                                                onClick={() => !isSaving && setSelectedTaskId(task.id)}
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter" || e.key === " ") {
                                                        e.preventDefault();
                                                        if (!isSaving) setSelectedTaskId(task.id);
                                                    }
                                                }}
                                                className={`card mb-0 cursor-pointer transition-base ${isSelected ? "border-primary bg-primary-lt shadow-sm" : "border bg-white hover-shadow-sm"}`}
                                            >
                                                <div className="card-body p-3 d-flex justify-content-between align-items-center gap-2">
                                                    <div className="min-w-0">
                                                        <div className="fw-bold text-dark text-truncate">{task.title}</div>
                                                        {task.tags?.length > 0 && (
                                                            <div className="d-flex flex-wrap gap-1 mt-1">
                                                                {task.tags.map((tag, idx) => {
                                                                    const color = tag.color || "secondary";
                                                                    const label = tag.name || tag;
                                                                    return (
                                                                        <span key={tag.id || `${label}-${idx}`} className={`badge bg-${color}-lt text-${color}`} style={{ fontSize: "0.65rem" }}>
                                                                            {label}
                                                                        </span>
                                                                    );
                                                                })}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <span className={`avatar avatar-xs rounded-circle flex-shrink-0 ${isSelected ? "bg-primary text-white" : "bg-light text-muted border"}`}>{isSelected && <IconCheck size={14} stroke={2.5} />}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* PASO 2: CONFIRMACIÓN ANTES DE ENVIAR A LA API */}
                    {step === 2 && selectedTask && (
                        <div className="animate-fade-in">
                            <button type="button" className="btn btn-link text-muted px-0 mb-3 text-decoration-none d-inline-flex align-items-center gap-1" onClick={() => setStep(1)} disabled={isSaving}>
                                <IconArrowLeft size={16} />
                                <span>Cambiar tarea seleccionada</span>
                            </button>

                            <div className="card border-primary bg-primary-lt">
                                <div className="card-body p-3">
                                    <div className="text-uppercase text-primary small fw-bold mb-1">2. Confirmar programación · Semana {weekNumber}</div>
                                    <h4 className="h4 text-dark mb-2">{selectedTask.title}</h4>

                                    {selectedTask.description && <p className="text-secondary small mb-2">{selectedTask.description}</p>}

                                    <div className="d-flex align-items-center gap-2 text-muted small">
                                        <IconClock size={15} />
                                        <span>
                                            Se crearán automáticamente los eventos correspondientes en tu calendario para la <strong>Semana {weekNumber}</strong>.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Modal.Body>

                <Modal.Footer className="bg-light justify-content-between">
                    <button type="button" className="btn btn-ghost-secondary" onClick={handleClose} disabled={isSaving}>
                        Cancelar
                    </button>

                    {step === 1 ? (
                        <Button type="button" variant="primary" disabled={!selectedTaskId || isSaving} onClick={handleContinueToConfirm} className="rounded-pill px-4">
                            <span>Continuar</span>
                            <IconArrowRight size={16} className="ms-2" />
                        </Button>
                    ) : (
                        <Button type="submit" variant="primary" loading={isSaving} disabled={!selectedTaskId || isSaving} className="rounded-pill px-4 shadow-sm">
                            {!isSaving && <IconCheck size={16} className="me-2" />}
                            {isSaving ? "Generando..." : "Confirmar y Generar"}
                        </Button>
                    )}
                </Modal.Footer>
            </form>
        </Modal>
    );
};
