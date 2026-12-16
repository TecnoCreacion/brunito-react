import { useQuery } from "@tanstack/react-query";
import { familiesKeys } from "./familiesKeys";
import { familyService } from "../services/familyService";

export const useFamiliesQuery = () => {
    return useQuery({
        queryKey: familiesKeys.lists(),
        queryFn: () => familyService.getFamilies(),
    });
};
