import { useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { useAuth } from "@/shared/contexts/AuthContext";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { alerts } from "@/shared/utils/alerts";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { useNotebooks } from "../hooks/useNotebooks";
import { useNotes } from "../hooks/useNotes";
import { INITIAL_NOTEBOOK_FORM } from "../models/notebookModel";
import { NotebookBoard } from "../components/NotebookBoard";
import { NotebookDetailModal } from "../components/NotebookDetailModal";
import { NotebookLockModal } from "../components/NotebookLockModal";
import { TrashedNotebooksCarousel } from "../components/TrashedNotebooksCarousel";

export const NotebooksPage = () => {
    useDocumentTitle("Libretas y Notas");

    const { user } = useAuth();
    const userId = user?.id ?? null;

    const [deletingId, setDeletingId] = useState(null);
    const [restoringId, setRestoringId] = useState(null);
    const [selectedNotebook, setSelectedNotebook] = useState(null);
    const [isTrashOpen, setIsTrashOpen] = useState(false);
    const [lockModal, setLockModal] = useState({ open: false, notebook: null, mode: "lock" });
    const [unlockedMap, setUnlockedMap] = useState({});

    const { notebooks, isLoading, isError, createNotebook, deleteNotebook, updateNotebook, togglePin, handleReorder, lockNotebook, unlockNotebook, isCreating, isLocking, isUnlocking, trashedNotebooks, isTrashed, isTrashedError, restoreNotebook } = useNotebooks({
        userId,
        enableTrashed: isTrashOpen,
    });

    const { createNote, updateNote, deleteNote } = useNotes();

    const getSessionEntry = (notebookId) => unlockedMap[notebookId] ?? null;

    const handleQuickCreate = async () => {
        try {
            await createNotebook(INITIAL_NOTEBOOK_FORM);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        const isConfirmed = await alerts.confirmDelete("¿Mover libreta a la papelera?", "Podrás restaurarla más tarde desde la papelera.");
        if (!isConfirmed) return;

        setDeletingId(id);
        try {
            await deleteNotebook(id);
            handleRelockSession(id);
        } finally {
            setDeletingId(null);
        }
    };

    const handleRestore = async (id) => {
        setRestoringId(id);
        try {
            await restoreNotebook(id);
        } finally {
            setRestoringId(null);
        }
    };

    const handleUpdateSize = (notebookId, payload) => {
        updateNotebook({ notebookId, payload });
    };

    const handleTogglePin = (id, isPinned) => {
        togglePin({ id, isPinned });
    };

    const handleRelockSession = (notebookId) => {
        setUnlockedMap((prev) => {
            const copy = { ...prev };
            delete copy[notebookId];
            return copy;
        });
    };

    const handleCreateNote = async (notebookId, payload) => {
        const session = getSessionEntry(notebookId);
        const createdNote = await createNote({
            notebookId,
            payload,
            unlockToken: session?.unlockToken ?? null,
        });

        if (session && createdNote) {
            setUnlockedMap((prev) => ({
                ...prev,
                [notebookId]: {
                    ...prev[notebookId],
                    notes: [...(prev[notebookId]?.notes || []), createdNote],
                },
            }));
        }
        return createdNote;
    };

    const handleEditNote = async (notebookId, updatedNote) => {
        const session = getSessionEntry(notebookId);
        try {
            const savedNote = await updateNote({
                notebookId,
                noteId: updatedNote.id,
                payload: { title: updatedNote.title, content: updatedNote.content },
                unlockToken: session?.unlockToken ?? null,
            });

            if (session && savedNote) {
                setUnlockedMap((prev) => ({
                    ...prev,
                    [notebookId]: {
                        ...prev[notebookId],
                        notes: (prev[notebookId]?.notes || []).map((n) => (n.id === savedNote.id ? savedNote : n)),
                    },
                }));
            }
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    const handleDeleteNote = async (notebookId, noteId) => {
        const session = getSessionEntry(notebookId);
        try {
            await deleteNote({ notebookId, noteId });

            if (session) {
                setUnlockedMap((prev) => ({
                    ...prev,
                    [notebookId]: {
                        ...prev[notebookId],
                        notes: (prev[notebookId]?.notes || []).filter((n) => n.id !== noteId),
                    },
                }));
            }
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    };

    return (
        <div className="page-body mt-0 pt-0 px-3">
            <PageHeader
                title="Tablero de Libretas"
                subtitle="Organiza tus espacios de notas visuales"
                className="mb-3"
                actions={
                    <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-md-end gap-2 w-100">
                        <Button type="button" variant={isTrashOpen ? "secondary" : "outline-secondary"} onClick={() => setIsTrashOpen((prev) => !prev)} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                            <IconTrash size={18} />
                            <span>Papelera</span>
                        </Button>

                        <Button type="button" variant="primary" onClick={handleQuickCreate} loading={isCreating} className="d-inline-flex align-items-center justify-content-center gap-1 w-100 w-md-auto">
                            <IconPlus size={18} />
                            <span>{isCreating ? "Creando..." : "Nueva Libreta"}</span>
                        </Button>
                    </div>
                }
            />

            {isTrashOpen && <TrashedNotebooksCarousel notebooks={trashedNotebooks} isLoading={isTrashed} isError={isTrashedError} restoringId={restoringId} onRestore={handleRestore} onClose={() => setIsTrashOpen(false)} />}

            {isError && (
                <div className="alert alert-danger" role="alert">
                    Error al sincronizar las libretas con el servidor.
                </div>
            )}

            {isLoading ? (
                <SectionLoader message="Cargando tablero de libretas..." />
            ) : (
                <NotebookBoard
                    notebooks={notebooks} // Lista de cuadernos
                    deletingId={deletingId}
                    unlockedNotesMap={unlockedMap}
                    onDelete={handleDelete}
                    onView={(notebook) => setSelectedNotebook(notebook)}
                    onEdit={(notebook) => setSelectedNotebook(notebook)}
                    onAddNote={(notebook) => setSelectedNotebook(notebook)}
                    onUpdateSize={handleUpdateSize}
                    onReorder={handleReorder}
                    onTogglePin={handleTogglePin}
                    onRequestLockAction={(nb, mode) => setLockModal({ open: true, notebook: nb, mode })}
                    onRelockSession={handleRelockSession}
                    onEditNote={handleEditNote}
                    onDeleteNote={handleDeleteNote}
                />
            )}

            <NotebookDetailModal
                key={selectedNotebook?.id || "empty-modal"} // identificador de referencia
                notebook={selectedNotebook} // Detalles del notebook
                isOpen={Boolean(selectedNotebook)}
                onClose={() => setSelectedNotebook(null)}
                onNotebookUpdated={(updatedNotebook) => setSelectedNotebook((prev) => (prev ? { ...prev, ...updatedNotebook } : prev))}
                onEditNote={handleEditNote}
                onCreateNote={handleCreateNote}
                onDeleteNote={handleDeleteNote}
            />

            <NotebookLockModal
                isOpen={lockModal.open}
                notebook={lockModal.notebook}
                mode={lockModal.mode}
                onLock={lockNotebook}
                onUnlock={unlockNotebook}
                isProcessing={isLocking || isUnlocking}
                onClose={(unlockedNotebook) => {
                    if (unlockedNotebook?.id) {
                        if (unlockedNotebook.isLocked && Array.isArray(unlockedNotebook.notes)) {
                            setUnlockedMap((prev) => ({
                                ...prev,
                                [unlockedNotebook.id]: {
                                    notes: unlockedNotebook.notes,
                                    unlockToken: unlockedNotebook.unlockToken,
                                },
                            }));
                        } else if (!unlockedNotebook.isLocked) {
                            handleRelockSession(unlockedNotebook.id);
                        }
                    }
                    setLockModal({ open: false, notebook: null, mode: "lock" });
                }}
            />
        </div>
    );
};
