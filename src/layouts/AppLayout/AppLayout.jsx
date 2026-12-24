import { Outlet } from "react-router-dom";
import { AppNavbar } from "./AppNavbar";
import { Footer } from "@/shared/components/Footer";
import { useNotifications, PendingInvitationsBanner } from "@/features/notifications";
import { TutorialOverlay } from "@/features/tutorials";
import "@/assets/styles/utilities.css";

export const AppLayout = () => {
    const notificationsState = useNotifications();

    return (
        <div className="page d-flex flex-column min-vh-100">
            <AppNavbar notificationsState={notificationsState} />

            {/* <Sidebar /> Aquí irá el menú lateral dinámico en el futuro */}
            <div className="page-wrapper">
                <PendingInvitationsBanner
                    invitations={notificationsState.pendingInvitations} // Invitaciones
                    onRespond={notificationsState.respondInvitation}
                    isResponding={notificationsState.isRespondingInvitation}
                    respondingTargetKey={notificationsState.respondingTargetKey}
                />

                <div className="page-body flex-grow-1 mt-3">
                    {/* Aquí se renderizarán los módulos del ERP (Usuarios, Empresas, etc.) */}
                    <Outlet />
                </div>
            </div>

            <Footer variant="app" />
            <TutorialOverlay />
        </div>
    );
};
