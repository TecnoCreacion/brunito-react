import { Link } from "react-router-dom";
import { Button } from "@/shared/components/Button";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import heroDashboardImg from "@/assets/images/landing/hero-dashboard.png";

export const LandingHero = () => {
    return (
        <section className="py-5 py-lg-6 border-bottom bg-light-lt">
            <div className="container-xl">
                <div className="row align-items-center g-5">
                    <div className="col-12 col-lg-6">
                        <span className="badge bg-primary-lt text-primary mb-3 px-3 py-2 rounded-pill fw-semibold">Ecosistema ERP Modular</span>
                        <h1 className="display-4 fw-bold text-dark lh-sm mb-3">
                            Todo tu orden personal y tu gestión empresarial en <span className="text-primary">BrunOS</span>
                        </h1>
                        <p className="lead text-muted mb-4">Empieza organizando tu agenda, notas y gastos diarios, y escala cuando lo necesites hacia empresas, sucursales, inventario y remuneraciones en una sola plataforma.</p>

                        <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
                            <Link to="/register" className="text-decoration-none">
                                <Button variant="primary" className="px-4 py-2 w-100 d-inline-flex align-items-center justify-content-center gap-2">
                                    <span>Crear cuenta gratis</span>
                                    <IconArrowRight size={18} />
                                </Button>
                            </Link>
                            <Link to="/login" className="text-decoration-none">
                                <Button variant="outline-secondary" className="px-4 py-2 w-100">
                                    Iniciar sesión
                                </Button>
                            </Link>
                        </div>

                        <div className="d-flex flex-wrap gap-3 text-muted small">
                            <span className="d-inline-flex align-items-center gap-1">
                                <IconCheck size={16} className="text-success" />
                                Modo personal y multiempresa
                            </span>
                            <span className="d-inline-flex align-items-center gap-1">
                                <IconCheck size={16} className="text-success" />
                                Acceso desde web y móvil
                            </span>
                        </div>
                    </div>

                    <div className="col-12 col-lg-6">
                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                            <img src={heroDashboardImg} alt="Vista previa del panel principal de BrunOS" className="img-fluid w-100 d-block" style={{ objectFit: "cover" }} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
