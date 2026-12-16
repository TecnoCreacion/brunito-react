import { IconLockAccess } from "@tabler/icons-react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { ErrorStateView } from "../components/ErrorStateView";

export const ForbiddenPage = () => {
    useDocumentTitle("403 · Acceso denegado");

    return <ErrorStateView code="403" title="Acceso restringido" description="No cuentas con los permisos necesarios para visualizar este recurso o realizar esta acción." icon={IconLockAccess} badgeVariant="warning" />;
};
