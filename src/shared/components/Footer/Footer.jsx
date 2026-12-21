import { Link } from "react-router-dom";

export const Footer = ({ variant = "public" }) => {
    const currentYear = new Date().getFullYear();

    // Versión compacta para el interior del ERP (AppLayout)
    if (variant === "app") {
        return (
            <footer className="footer footer-transparent d-print-none py-3 mt-auto w-100 flex-shrink-0 border-top">
                <div className="container-xl">
                    <div className="row text-center align-items-center flex-row-reverse g-2">
                        <div className="col-lg-auto ms-lg-auto">
                            <ul className="list-inline list-inline-dots mb-0 small text-muted">
                                <li className="list-inline-item">
                                    <span>Potenciado por Brunito React</span>
                                </li>
                            </ul>
                        </div>
                        <div className="col-12 col-lg-auto mt-2 mt-lg-0">
                            <ul className="list-inline list-inline-dots mb-0 small text-muted">
                                <li className="list-inline-item">
                                    © {currentYear} <strong className="text-dark">BrunOS</strong>. Todos los derechos reservados.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        );
    }

    // Versión completa para la vista pública (HomePage / PublicLayout)
    return (
        <footer className="mt-auto w-100 flex-shrink-0 bg-dark text-white-50 pt-5 pb-4">
            <div className="container-xl">
                <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
                    <div className="col-12 col-lg-5">
                        <div className="h3 text-white fw-bold mb-2">BrunOS</div>
                        <p className="small mb-0" style={{ maxWidth: "360px" }}>
                            Plataforma modular de productividad personal y gestión empresarial ERP/CRM. Construida sobre Brunito React y Brunito API.
                        </p>
                    </div>

                    <div className="col-6 col-lg-3">
                        <h4 className="h5 text-white mb-3">Plataforma</h4>
                        <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
                            <li>
                                <a href="#modulos" className="text-white-50 text-decoration-none">
                                    Módulos
                                </a>
                            </li>
                            <li>
                                <Link to="/login" className="text-white-50 text-decoration-none">
                                    Iniciar sesión
                                </Link>
                            </li>
                            <li>
                                <Link to="/register" className="text-white-50 text-decoration-none">
                                    Crear cuenta
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="col-6 col-lg-4">
                        <h4 className="h5 text-white mb-3">Módulos principales</h4>
                        <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
                            <li>Agenda y Libretas de Notas</li>
                            <li>Finanzas, Gastos y Deudas</li>
                            <li>Empresas, Sucursales e Inventario</li>
                            <li>Personal y Remuneraciones</li>
                        </ul>
                    </div>
                </div>

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-3 small">
                    <div>© {currentYear} BrunOS. Todos los derechos reservados.</div>
                    <div>Potenciado por Brunito React</div>
                </div>
            </div>
        </footer>
    );
};
