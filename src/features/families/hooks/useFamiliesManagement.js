import { alerts } from "@/shared/utils/alerts";
import { useFamiliesQuery } from "../queries/useFamiliesQuery";
import { useFamilyDetailQuery } from "../queries/useFamilyDetailQuery";
import { useCreateFamilyMutation } from "../mutations/useCreateFamilyMutation";
import { useUpdateFamilyMutation } from "../mutations/useUpdateFamilyMutation";
import { useDeleteFamilyMutation } from "../mutations/useDeleteFamilyMutation";
import { useAddFamilyMemberMutation } from "../mutations/useAddFamilyMemberMutation";
import { useUpdateFamilyMemberMutation } from "../mutations/useUpdateFamilyMemberMutation";
import { useRemoveFamilyMemberMutation } from "../mutations/useRemoveFamilyMemberMutation";
import { useResendFamilyInvitationMutation } from "../mutations/useResendFamilyInvitationMutation";
import { useCreateFamilyUnionMutation } from "../mutations/useCreateFamilyUnionMutation";
import { useDeleteFamilyUnionMutation } from "../mutations/useDeleteFamilyUnionMutation";
import { useCreateFamilyFiliationMutation } from "../mutations/useCreateFamilyFiliationMutation";
import { useDeleteFamilyFiliationMutation } from "../mutations/useDeleteFamilyFiliationMutation";

export const useFamiliesManagement = (selectedFamilyId = null) => {
    const { data: families = [], isLoading: isLoadingFamilies, isError } = useFamiliesQuery();
    const { data: activeFamily, isLoading: isLoadingDetail } = useFamilyDetailQuery(selectedFamilyId);

    const createFamilyMut = useCreateFamilyMutation();
    const updateFamilyMut = useUpdateFamilyMutation();
    const deleteFamilyMut = useDeleteFamilyMutation();

    const addMemberMut = useAddFamilyMemberMutation();
    const updateMemberMut = useUpdateFamilyMemberMutation();
    const removeMemberMut = useRemoveFamilyMemberMutation();
    const resendInvitationMut = useResendFamilyInvitationMutation();

    const createUnionMut = useCreateFamilyUnionMutation();
    const deleteUnionMut = useDeleteFamilyUnionMutation();
    const createFiliationMut = useCreateFamilyFiliationMutation();
    const deleteFiliationMut = useDeleteFamilyFiliationMutation();

    const getErrorMsg = (err, fallback) => err?.response?.data?.message || fallback;

    const createFamily = async (data) => {
        try {
            const res = await createFamilyMut.mutateAsync(data);
            alerts.success("Grupo familiar creado correctamente.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo crear el grupo familiar."));
            throw err;
        }
    };

    const updateFamily = async (id, data) => {
        try {
            const res = await updateFamilyMut.mutateAsync({ id, data });
            alerts.success("Grupo familiar actualizado correctamente.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo actualizar el grupo familiar."));
            throw err;
        }
    };

    const deleteFamily = async (id) => {
        try {
            await deleteFamilyMut.mutateAsync(id);
            alerts.success("Grupo familiar eliminado.");
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo eliminar el grupo familiar."));
            throw err;
        }
    };

    const addMember = async (data) => {
        if (!selectedFamilyId) return;
        try {
            const res = await addMemberMut.mutateAsync({ familyId: selectedFamilyId, data });
            alerts.success(res?.message || "Integrante agregado correctamente.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo agregar al integrante."));
            throw err;
        }
    };

    const updateMember = async (memberId, data) => {
        if (!selectedFamilyId) return;
        try {
            const res = await updateMemberMut.mutateAsync({ familyId: selectedFamilyId, memberId, data });
            alerts.success(res?.message || "Integrante actualizado correctamente.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo actualizar al integrante."));
            throw err;
        }
    };

    const removeMember = async (memberId) => {
        if (!selectedFamilyId) return;
        try {
            await removeMemberMut.mutateAsync({ familyId: selectedFamilyId, memberId });
            alerts.success("Integrante eliminado del grupo familiar.");
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo eliminar al integrante."));
            throw err;
        }
    };

    const resendInvitation = async (memberId) => {
        if (!selectedFamilyId) return;
        try {
            const res = await resendInvitationMut.mutateAsync({ familyId: selectedFamilyId, memberId });
            alerts.success(res?.message || "Invitación reenviada correctamente.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo reenviar la invitación."));
            throw err;
        }
    };

    const createUnion = async (data) => {
        if (!selectedFamilyId) return;
        try {
            const res = await createUnionMut.mutateAsync({ familyId: selectedFamilyId, data });
            alerts.success("Vínculo de pareja registrado en el árbol.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo registrar el vínculo de pareja."));
            throw err;
        }
    };

    const deleteUnion = async (unionId) => {
        if (!selectedFamilyId) return;
        try {
            await deleteUnionMut.mutateAsync({ familyId: selectedFamilyId, unionId });
            alerts.success("Vínculo de pareja eliminado.");
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo eliminar el vínculo de pareja."));
            throw err;
        }
    };

    const createFiliation = async (data) => {
        if (!selectedFamilyId) return;
        try {
            const res = await createFiliationMut.mutateAsync({ familyId: selectedFamilyId, data });
            alerts.success("Filiación agregada al árbol genealógico.");
            return res;
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo registrar la filiación."));
            throw err;
        }
    };

    const deleteFiliation = async (filiationId) => {
        if (!selectedFamilyId) return;
        try {
            await deleteFiliationMut.mutateAsync({ familyId: selectedFamilyId, filiationId });
            alerts.success("Filiación eliminada.");
        } catch (err) {
            alerts.error(getErrorMsg(err, "No se pudo eliminar la filiación."));
            throw err;
        }
    };

    return {
        families,
        activeFamily,
        isLoadingFamilies,
        isLoadingDetail,
        isError,

        createFamily,
        updateFamily,
        deleteFamily,
        isSavingFamily: createFamilyMut.isPending || updateFamilyMut.isPending,
        isDeletingFamily: deleteFamilyMut.isPending,

        addMember,
        updateMember,
        removeMember,
        resendInvitation,
        isSavingMember: addMemberMut.isPending || updateMemberMut.isPending,
        isRemovingMember: removeMemberMut.isPending,
        isResending: resendInvitationMut.isPending,

        createUnion,
        deleteUnion,
        createFiliation,
        deleteFiliation,
        isSavingGenealogy: createUnionMut.isPending || deleteUnionMut.isPending || createFiliationMut.isPending || deleteFiliationMut.isPending,
    };
};
