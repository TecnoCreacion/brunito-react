import { NotFoundPage } from "../pages/NotFoundPage";
import { ForbiddenPage } from "../pages/ForbiddenPage";
import { ServerErrorPage } from "../pages/ServerErrorPage";
import { UnderConstructionPage } from "../pages/UnderConstructionPage";

export const errorRoutes = [
    { path: "/403", element: <ForbiddenPage /> },
    { path: "/404", element: <NotFoundPage /> },
    { path: "/500", element: <ServerErrorPage /> },
    { path: "/en-construccion", element: <UnderConstructionPage /> },
    { path: "*", element: <NotFoundPage /> },
];
