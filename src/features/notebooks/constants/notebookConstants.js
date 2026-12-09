export const NOTEBOOK_THEMES = {
    YELLOW_LINED: "yellow-lined",
    WHITE_BLANK: "white-blank",
};

export const NOTEBOOK_THEME_OPTIONS = [
    { value: NOTEBOOK_THEMES.YELLOW_LINED, label: "Amarillo Rayado", cardClass: "bg-warning-subtle text-dark border-warning-subtle" },
    { value: NOTEBOOK_THEMES.WHITE_BLANK, label: "Blanco Clásico", cardClass: "bg-white text-dark border-light" },
];

export const NOTEBOOK_SIZES = [
    { value: "sm", label: "Compacta" },
    { value: "md", label: "Mediana" },
    { value: "lg", label: "Amplia" },
];
