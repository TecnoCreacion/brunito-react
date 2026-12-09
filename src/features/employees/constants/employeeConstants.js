export const EMPLOYEE_PERMISSIONS = {
    VIEW: "employees.view",
    MANAGE: "employees.manage",
};

export const EMPLOYEE_STATUS_OPTIONS = [
    { value: "active", label: "Activo", badge: "bg-success-lt text-success" },
    { value: "medical_leave", label: "Licencia Médica", badge: "bg-warning-lt text-warning" },
    { value: "suspended", label: "Suspendido", badge: "bg-azure-lt text-azure" },
    { value: "terminated", label: "Finiquitado / Terminado", badge: "bg-danger-lt text-danger" },
];

export const CONTRACT_TYPES = [
    { value: "indefinite", label: "Contrato Indefinido" },
    { value: "fixed_term", label: "Contrato a Plazo Fijo" },
    { value: "by_work", label: "Por Obra o Faena" },
];

export const TERMINATION_REASONS_CHILE = ["Art. 159 N°1 - Mutuo acuerdo de las partes", "Art. 159 N°2 - Renuncia del trabajador", "Art. 159 N°4 - Vencimiento del plazo convenido", "Art. 159 N°5 - Conclusión del trabajo o servicio", "Art. 160 - Despido disciplinario sin derecho a indemnización", "Art. 161 Inc. 1 - Necesidades de la empresa"];

export const GRATIFICATION_TYPES = [
    { value: "art_50_monthly", label: "Art. 50 - Mensual 25% (Tope 4,75 IMM/12)" },
    { value: "art_47_annual", label: "Art. 47 - Anual según utilidades" },
    { value: "none", label: "Sin gratificación pactada" },
];

export const AFP_OPTIONS = [
    { value: "capital", label: "AFP Capital" },
    { value: "cuprum", label: "AFP Cuprum" },
    { value: "habitat", label: "AFP Habitat" },
    { value: "modelo", label: "AFP Modelo" },
    { value: "planvital", label: "AFP PlanVital" },
    { value: "provida", label: "AFP ProVida" },
    { value: "uno", label: "AFP Uno" },
    { value: "exempt", label: "Exento / Pensionado" },
];

export const ISAPRE_OPTIONS = ["Banmédica", "Colmena Golden Cross", "Consalud", "CruzBlanca", "Esencial", "Nueva Masvida", "Vida Tres"];

export const FAMILY_TRANCHES = [
    { value: "none", label: "Sin asignación familiar" },
    { value: "A", label: "Tramo A" },
    { value: "B", label: "Tramo B" },
    { value: "C", label: "Tramo C" },
    { value: "D", label: "Tramo D (Sin monto)" },
];

export const BANK_ACCOUNT_TYPES = ["Cuenta Corriente", "Cuenta Vista / CuentaRUT", "Cuenta de Ahorro"];
