import { IconFileSearch } from "@tabler/icons-react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { ErrorStateView } from "../components/ErrorStateView";

export const NotFoundPage = () => {
    useDocumentTitle("404 · Página no encontrada");

    return <ErrorStateView code="404" title="Ups… No encontramos esta página" description="La dirección que ingresaste no existe, cambió de ubicación o el enlace está roto." icon={IconFileSearch} badgeVariant="azure" />;
};
