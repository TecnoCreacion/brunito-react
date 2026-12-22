import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/shared/components/PageHeader";
import { Button } from "@/shared/components/Button";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconSend, IconLink, IconUsers } from "@tabler/icons-react";
import { notificationsApi } from "../api/notificationsApi";
import { useSendNotificationMutation } from "../mutations/useSendNotificationMutation";
import { SYSTEM_ROUTE_OPTIONS } from "../constants/notificationRoutesCatalog";

export const NotificationsPage = () => {
    const {
        data: options,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["notifications", "compose-options"],
        queryFn: async () => {
            const { data } = await notificationsApi.getComposeOptions();
            return data?.data ?? data;
        },
    });

    const { mutateAsync: sendNotification, isPending } = useSendNotificationMutation();

    const isSuperUser = Boolean(options?.is_super_user);
    const canExternalLinks = Boolean(options?.can_external_links);
    const users = options?.users ?? [];
    const profiles = options?.profiles ?? [];

    const [form, setForm] = useState({
        targetType: "users", // "users" | "profile" | "all"
        userIds: [],
        profileId: "",
        title: "",
        message: "",
        linkMode: "internal", // "none" | "internal" | "external"
        internalUrl: "/dashboard",
        externalUrl: "",
        actionLabel: "",
    });

    useEffect(() => {
        if (!isSuperUser && form.targetType !== "users") {
            setForm((prev) => ({ ...prev, targetType: "users" }));
        }
    }, [isSuperUser, form.targetType]);

    const handleToggleUser = (userId) => {
        setForm((prev) => {
            const exists = prev.userIds.includes(userId);
            return {
                ...prev,
                userIds: exists ? prev.userIds.filter((id) => id !== userId) : [...prev.userIds, userId],
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const actionUrl = form.linkMode === "internal" ? form.internalUrl : form.linkMode === "external" && canExternalLinks ? form.externalUrl.trim() : null;

        await sendNotification({
            target_type: form.targetType,
            user_ids: form.targetType === "users" ? form.userIds : undefined,
            profile_id: form.targetType === "profile" ? Number(form.profileId) : undefined,
            title: form.title.trim(),
            message: form.message.trim(),
            action_url: actionUrl || null,
            action_label: form.actionLabel.trim() || null,
        });

        setForm((prev) => ({
            ...prev,
            title: "",
            message: "",
            externalUrl: "",
            actionLabel: "",
            userIds: [],
        }));
    };

    if (isLoading) {
        return <SectionLoader message="Cargando opciones de notificaciones..." />;
    }

    if (isError) {
        return (
            <div className="container-xl py-4">
                <div className="alert alert-danger mb-0">No tienes permisos para enviar notificaciones o ocurrió un error al cargar el módulo.</div>
            </div>
        );
    }

    return (
        <div className="container-xl py-4">
            <PageHeader title="Envío de Notificaciones" subtitle={isSuperUser ? "Modo Administrador: puedes enviar avisos a cualquier usuario, perfil o enlace externo." : "Envía avisos a los miembros de tus empresas con enlaces internos del sistema."} />

            <form className="card border-0 shadow-sm" onSubmit={handleSubmit}>
                <div className="card-body">
                    <div className="row g-4">
                        {/* DESTINATARIOS */}
                        <div className="col-12">
                            <label className="form-label fw-semibold d-inline-flex align-items-center gap-1">
                                <IconUsers size={16} />
                                <span>Destinatarios</span>
                            </label>

                            {isSuperUser && (
                                <div className="btn-group w-100 mb-3" role="group">
                                    <button type="button" className={`btn ${form.targetType === "users" ? "btn-primary" : "btn-outline-secondary"}`} onClick={() => setForm((p) => ({ ...p, targetType: "users" }))}>
                                        Usuarios específicos
                                    </button>
                                    <button type="button" className={`btn ${form.targetType === "profile" ? "btn-primary" : "btn-outline-secondary"}`} onClick={() => setForm((p) => ({ ...p, targetType: "profile" }))}>
                                        Por tipo de perfil
                                    </button>
                                    <button type="button" className={`btn ${form.targetType === "all" ? "btn-primary" : "btn-outline-secondary"}`} onClick={() => setForm((p) => ({ ...p, targetType: "all" }))}>
                                        Todos los usuarios
                                    </button>
                                </div>
                            )}

                            {form.targetType === "profile" && isSuperUser && (
                                <select className="form-select" required value={form.profileId} onChange={(e) => setForm((p) => ({ ...p, profileId: e.target.value }))}>
                                    <option value="">Selecciona un perfil...</option>
                                    {profiles.map((prof) => (
                                        <option key={prof.id} value={prof.id}>
                                            {prof.name}
                                        </option>
                                    ))}
                                </select>
                            )}

                            {form.targetType === "users" && (
                                <div className="border rounded p-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                                    {users.length === 0 ? (
                                        <div className="text-muted small p-2">No hay otros usuarios disponibles en tus empresas.</div>
                                    ) : (
                                        users.map((u) => (
                                            <label key={u.id} className="form-check mb-1">
                                                <input type="checkbox" className="form-check-input" checked={form.userIds.includes(u.id)} onChange={() => handleToggleUser(u.id)} />
                                                <span className="form-check-label small">
                                                    <strong>{u.name}</strong> ({u.email})
                                                </span>
                                            </label>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>

                        {/* CONTENIDO */}
                        <div className="col-12 col-md-6">
                            <label className="form-label fw-semibold">Título</label>
                            <input type="text" className="form-control" required maxLength={120} placeholder="Ej: Actualización importante" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label fw-semibold">Texto del botón (opcional)</label>
                            <input type="text" className="form-control" maxLength={60} placeholder="Ej: Ir al módulo" value={form.actionLabel} onChange={(e) => setForm((p) => ({ ...p, actionLabel: e.target.value }))} />
                        </div>

                        <div className="col-12">
                            <label className="form-label fw-semibold">Mensaje</label>
                            <textarea className="form-control" rows={3} required maxLength={1000} placeholder="Escribe el mensaje que verán los usuarios en su campana..." value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} />
                        </div>

                        {/* ENLACE / REDIRECCIÓN */}
                        <div className="col-12">
                            <label className="form-label fw-semibold d-inline-flex align-items-center gap-1">
                                <IconLink size={16} />
                                <span>Enlace de redirección</span>
                            </label>

                            <div className="row g-3">
                                <div className="col-12 col-md-4">
                                    <select className="form-select" value={form.linkMode} onChange={(e) => setForm((p) => ({ ...p, linkMode: e.target.value }))}>
                                        <option value="none">Sin enlace</option>
                                        <option value="internal">Página del sistema</option>
                                        {canExternalLinks && <option value="external">Enlace externo (URL libre)</option>}
                                    </select>
                                </div>

                                {form.linkMode === "internal" && (
                                    <div className="col-12 col-md-8">
                                        <select className="form-select" value={form.internalUrl} onChange={(e) => setForm((p) => ({ ...p, internalUrl: e.target.value }))}>
                                            {SYSTEM_ROUTE_OPTIONS.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label} ({opt.value})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}

                                {form.linkMode === "external" && canExternalLinks && (
                                    <div className="col-12 col-md-8">
                                        <input type="url" className="form-control" required placeholder="https://..." value={form.externalUrl} onChange={(e) => setForm((p) => ({ ...p, externalUrl: e.target.value }))} />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card-footer text-end">
                    <Button type="submit" variant="primary" loading={isPending} disabled={form.targetType === "users" && form.userIds.length === 0} className="d-inline-flex align-items-center gap-1">
                        <IconSend size={16} />
                        <span>Enviar Notificación</span>
                    </Button>
                </div>
            </form>
        </div>
    );
};
