import { useRouteError } from "react-router-dom";
import { IconServerOff } from "@tabler/icons-react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { ErrorStateView } from "../components/ErrorStateView";

export const ServerErrorPage = () => {
    useDocumentTitle("500 · Error inesperado");
    const routeError = useRouteError();

    const detailMessage = import.meta.env.DEV && routeError?.message ? `Detalle técnico: ${routeError.message}` : "Ocurrió un problema inesperado al procesar tu solicitud. Nuestro equipo ya fue notificado.";

    return <ErrorStateView code="500" title="Algo salió mal en el sistema" description={detailMessage} icon={IconServerOff} badgeVariant="danger" showRetry />;
};
