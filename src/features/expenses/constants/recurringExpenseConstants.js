export const RECURRING_FREQUENCIES = {
    MONTHLY: "monthly",
    BIMONTHLY: "bimonthly",
    QUARTERLY: "quarterly",
    ANNUAL: "annual",
    IRREGULAR: "irregular",
};

export const RECURRING_FREQUENCY_OPTIONS = [
    { value: RECURRING_FREQUENCIES.MONTHLY, label: "Mensual" },
    { value: RECURRING_FREQUENCIES.BIMONTHLY, label: "Bimestral (cada 2 meses)" },
    { value: RECURRING_FREQUENCIES.QUARTERLY, label: "Trimestral (cada 3 meses)" },
    { value: RECURRING_FREQUENCIES.ANNUAL, label: "Anual" },
    { value: RECURRING_FREQUENCIES.IRREGULAR, label: "Irregular / A demanda (ej: Gas)" },
];

export const RECURRING_FREQUENCY_META = {
    [RECURRING_FREQUENCIES.MONTHLY]: { label: "Mensual", badgeClass: "bg-azure-lt text-azure" },
    [RECURRING_FREQUENCIES.BIMONTHLY]: { label: "Bimestral", badgeClass: "bg-indigo-lt text-indigo" },
    [RECURRING_FREQUENCIES.QUARTERLY]: { label: "Trimestral", badgeClass: "bg-purple-lt text-purple" },
    [RECURRING_FREQUENCIES.ANNUAL]: { label: "Anual", badgeClass: "bg-teal-lt text-teal" },
    [RECURRING_FREQUENCIES.IRREGULAR]: { label: "A demanda", badgeClass: "bg-secondary-lt text-secondary" },
};
