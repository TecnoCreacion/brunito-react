import { IconTools } from "@tabler/icons-react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { ErrorStateView } from "../components/ErrorStateView";

export const UnderConstructionPage = () => {
    useDocumentTitle("Módulo en desarrollo");

    return <ErrorStateView code="Pronto" title="Este módulo está en construcción" description="Estamos trabajando en esta funcionalidad de BrunOS. Muy pronto estará disponible en tu espacio de trabajo." icon={IconTools} badgeVariant="teal" />;
};
