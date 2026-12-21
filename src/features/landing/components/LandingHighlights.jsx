import { IconBolt, IconShieldLock } from "@tabler/icons-react";
import moduleOrganizationImg from "@/assets/images/landing/module-organization.png.png";

export const LandingHighlights = () => {
    return (
        <section className="py-5 bg-light-lt border-top border-bottom">
            <div className="container-xl">
                <div className="row g-4 align-items-center">
                    <div className="col-12 col-lg-6">
                        <h2 className="h1 fw-bold text-dark mb-3">Empieza en modo personal, activa empresas cuando estés listo</h2>
                        <p className="text-muted mb-4">Si solo buscas ordenar tu vida diaria, BrunOS se adapta sin llenarte de opciones innecesarias. Cuando creas tu primera empresa, se habilitan automáticamente los entornos de sucursales, equipos, inventario y recursos humanos.</p>

                        <div className="d-flex flex-column gap-3">
                            <div className="d-flex gap-3">
                                <span className="avatar avatar-sm bg-success-lt text-success flex-shrink-0">
                                    <IconShieldLock size={18} />
                                </span>
                                <div>
                                    <div className="fw-semibold text-dark">Permisos por cargo</div>
                                    <div className="text-muted small">Define exactamente qué puede ver o editar cada integrante de tu empresa.</div>
                                </div>
                            </div>

                            <div className="d-flex gap-3">
                                <span className="avatar avatar-sm bg-primary-lt text-primary flex-shrink-0">
                                    <IconBolt size={18} />
                                </span>
                                <div>
                                    <div className="fw-semibold text-dark">Todo sincronizado</div>
                                    <div className="text-muted small">Tus deudas, gastos fijos y vencimientos conectados en un solo lugar.</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-lg-6">
                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                            <img src={moduleOrganizationImg} alt="Vista previa del panel principal de BrunOS" className="img-fluid w-100 d-block" style={{ objectFit: "cover" }} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
