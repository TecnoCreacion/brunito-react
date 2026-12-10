import { useEffect, useState } from "react";
import { Modal } from "@/shared/components/Modal";
import { Button } from "@/shared/components/Button";
import { IconDeviceFloppy, IconLockOpen, IconPlus } from "@tabler/icons-react";
import { useNotebookDetailQuery } from "../queries/useNotebookDetailQuery";
import { useNotebooks } from "../hooks/useNotebooks";
import { useNotes } from "../hooks/useNotes";
import { NoteListItem } from "./NoteListItem";
import { INITIAL_NOTE_FORM } from "../models/notebookNoteModel";

export const NotebookDetailModal = ({ notebook, isOpen, onClose, onNotebookUpdated, onCreateNote, onEditNote, onDeleteNote }) => {
    const [title, setTitle] = useState(notebook?.title || "");
    const [description, setDescription] = useState(notebook?.description || "");
    const [sessionNotes, setSessionNotes] = useState(notebook?.notes || []);

    const [isAddingNote, setIsAddingNote] = useState(false);
    const [isSubmittingNote, setIsSubmittingNote] = useState(false);
    const [newNoteTitle, setNewNoteTitle] = useState(INITIAL_NOTE_FORM.title);
    const [newNoteContent, setNewNoteContent] = useState(INITIAL_NOTE_FORM.content);

    const isLockedSession = Boolean(notebook?.isLocked);

    const {
        data: notebookDetail,
        isLoading: isLoadingDetail,
        refetch: refetchDetail,
    } = useNotebookDetailQuery(notebook?.id, {
        enabled: isOpen && Boolean(notebook?.id) && !isLockedSession,
    });

    const { updateNotebook, isUpdating } = useNotebooks();
    const { createNote, isCreatingNote, updateNote, deleteNote } = useNotes();

    useEffect(() => {
        if (!notebook) return;
        setTitle(notebook.title || "");
        setDescription(notebook.description || "");
        setSessionNotes(notebook.notes || []);
        setIsAddingNote(false);
        setIsSubmittingNote(false);
        setNewNoteTitle(INITIAL_NOTE_FORM.title);
        setNewNoteContent(INITIAL_NOTE_FORM.content);
    }, [notebook?.id]);

    // Sincroniza título/descripción si llega detalle remoto actualizado
    useEffect(() => {
        if (notebookDetail && !isUpdating) {
            setTitle(notebookDetail.title ?? "");
            setDescription(notebookDetail.description ?? "");
        }
    }, [notebookDetail?.id, notebookDetail?.title, notebookDetail?.description]);

    if (!isOpen || !notebook) return null;

    const notes = isLockedSession ? sessionNotes : (notebookDetail?.notes ?? notebook.notes ?? []);
    const isNoteSaving = isCreatingNote || isSubmittingNote;
    const isBusy = isUpdating || isNoteSaving;

    const handleSaveNotebook = async (e) => {
        e.preventDefault();
        const cleanTitle = title.trim();
        if (!cleanTitle) return;

        try {
            const updated = await updateNotebook({
                notebookId: notebook.id,
                payload: {
                    title: cleanTitle,
                    description: description.trim(),
                },
            });

            if (!isLockedSession) {
                await refetchDetail();
            }

            onNotebookUpdated?.(updated || { ...notebook, title: cleanTitle, description: description.trim() });
        } catch (error) {
            console.error("Error al actualizar la libreta:", error);
        }
    };

    const handleAddNote = async (e) => {
        e.preventDefault();
        if (!newNoteTitle.trim() && !newNoteContent.trim()) return;

        const payload = { title: newNoteTitle, content: newNoteContent };
        setIsSubmittingNote(true);

        try {
            const created = onCreateNote ? await onCreateNote(notebook.id, payload) : await createNote({ notebookId: notebook.id, payload });

            if (isLockedSession && created) {
                setSessionNotes((prev) => [...prev, created]);
            } else {
                // Esperamos a que la lista remota se recargue antes de cerrar el formulario
                await refetchDetail();
            }

            setNewNoteTitle(INITIAL_NOTE_FORM.title);
            setNewNoteContent(INITIAL_NOTE_FORM.content);
            setIsAddingNote(false);
        } catch (error) {
            console.error("Error al crear la nota:", error);
        } finally {
            setIsSubmittingNote(false);
        }
    };

    const handleCancelAddNote = () => {
        setNewNoteTitle(INITIAL_NOTE_FORM.title);
        setNewNoteContent(INITIAL_NOTE_FORM.content);
        setIsAddingNote(false);
    };

    const handleEditNote = async (updatedNote) => {
        try {
            const ok = onEditNote
                ? await onEditNote(notebook.id, updatedNote)
                : Boolean(
                      await updateNote({
                          notebookId: notebook.id,
                          noteId: updatedNote.id,
                          payload: {
                              title: updatedNote.title,
                              content: updatedNote.content,
                          },
                      }),
                  );

            if (ok) {
                if (isLockedSession) {
                    setSessionNotes((prev) => prev.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
                } else {
                    await refetchDetail();
                }
            }
            return ok;
        } catch (error) {
            console.error("Error al actualizar la nota:", error);
            return false;
        }
    };

    const handleDeleteNote = async (noteToDelete) => {
        try {
            const ok = onDeleteNote
                ? await onDeleteNote(notebook.id, noteToDelete.id)
                : Boolean(
                      await deleteNote({
                          notebookId: notebook.id,
                          noteId: noteToDelete.id,
                      }),
                  );

            if (ok) {
                if (isLockedSession) {
                    setSessionNotes((prev) => prev.filter((n) => n.id !== noteToDelete.id));
                } else {
                    await refetchDetail();
                }
            }
            return ok;
        } catch (error) {
            console.error("Error al eliminar la nota:", error);
            return false;
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollable disableClose={isBusy}>
            <Modal.Header className="bg-light">
                <h5 className="modal-title fw-bold d-flex align-items-center gap-2 mb-0">
                    <span className={`badge bg-${notebook.colorTheme === "white-blank" ? "secondary" : "warning"}`}>{(notebook.size || "md").toUpperCase()}</span>
                    <span>Detalles de la Libreta</span>
                    {isLockedSession && (
                        <span className="badge bg-success-lt text-success d-inline-flex align-items-center gap-1">
                            <IconLockOpen size={13} />
                            <span>Desbloqueada en sesión</span>
                        </span>
                    )}
                </h5>
            </Modal.Header>

            <Modal.Body className="p-4">
                <div className="row g-4">
                    {/* Columna Izquierda: Configuración de la Libreta */}
                    <div className="col-md-5 border-end-md">
                        <form onSubmit={handleSaveNotebook}>
                            <h4 className="mb-3 text-muted text-uppercase" style={{ fontSize: "0.8rem", letterSpacing: "1px" }}>
                                Configuración
                            </h4>

                            <div className="mb-3">
                                <label className="form-label required">Título de la Libreta</label>
                                <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej: Tareas de la semana" disabled={isBusy} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Descripción</label>
                                <textarea className="form-control" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Añade un contexto a esta libreta..." disabled={isBusy} />
                            </div>

                            <Button type="submit" variant="primary" loading={isUpdating} disabled={isNoteSaving || !title.trim()} className="w-100 d-flex justify-content-center align-items-center gap-2">
                                {!isUpdating && <IconDeviceFloppy size={18} />}
                                <span>{isUpdating ? "Guardando..." : "Guardar Cambios"}</span>
                            </Button>
                        </form>
                    </div>

                    {/* Columna Derecha: Listado de Notas */}
                    <div className="col-md-7 d-flex flex-column">
                        <h4 className="mb-3 text-muted text-uppercase" style={{ fontSize: "0.8rem", letterSpacing: "1px" }}>
                            Notas ({notes.length})
                        </h4>

                        {!isAddingNote ? (
                            <button type="button" className="btn btn-outline-primary w-100 mb-3 border-dashed d-flex justify-content-center align-items-center gap-2 py-2" onClick={() => setIsAddingNote(true)} disabled={isBusy}>
                                <IconPlus size={18} stroke={2} />
                                <span>Agregar nueva nota</span>
                            </button>
                        ) : (
                            <form onSubmit={handleAddNote} className="card shadow-sm border-primary mb-3">
                                <div className="card-body p-3">
                                    <input type="text" className="form-control fw-bold border-0 px-1 mb-2 fs-5" placeholder="Título de la nota..." value={newNoteTitle} onChange={(e) => setNewNoteTitle(e.target.value)} disabled={isNoteSaving} autoFocus />
                                    <textarea className="form-control border-0 px-1 text-muted hide-scrollbar" rows="3" placeholder="Escribe los detalles aquí..." value={newNoteContent} onChange={(e) => setNewNoteContent(e.target.value)} disabled={isNoteSaving} style={{ resize: "none" }} />
                                </div>
                                <div className="card-footer bg-transparent border-top-0 d-flex justify-content-end gap-2 pt-0 pb-3 px-3">
                                    <Button type="button" variant="ghost-secondary" size="sm" onClick={handleCancelAddNote} disabled={isNoteSaving}>
                                        Cancelar
                                    </Button>
                                    <Button type="submit" variant="primary" size="sm" loading={isNoteSaving} disabled={!newNoteTitle.trim() && !newNoteContent.trim()} className="d-flex align-items-center gap-1">
                                        {!isNoteSaving && <IconDeviceFloppy size={16} />}
                                        <span>{isNoteSaving ? "Guardando..." : "Guardar Nota"}</span>
                                    </Button>
                                </div>
                            </form>
                        )}

                        <div className="d-flex flex-column gap-2" style={{ overflowY: "auto", flexGrow: 1, paddingRight: "4px" }}>
                            {!isLockedSession && isLoadingDetail ? (
                                <div className="p-5 text-center text-muted">
                                    <span className="spinner-border spinner-border-sm mb-2" />
                                    <p className="small mb-0">Cargando detalles...</p>
                                </div>
                            ) : notes.length === 0 && !isAddingNote ? (
                                <div className="p-5 text-center text-muted border rounded border-dashed">Esta libreta está vacía. ¡Agrega tu primera nota!</div>
                            ) : (
                                notes.map((note, index) => <NoteListItem key={note.id} note={note} isFirst={index === 0} isLast={index === notes.length - 1} disabled={isNoteSaving} onEdit={handleEditNote} onDelete={handleDeleteNote} />)
                            )}
                        </div>
                    </div>
                </div>
            </Modal.Body>

            <Modal.Footer className="justify-content-end">
                <Button type="button" variant="secondary" onClick={onClose} disabled={isBusy}>
                    Cerrar
                </Button>
            </Modal.Footer>
        </Modal>
    );
};
