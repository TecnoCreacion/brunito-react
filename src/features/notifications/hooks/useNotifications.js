import { useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useNotificationsQuery } from "../queries/useNotificationsQuery";
import { useMarkNotificationReadMutation } from "../mutations/useMarkNotificationReadMutation";
import { useMarkAllNotificationsReadMutation } from "../mutations/useMarkAllNotificationsReadMutation";
import { useRespondCompanyInvitationMutation } from "../mutations/useRespondCompanyInvitationMutation";
import { useRespondFamilyInvitationMutation } from "../mutations/useRespondFamilyInvitationMutation";

export const useNotifications = () => {
    const { user } = useAuth();
    const { data, isLoading, isError, refetch } = useNotificationsQuery(user?.id);

    const { mutateAsync: markAsRead } = useMarkNotificationReadMutation();
    const { mutateAsync: markAllAsRead, isPending: isMarkingAll } = useMarkAllNotificationsReadMutation();
    const { mutateAsync: respondCompany, isPending: isRespondingCompany, variables: companyVars } = useRespondCompanyInvitationMutation();
    const { mutateAsync: respondFamily, isPending: isRespondingFamily } = useRespondFamilyInvitationMutation();

    const [respondingTargetKey, setRespondingTargetKey] = useState(null);

    const items = data?.items ?? [];
    const unreadCount = data?.unreadCount ?? 0;
    const pendingActions = data?.pendingActions ?? [];

    const companyInvitations = pendingActions.filter((item) => item.category === "company_invitation" && item.status === "pending");

    const pendingInvitations = pendingActions.filter((item) => ["company_invitation", "family_invitation"].includes(item.category) && item.status === "pending");

    const handleAcceptInvitation = (companyId) => respondCompany({ companyId, decision: "accept" });
    const handleRejectInvitation = (companyId, reason = null) => respondCompany({ companyId, decision: "reject", reason });

    const respondInvitation = async (invitation, decision) => {
        const key = invitation.category === "family_invitation" ? `family-${invitation.familyId}` : `company-${invitation.companyId}`;

        setRespondingTargetKey(key);
        try {
            if (invitation.category === "family_invitation") {
                await respondFamily({ familyId: invitation.familyId, decision });
            } else {
                await respondCompany({ companyId: invitation.companyId, decision });
            }
        } finally {
            setRespondingTargetKey(null);
        }
    };

    return {
        items,
        unreadCount,
        pendingActions,
        companyInvitations,
        pendingInvitations,
        isLoading,
        isError,
        refetch,
        markAsRead,
        markAllAsRead,
        isMarkingAll,
        acceptInvitation: handleAcceptInvitation,
        rejectInvitation: handleRejectInvitation,
        respondInvitation,
        isRespondingInvitation: isRespondingCompany || isRespondingFamily,
        respondingCompanyId: companyVars?.companyId ?? null,
        respondingTargetKey,
    };
};
