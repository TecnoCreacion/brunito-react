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
        id: "families",
        label: "Mi Familia",
        to: "/families",
        isReady: true,
    },
    {
        id: "finance",
        label: "Finanzas",
        children: [
            { label: "Control de Gastos", to: "/expenses", isReady: true, badge: "Beta", badgeVariant: "azure" },
            { label: "Deudas y Cuotas", to: "/debts", isReady: true, badge: "Beta", badgeVariant: "azure" },
            { label: "Cuentas y Tarjetas", to: "/accounts", isReady: false },
            { label: "Bancos", to: "/banks", isReady: false },
        ],
    },
    {
        id: "commerce",
        label: "Catálogo",
        children: [
            { label: "Productos y Precios", to: "/products", isReady: true, badge: "Beta", badgeVariant: "purple" },
            { label: "Promociones", to: "/promotions", isReady: false },
            { label: "Biblioteca y Contenidos", to: "/libraries", isReady: false },
        ],
    },
    {
        id: "hr",
        label: "Recursos Humanos",
        children: [
            { label: "Personal y Contratos", to: "/employees", isReady: true },
            { label: "Remuneraciones", to: "/payrolls", isReady: true },
        ],
    },
    {
        id: "organization",
        label: "Organización",
        children: [
            { label: "Empresas", to: "/companies", isReady: true },
            { label: "Tiendas y Sucursales", to: "/stores", isReady: true },
            { label: "Notificaciones", to: "/notifications", isReady: true, requiresCompanyOrAdmin: true },
            { label: "Usuarios", to: "/users", isReady: false },
            { label: "Roles y Perfiles", to: "/roles", isReady: false },
        ],
    },
    {
        id: "operations",
        label: "Operaciones",
        children: [
            { label: "Servicios y Trabajos", to: "/services", isReady: true, badge: "Nuevo", badgeVariant: "teal" },
            { label: "Clientes", to: "/clients", isReady: true },
        ],
    },
];
