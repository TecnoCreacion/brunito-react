import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { NotificationBellDropdown } from "@/features/notifications";
import { Avatar } from "@/shared/components/Avatar/Avatar";
import { APP_MENU } from "@/config/menu";
import "./AppNavbar.css";

const resolveMenuBadge = (item) => {
    if (!item.isReady) {
        return {
            text: item.badge || "Pronto",
            variant: item.badgeVariant || "secondary",
        };
    }

    if (!item.badge) return null;

    if (typeof item.badge === "object") {
        return {
            text: item.badge.text,
            variant: item.badge.variant || "azure",
        };
    }

    return {
        text: item.badge,
        variant: item.badgeVariant || "azure",
    };
};

export const AppNavbar = ({ notificationsState = {} }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const menuCollapseRef = useRef(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const displayName = user?.name || "Usuario";

    const isPathActive = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

    const isGroupActive = (children = []) => children.some((child) => isPathActive(child.to));

    const closeAllMenus = () => {
        setIsMobileMenuOpen(false);

        if (menuCollapseRef.current) {
            menuCollapseRef.current.classList.remove("show");
        }

        document.querySelectorAll(".navbar .dropdown-menu.show, .navbar .dropdown-toggle.show").forEach((el) => el.classList.remove("show"));
    };

    useEffect(() => {
        closeAllMenus();
    }, [location.pathname]);

    const handleToggleMobileMenu = () => {
        setIsMobileMenuOpen((prev) => !prev);
    };

    const handleLogout = () => {
        closeAllMenus();
        logout();
    };

    const renderBadge = (item) => {
        const badgeMeta = resolveMenuBadge(item);
        if (!badgeMeta?.text) return null;

        return (
            <span className={`badge bg-${badgeMeta.variant}-lt text-${badgeMeta.variant} ms-2`} style={{ fontSize: "0.65rem" }}>
                {badgeMeta.text}
            </span>
        );
    };

    const canSendNotifications = [1, 2].includes(Number(user?.profile_id ?? user?.profile?.id)) || (Array.isArray(user?.companies) && user.companies.length > 0);

    return (
        <div className="sticky-top w-100">
            {/* CABECERA SUPERIOR: Identidad y Menú de Usuario */}
            <header className="navbar navbar-expand-md navbar-light d-print-none">
                <div className="container-xl">
                    <button className="navbar-toggler" type="button" onClick={handleToggleMobileMenu} aria-controls="navbar-menu" aria-expanded={isMobileMenuOpen} aria-label="Alternar navegación">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <h1 className="navbar-brand navbar-brand-autodark d-none-navbar-horizontal pe-0 pe-md-3">
                        <Link to="/dashboard" onClick={closeAllMenus}>
                            <span className="text-primary font-weight-bold fs-2">BrunOS</span>
                        </Link>
                    </h1>

                    <div className="navbar-nav flex-row order-md-last align-items-center gap-1">
                        <NotificationBellDropdown
                            items={notificationsState.items}
                            unreadCount={notificationsState.unreadCount}
                            onMarkAsRead={notificationsState.markAsRead}
                            onMarkAllAsRead={notificationsState.markAllAsRead}
                            isMarkingAll={notificationsState.isMarkingAll}
                            onRespondInvitation={notificationsState.respondInvitation}
                            respondingTargetKey={notificationsState.respondingTargetKey}
                            onAcceptInvitation={notificationsState.acceptInvitation}
                            onRejectInvitation={notificationsState.rejectInvitation}
                            isResponding={notificationsState.isRespondingInvitation}
                            respondingCompanyId={notificationsState.respondingCompanyId}
                        />

                        <div className="nav-item dropdown">
                            <button type="button" className="nav-link d-flex lh-1 text-reset p-0 btn btn-link text-decoration-none" data-bs-toggle="dropdown" aria-expanded="false">
                                <Avatar name={displayName} size="sm" />

                                <div className="d-none d-xl-block ps-2 text-start">
                                    <div>{displayName}</div>
                                    <div className="mt-1 small text-muted">{user?.profile?.name || "Rol"}</div>
                                </div>
                            </button>

                            <div className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                                <Link to="/profile" className="dropdown-item" onClick={closeAllMenus}>
                                    Perfil
                                </Link>

                                <div className="dropdown-divider"></div>

                                <button type="button" onClick={handleLogout} className="dropdown-item text-danger">
                                    Cerrar Sesión
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* CABECERA INFERIOR: Navegación del ERP */}
            <header className="navbar-expand-md">
                <div ref={menuCollapseRef} className={`collapse navbar-collapse ${isMobileMenuOpen ? "show" : ""}`} id="navbar-menu">
                    <div className="navbar navbar-light">
                        <div className="container-xl">
                            <ul className="navbar-nav">
                                {APP_MENU.map((item) =>
                                    item.children ? (
                                        <li key={item.id} className={`nav-item dropdown ${isGroupActive(item.children) ? "active" : ""}`}>
                                            <button type="button" className="nav-link dropdown-toggle btn btn-link text-decoration-none" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                                                <span className="nav-link-title">{item.label}</span>
                                            </button>

                                            <div className="dropdown-menu">
                                                {item.children
                                                    .filter((child) => !child.requiresCompanyOrAdmin || canSendNotifications)
                                                    .map((child) => (
                                                        <Link key={child.to} className={`dropdown-item d-flex justify-content-between align-items-center ${isPathActive(child.to) ? "active" : ""} ${!child.isReady ? "text-muted" : ""}`} to={child.to} onClick={closeAllMenus}>
                                                            <span>{child.label}</span>
                                                            {renderBadge(child)}
                                                        </Link>
                                                    ))}
                                            </div>
                                        </li>
                                    ) : (
                                        <li key={item.id} className={`nav-item ${isPathActive(item.to) ? "active" : ""}`}>
                                            <Link className={`nav-link d-flex align-items-center ${!item.isReady ? "text-muted" : ""}`} to={item.to} onClick={closeAllMenus}>
                                                <span className="nav-link-title">{item.label}</span>
                                                {renderBadge(item)}
                                            </Link>
                                        </li>
                                    ),
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
};
