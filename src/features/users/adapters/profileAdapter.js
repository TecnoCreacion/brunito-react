export const adaptProfileFromApi = (apiUser) => {
    const rawProfile = apiUser?.user_profile ?? apiUser?.profile ?? {};

    return {
        id: apiUser?.id ?? null,
        name: apiUser?.name ?? "",
        email: apiUser?.email ?? "",
        country: apiUser?.country ?? "Chile",
        identifier: apiUser?.identifier ?? "",
        personalProfile: {
            firstName: rawProfile?.first_name ?? "",
            lastName: rawProfile?.last_name ?? "",
            phone: rawProfile?.phone ?? "",
            birthDate: rawProfile?.birth_date ?? "",
            address: rawProfile?.address ?? "",
            city: rawProfile?.city ?? "",
            timezone: rawProfile?.timezone ?? "America/Santiago",
            preferredCurrency: rawProfile?.preferred_currency ?? "CLP",
        },
        emailHistories: (apiUser?.email_histories ?? []).map((item) => ({
            id: item.id,
            email: item.email,
            isActive: Boolean(item.is_active),
            createdAt: item.created_at,
            deactivatedAt: item.deactivated_at,
        })),
    };
};

export const adaptPersonalProfileToApi = (formData) => ({
    country: formData.country || "Chile",
    identifier: formData.identifier ? String(formData.identifier).trim() : null,
    first_name: formData.firstName ? String(formData.firstName).trim() : null,
    last_name: formData.lastName ? String(formData.lastName).trim() : null,
    phone: formData.phone ? String(formData.phone).trim() : null,
    birth_date: formData.birthDate || null,
    address: formData.address ? String(formData.address).trim() : null,
    city: formData.city ? String(formData.city).trim() : null,
    timezone: formData.timezone || "America/Santiago",
    preferred_currency: formData.preferredCurrency || "CLP",
});
