import { Link } from "react-router-dom";

export const LandingCta = () => {
    return (
        <section className="py-5 py-lg-6">
            <div className="container-xl">
                <div className="card bg-primary text-white border-0 shadow-sm rounded-4">
                    <div className="card-body p-4 p-lg-5 text-center">
                        <h2 className="display-6 fw-bold mb-2">¿Listo para organizar tu día y tu negocio?</h2>
                        <p className="mb-4 opacity-75 mx-auto" style={{ maxWidth: "560px" }}>
                            Crea tu cuenta en segundos y comienza a utilizar tu agenda, libretas y control de gastos hoy mismo.
                        </p>
                        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                            <Link to="/register" className="btn btn-light text-primary fw-semibold px-4 py-2">
                                Crear cuenta gratis
                            </Link>
                            <Link to="/login" className="btn btn-outline-light px-4 py-2">
                                Ya tengo cuenta
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
