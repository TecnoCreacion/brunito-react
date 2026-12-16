export const FAMILY_RELATIONSHIPS = [
    { value: "spouse", label: "Cónyuge / Pareja" },
    { value: "child", label: "Hijo / Hija" },
    { value: "parent", label: "Padre / Madre" },
    { value: "sibling", label: "Hermano / Hermana" },
    { value: "other", label: "Otro familiar" },
];

export const RELATIONSHIP_LABELS = {
    head: "Jefe/a de Familia",
    spouse: "Cónyuge / Pareja",
    child: "Hijo/a",
    parent: "Padre / Madre",
    sibling: "Hermano/a",
    other: "Familiar",
};

export const INVITATION_STATUS_META = {
    accepted: {
        label: "Vinculado",
        badgeClass: "bg-success-lt text-success",
        description: "Cuenta autorizada y vinculada",
    },
    pending: {
        label: "Pendiente autorización",
        badgeClass: "bg-warning-lt text-warning",
        description: "Notificación enviada; esperando confirmación del usuario",
    },
    unlinked: {
        label: "Sin cuenta vinculada",
        badgeClass: "bg-secondary-lt text-secondary",
        description: "Ficha familiar sin cuenta asociada aún",
    },
    rejected: {
        label: "Rechazado",
        badgeClass: "bg-danger-lt text-danger",
        description: "El usuario rechazó la vinculación de su cuenta",
    },
};

export const FAMILY_COUNTRIES = [
    { value: "Chile", label: "Chile (RUT)" },
    { value: "Argentina", label: "Argentina (DNI)" },
    { value: "Perú", label: "Perú (DNI)" },
    { value: "Colombia", label: "Colombia (CC)" },
    { value: "México", label: "México (CURP/RFC)" },
    { value: "España", label: "España (DNI/NIE)" },
];
