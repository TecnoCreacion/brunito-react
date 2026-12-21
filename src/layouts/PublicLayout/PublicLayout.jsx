import { Outlet } from "react-router-dom";
import { PublicNavbar } from "./PublicNavbar";
import { Footer } from "@/shared/components/Footer";
import "@/assets/styles/utilities.css";

export const PublicLayout = () => {
    return (
        <div className="page">
            <PublicNavbar />

            <div className="page-wrapper">
                <div className="page-body">
                    {/* Aquí se renderizará la página de inicio */}
                    <Outlet />
                </div>
            </div>

            <Footer variant="public" />
        </div>
    );
};
