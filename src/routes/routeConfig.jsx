import { AppLayout } from "@/layouts/AppLayout/AppLayout";
import { PublicLayout } from "@/layouts/PublicLayout/PublicLayout";
import { AuthLayout } from "@/layouts/AuthLayout/AuthLayout";
import { HomePage } from "@/features/landing/pages/HomePage";
import { PrivateRoute } from "./guards/PrivateRoute";
import { PublicRoute } from "./guards/PublicRoute";
import { authRoutes } from "@/features/auth";
import { usersRoutes } from "@/features/users";
import { dashboardRoutes } from "@/features/dashboard";
import { plannersRoutes } from "@/features/planners";
import { notebooksRoutes } from "@/features/notebooks";
import { expensesRoutes } from "@/features/expenses";
import { companiesRoutes } from "@/features/companies";
import { branchesRoutes } from "@/features/branches";
import { productsRoutes } from "@/features/products";
import { employeesRoutes } from "@/features/employees";
import { payrollsRoutes } from "@/features/payrolls";
import { debtsRoutes } from "@/features/debts";
import { familiesRoutes } from "@/features/families";
import { ServerErrorPage, errorRoutes } from "@/features/errors";

export const routeConfig = [
    {
        // 1. Rutas del ERP (Autenticadas - Tienen el AppLayout con Navbar interno)
        element: <AppLayout />,
        children: [
            {
                element: <PrivateRoute />,
                children: [
                    ...dashboardRoutes,
                    ...usersRoutes, // Perfil
                    ...plannersRoutes, // Agenda
                    ...notebooksRoutes, // Notas
                    ...expensesRoutes, // Gestión de gastos
                    ...companiesRoutes, // Gestor de empresas
                    ...branchesRoutes, // Gestor de tiendas / sucursales
                    ...productsRoutes, // Gestor de productos
                    ...employeesRoutes, // Gestor de trabajadores
                    ...payrollsRoutes, // Entrega de informes de remuneraciones
                    ...debtsRoutes, // Gestor del modulo deudas
                    ...familiesRoutes, // Gestor del modulo familias
                ],
            },
        ],
    },
    {
        // 2. Rutas de Autenticación (Usan AuthLayout limpio, sin Navbar de ERP)
        element: <AuthLayout />,
        children: [
            {
                element: <PublicRoute restricted={true} />,
                children: [
                    ...authRoutes, // Aquí vive /login
                ],
            },
        ],
    },
    {
        // 3. Páginas públicas generales (Landing page si aplica)
        element: <PublicLayout />,
        children: [{ path: "/", element: <HomePage /> }],
    },
    // 4. Pantallas de error HTTP (403, 404, 500, /en-construccion y comodín *)
    ...errorRoutes,
];
