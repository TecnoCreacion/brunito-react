export const TUTORIAL_REGISTRY = {
    "/dashboard": {
        tourKey: "dashboard",
        version: 1,
        title: "Bienvenido a tu Panel Principal",
        steps: [
            {
                target: null,
                title: "¡Bienvenido a tu Panel Principal!",
                description: "Este es tu centro de mando en BrunOS. Aquí tienes una vista rápida de tus tareas del día, el resumen de tu semana, tus próximos compromisos y tus cuadernos recientes para empezar tu jornada en orden.",
                mobileDescription: "Tu centro de mando en BrunOS: desde aquí ves tu resumen semanal, agenda de hoy y cuadernos recientes en un solo lugar.",
            },
            {
                target: '[data-tour="dashboard-quick-actions"]',
                title: "Acciones Rápidas",
                description: "Desde aquí puedes ir a tu agenda completa, crear una tarea fija recurrente o agendar un nuevo recordatorio.",
                placement: "bottom",
                hideOnMobile: true,
            },
            {
                target: '[data-tour="dashboard-summary-cards"]',
                title: "Resumen de tu Semana",
                description: "Revisa de un vistazo tus tareas de hoy, compromisos semanales, próximos eventos y cuadernos activos.",
                placement: "bottom",
                hideOnMobile: true,
            },
            {
                target: '[data-tour="dashboard-today-agenda"]',
                title: "Agenda de Hoy y Próximos",
                description: "Consulta rápidamente tus pendientes del día y los próximos compromisos programados.",
                mobileDescription: "Revisa tus pendientes de hoy y próximos eventos. Toca el botón superior de resumen para crear tareas rápidas.",
                placement: "top",
            },
            {
                target: '[data-tour="dashboard-recent-notebooks"]',
                title: "Cuadernos Recientes",
                description: "Aquí ves un resumen de tus libretas y notas más recientes. Haz clic en cualquiera o en «Ver todos» para acceder al tablero completo, revisar tus notas y agregar nuevas.",
                mobileDescription: "Tus notas recientes. Toca cualquiera o «Ver todos» para abrir el tablero completo.",
                placement: "top",
            },
        ],
    },

    "/profile": {
        tourKey: "profile",
        version: 1,
        title: "Mi Perfil y Seguridad",
        steps: [
            {
                target: null,
                title: "Administra tu Cuenta",
                description: "Aquí puedes actualizar tus datos personales, revisar el historial de cambios de correo y gestionar tu contraseña de acceso para mantener tu cuenta segura.",
                mobileDescription: "Actualiza tus datos personales, revisa tu historial de correos y cambia tu contraseña aquí.",
            },
        ],
    },

    "/planners": {
        tourKey: "planners",
        version: 1,
        title: "Agenda y Planificador",
        steps: [
            {
                target: null,
                title: "Organiza tu Tiempo",
                description: "Usa el calendario en vista mes, semana, día o agenda para gestionar tus recordatorios. Desde el panel lateral (o «Controles y Filtros» en móvil) puedes crear tareas fijas recurrentes, fechas importantes y filtrar por etiquetas.",
                mobileDescription: "Gestiona tus eventos en el calendario y toca «Controles y Filtros» para ver tareas fijas, fechas importantes y etiquetas.",
            },
        ],
    },

    "/notebooks": {
        tourKey: "notebooks",
        version: 1,
        title: "Libretas y Notas",
        steps: [
            {
                target: null,
                title: "Tu Tablero de Notas",
                description: "Crea libretas para organizar tus ideas, listas y apuntes importantes. Puedes fijar las más usadas, proteger notas sensibles y recuperar elementos eliminados desde la papelera.",
                mobileDescription: "Crea, fija y organiza tus notas y listas en un solo lugar.",
            },
        ],
    },

    "/expenses": {
        tourKey: "expenses",
        version: 1,
        title: "Control de Gastos e Ingresos",
        steps: [
            {
                target: null,
                title: "Tu Centro Financiero",
                description: "Registra tus ingresos y egresos, controla tus gastos fijos mensuales y analiza tu rendimiento anual. Puedes usar este módulo en modo personal o separado por cada empresa que gestiones.",
                mobileDescription: "Registra ingresos, gastos fijos y revisa tu balance personal o por empresa.",
            },
        ],
    },

    "/companies": {
        tourKey: "companies",
        version: 1,
        title: "Gestión de Empresas",
        steps: [
            {
                target: null,
                title: "Tus Organizaciones",
                description: "Crea y administra tus empresas desde aquí. Al vincular una empresa se habilitan los módulos corporativos de sucursales, inventario, personal, remuneraciones y finanzas empresariales.",
                mobileDescription: "Crea y administra tus empresas para habilitar sucursales, equipo y finanzas corporativas.",
            },
        ],
    },

    "/branches": {
        tourKey: "branches",
        version: 1,
        title: "Tiendas y Sucursales",
        steps: [
            {
                target: null,
                title: "Administra tus Sedes",
                description: "Gestiona las tiendas y sucursales de tus empresas, revisa sus datos de ubicación y organiza los puntos operativos desde un solo listado.",
                mobileDescription: "Gestiona las tiendas y sucursales asociadas a tus empresas.",
            },
        ],
    },

    "/stores": {
        tourKey: "branches",
        version: 1,
        title: "Tiendas y Sucursales",
        steps: [
            {
                target: null,
                title: "Administra tus Sedes",
                description: "Gestiona las tiendas y sucursales de tus empresas, revisa sus datos de ubicación y organiza los puntos operativos desde un solo listado.",
                mobileDescription: "Gestiona las tiendas y sucursales asociadas a tus empresas.",
            },
        ],
    },

    "/products": {
        tourKey: "products",
        version: 1,
        title: "Catálogo de Productos",
        steps: [
            {
                target: null,
                title: "Tu Inventario y Catálogo",
                description: "Registra productos, consulta existencias por sucursal y lleva el control de movimientos de stock para mantener tu catálogo siempre actualizado.",
                mobileDescription: "Administra tu catálogo de productos y consulta su disponibilidad.",
            },
        ],
    },

    "/employees": {
        tourKey: "employees",
        version: 1,
        title: "Gestión de Trabajadores",
        steps: [
            {
                target: null,
                title: "Tu Equipo de Trabajo",
                description: "Administra las fichas laborales de los trabajadores de tu empresa, sus contratos, datos previsionales y estados (activo, licencia médica, suspendido o finiquitado).",
                mobileDescription: "Gestiona fichas laborales, contratos y datos de tu equipo.",
            },
        ],
    },

    "/payrolls": {
        tourKey: "payrolls",
        version: 1,
        title: "Remuneraciones e Informes",
        steps: [
            {
                target: null,
                title: "Informes de Remuneraciones",
                description: "Revisa y gestiona la entrega de informes y liquidaciones mensuales de remuneraciones para el personal de tus empresas.",
                mobileDescription: "Consulta y gestiona los informes mensuales de remuneraciones.",
            },
        ],
    },

    "/debts": {
        tourKey: "debts",
        version: 1,
        title: "Gestión de Deudas y Cuotas",
        steps: [
            {
                target: null,
                title: "Control de Deudas y Cobros",
                description: "Lleva el control de tus deudas por pagar y por cobrar, proyecta cuotas o abonos y registra pagos sincronizados automáticamente con tus gastos e ingresos.",
                mobileDescription: "Controla tus deudas, cuotas y cobros conectados con tus finanzas.",
            },
        ],
    },

    "/families": {
        tourKey: "families",
        version: 1,
        title: "Grupos Familiares",
        steps: [
            {
                target: null,
                title: "Tu Entorno Familiar",
                description: "Crea grupos familiares, invita a tus seres queridos y administra los miembros vinculados para compartir y coordinar información dentro de BrunOS.",
                mobileDescription: "Crea tu grupo familiar, invita miembros y gestiona tu entorno compartido.",
            },
        ],
    },
};
