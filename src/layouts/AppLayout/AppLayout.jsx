import { Outlet } from "react-router-dom";
import { AppNavbar } from "./AppNavbar";
import { useNotifications, PendingInvitationsBanner } from "@/features/notifications";
import "@/assets/styles/utilities.css";

export const AppLayout = () => {
    const notificationsState = useNotifications();

    return (
        <div className="page">
            <AppNavbar notificationsState={notificationsState} />

            {/* <Sidebar /> Aquí irá el menú lateral dinámico en el futuro */}
            <div className="page-wrapper">
                <PendingInvitationsBanner invitations={notificationsState.companyInvitations} onAccept={notificationsState.acceptInvitation} onReject={notificationsState.rejectInvitation} isResponding={notificationsState.isRespondingInvitation} respondingCompanyId={notificationsState.respondingCompanyId} />

                <div className="page-body">
                    {/* Aquí se renderizarán los módulos del ERP (Usuarios, Empresas, etc.) */}
                    <Outlet />
                </div>
            </div>
        </div>
    );
};
