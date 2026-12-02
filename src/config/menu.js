export const APP_MENU = [
    {
        id: "dashboard",
        label: "Dashboard",
        to: "/dashboard",
        isReady: true,
    },
    {
        id: "planners",
        label: "Agenda",
        to: "/planners",
        isReady: true,
    },
    {
        id: "notebooks",
        label: "Notas",
        to: "/notebooks",
        isReady: true,
    },
    {
        id: "finance",
        label: "Finanzas",
        children: [
            { label: "Control de Gastos", to: "/expenses", isReady: true },
            { label: "Deudas y Cuotas", to: "/debts", isReady: false },
            { label: "Cuentas y Tarjetas", to: "/accounts", isReady: false },
            { label: "Bancos", to: "/banks", isReady: false },
        ],
    },
    {
        id: "commerce",
        label: "Catálogo",
        children: [
            { label: "Tiendas y Sucursales", to: "/stores", isReady: false },
            { label: "Productos y Precios", to: "/products", isReady: false },
            { label: "Promociones", to: "/promotions", isReady: false },
            { label: "Biblioteca y Contenidos", to: "/libraries", isReady: false },
        ],
    },
    {
        id: "organization",
        label: "Organización",
        children: [
            { label: "Empresas", to: "/companies", isReady: false },
            { label: "Familias", to: "/families", isReady: false },
            { label: "Usuarios", to: "/users", isReady: false },
            { label: "Roles y Perfiles", to: "/roles", isReady: false },
        ],
    },
];
