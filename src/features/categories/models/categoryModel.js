export const createCategoryModel = (data = {}) => ({
    id: data.id ?? null,
    userId: data.userId ?? null,
    companyId: data.companyId ?? null,
    name: data.name ?? "",
    type: data.type ?? "expense", // "expense" | "income" | "general"
    color: data.color ?? null,
    icon: data.icon ?? null,
    description: data.description ?? "",
    isActive: Boolean(data.isActive ?? true),
    createdAt: data.createdAt ?? null,
});

export const INITIAL_CATEGORY_FORM = {
    companyId: null,
    name: "",
    type: "expense",
    color: "",
    icon: "",
    description: "",
    isActive: true,
};
