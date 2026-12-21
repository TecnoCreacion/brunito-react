import { IconCalendarEvent, IconNotebook, IconWallet, IconBuilding, IconPackage, IconUsers } from "@tabler/icons-react";

const MODULES = [
    {
        icon: IconCalendarEvent,
        color: "primary",
        title: "Agenda y Planificador",
        description: "Organiza eventos diarios, tareas fijas recurrentes, fechas importantes y recordatorios en un solo calendario.",
    },
    {
        icon: IconNotebook,
        color: "warning",
        title: "Libretas y Notas",
        description: "Tablero visual de notas adhesivas con papelera de recuperación y bloqueo por contraseña para información sensible.",
    },
    {
        icon: IconWallet,
        color: "success",
        title: "Finanzas y Deudas",
        description: "Controla gastos fijos y variables, proyecta cuotas por pagar o cobrar y separa tus finanzas personales de las de tu empresa.",
    },
    {
        icon: IconBuilding,
        color: "azure",
        title: "Empresas y Sucursales",
        description: "Gestiona múltiples organizaciones, sucursales, cargos personalizados y permisos granulares para tu equipo.",
    },
    {
        icon: IconPackage,
        color: "purple",
        title: "Productos e Inventario",
        description: "Catálogo multisucursal, kardex con respaldo de comprobantes y traspasos o envíos entre sedes.",
    },
    {
        icon: IconUsers,
        color: "teal",
        title: "RRHH y Remuneraciones",
        description: "Fichas laborales, contratos y cálculo de liquidaciones mensuales adaptado a la normativa laboral chilena.",
    },
];

export const LandingModules = () => {
    return (
        <section id="modulos" className="py-5 py-lg-6">
            <div className="container-xl">
                <div className="text-center mx-auto mb-5" style={{ maxWidth: "680px" }}>
                    <h2 className="h1 fw-bold text-dark mb-2">Módulos diseñados para crecer contigo</h2>
                    <p className="text-muted">Cada módulo funciona de manera independiente y se conecta con el resto del sistema para ahorrarte tiempo y evitar planillas dispersas.</p>
                </div>

                <div className="row g-4">
                    {MODULES.map((mod) => {
                        const Icon = mod.icon;
                        return (
                            <div key={mod.title} className="col-12 col-md-6 col-lg-4">
                                <div className="card h-100 border shadow-sm">
                                    <div className="card-body p-4">
                                        <div className={`avatar avatar-md rounded bg-${mod.color}-lt text-${mod.color} mb-3`}>
                                            <Icon size={24} />
                                        </div>
                                        <h3 className="h4 fw-semibold text-dark mb-2">{mod.title}</h3>
                                        <p className="text-muted small mb-0">{mod.description}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
