import { useQuery } from "@tanstack/react-query";
import { familiesKeys } from "./familiesKeys";
import { familyService } from "../services/familyService";

export const useFamilyDetailQuery = (familyId) => {
    return useQuery({
        queryKey: familiesKeys.detail(familyId),
        queryFn: () => familyService.getFamilyById(familyId),
        enabled: Boolean(familyId),
    });
};
