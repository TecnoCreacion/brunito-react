import { Link } from "react-router-dom";
import { IconBook2, IconPin, IconArrowRight } from "@tabler/icons-react";

export const RecentNotebooksWidget = ({ notebooks = [] }) => {
    return (
        <div className="card shadow-sm border-0 h-100">
            <div className="card-header d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                    <IconBook2 size={20} className="text-indigo" />
                    <h3 className="card-title mb-0">Cuadernos Recientes</h3>
                </div>

                <Link to="/notebooks" className="btn btn-sm btn-ghost-secondary d-inline-flex align-items-center gap-1">
                    <span>Ver todos</span>
                    <IconArrowRight size={14} />
                </Link>
            </div>

            <div className="list-group list-group-flush">
                {notebooks.length === 0 ? (
                    <div className="list-group-item text-center py-4 text-muted">Aún no tienes cuadernos creados.</div>
                ) : (
                    notebooks.map((notebook) => (
                        <Link key={notebook.id} to="/notebooks" className="list-group-item list-group-item-action d-flex align-items-start justify-content-between gap-2 py-3">
                            <div className="min-width-0">
                                <div className="fw-bold text-truncate d-flex align-items-center gap-1">
                                    <span>{notebook.title}</span>
                                    {notebook.is_pinned && <IconPin size={14} className="text-warning flex-shrink-0" />}
                                </div>
                                {notebook.description && <div className="text-muted small text-truncate mt-1">{notebook.description}</div>}
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};
