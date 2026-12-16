import { useNavigate } from "react-router-dom";
import { IconArrowLeft, IconHome, IconRefresh } from "@tabler/icons-react";
import { useAuth } from "@/shared/contexts/AuthContext";
import { Button } from "@/shared/components/Button";

export const ErrorStateView = ({ code = "404", title = "Página no encontrada", description = "La ruta que intentas visitar no existe o fue movida.", icon: IconComponent = null, badgeVariant = "primary", showRetry = false, onRetry = null }) => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const homePath = isAuthenticated ? "/dashboard" : "/";
    const homeLabel = isAuthenticated ? "Ir al Dashboard" : "Ir al Inicio";

    const handleRetry = () => {
        if (onRetry) {
            onRetry();
            return;
        }
        window.location.reload();
    };

    return (
        <div className="page page-center min-vh-100 bg-light">
            <div className="container-tight py-4">
                <div className="empty">
                    {IconComponent && (
                        <div className={`empty-icon mb-3 text-${badgeVariant}`}>
                            <span className={`avatar avatar-xl bg-${badgeVariant}-lt text-${badgeVariant} rounded-circle`}>
                                <IconComponent size={36} stroke={1.75} />
                            </span>
                        </div>
                    )}

                    <div className="empty-header">{code}</div>

                    <p className="empty-title text-dark">{title}</p>

                    <p className="empty-subtitle text-secondary">{description}</p>

                    <div className="empty-action d-flex flex-wrap align-items-center justify-content-center gap-2">
                        <Button type="button" variant="outline-secondary" onClick={() => navigate(-1)} className="d-inline-flex align-items-center gap-1">
                            <IconArrowLeft size={16} />
                            <span>Volver atrás</span>
                        </Button>

                        {showRetry && (
                            <Button type="button" variant="outline-primary" onClick={handleRetry} className="d-inline-flex align-items-center gap-1">
                                <IconRefresh size={16} />
                                <span>Reintentar</span>
                            </Button>
                        )}

                        <Button type="button" variant="primary" onClick={() => navigate(homePath, { replace: true })} className="d-inline-flex align-items-center gap-1">
                            <IconHome size={16} />
                            <span>{homeLabel}</span>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
