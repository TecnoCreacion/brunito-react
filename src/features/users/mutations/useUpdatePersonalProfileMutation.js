import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersKeys } from "../queries/usersKeys";
import { profileService } from "../services/profileService";
import { alerts } from "@/shared/utils/alerts";

export const useUpdatePersonalProfileMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData) => profileService.updatePersonalProfile(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: usersKeys.all });
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
            alerts.success("Datos personales actualizados correctamente.");
        },
        onError: (error) => {
            const message = error?.response?.data?.message || "No se pudieron guardar los datos personales.";
            alerts.error(message);
        },
    });
};
