import { useProfileQuery } from "../queries/useProfileQuery";
import { useUpdateProfileMutation } from "../mutations/useUpdateProfileMutation";
import { useUpdatePersonalProfileMutation } from "../mutations/useUpdatePersonalProfileMutation";
import { useUpdatePasswordMutation } from "../mutations/useUpdatePasswordMutation";

export const useProfile = () => {
    const { data: profile, isLoading, isError, refetch } = useProfileQuery();
    const { mutateAsync: updateProfile, isPending: isUpdatingProfile } = useUpdateProfileMutation();
    const { mutateAsync: updatePersonalProfile, isPending: isUpdatingPersonalProfile } = useUpdatePersonalProfileMutation();
    const { mutateAsync: updatePassword, isPending: isUpdatingPassword } = useUpdatePasswordMutation();

    return {
        profile,
        isLoading,
        isError,
        refetch,
        updateProfile,
        isUpdatingProfile,
        updatePersonalProfile,
        isUpdatingPersonalProfile,
        updatePassword,
        isUpdatingPassword,
    };
};
