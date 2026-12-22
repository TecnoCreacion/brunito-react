import { useEffect, useState } from "react";
import { Button } from "@/shared/components/Button";

export const PersonalDetailsForm = ({ initialData, onSubmit, isSubmitting = false }) => {
    const [form, setForm] = useState({
        country: "Chile",
        identifier: "",
        firstName: "",
        lastName: "",
        phone: "",
        birthDate: "",
        address: "",
        city: "",
        preferredCurrency: "CLP",
    });

    useEffect(() => {
        if (!initialData) return;
        const p = initialData.personalProfile ?? {};
        setForm({
            country: initialData.country || "Chile",
            identifier: initialData.identifier || "",
            firstName: p.firstName || "",
            lastName: p.lastName || "",
            phone: p.phone || "",
            birthDate: p.birthDate || "",
            address: p.address || "",
            city: p.city || "",
            preferredCurrency: p.preferredCurrency || "CLP",
        });
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await onSubmit(form);
    };

    return (
        <form id="personal-details" className="card mb-4" onSubmit={handleSubmit}>
            <div className="card-header">
                <h3 className="card-title">Datos Personales e Identificación</h3>
            </div>

            <div className="card-body">
                <div className="row g-3">
                    <div className="col-12 col-md-4">
                        <label className="form-label">País</label>
                        <select name="country" className="form-select" value={form.country} onChange={handleChange}>
                            <option value="Chile">Chile</option>
                            <option value="Argentina">Argentina</option>
                            <option value="Perú">Perú</option>
                            <option value="Colombia">Colombia</option>
                            <option value="Otro">Otro</option>
                        </select>
                    </div>

                    <div className="col-12 col-md-8">
                        <label className="form-label">RUT / DNI</label>
                        <input type="text" name="identifier" className="form-control" placeholder="Ej: 12345678-9" value={form.identifier} onChange={handleChange} />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label">Nombres</label>
                        <input type="text" name="firstName" className="form-control" value={form.firstName} onChange={handleChange} />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label">Apellidos</label>
                        <input type="text" name="lastName" className="form-control" value={form.lastName} onChange={handleChange} />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label">Teléfono</label>
                        <input type="tel" name="phone" className="form-control" placeholder="+56 9 1234 5678" value={form.phone} onChange={handleChange} />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label">Fecha de nacimiento</label>
                        <input type="date" name="birthDate" className="form-control" value={form.birthDate} onChange={handleChange} />
                    </div>

                    <div className="col-12 col-md-8">
                        <label className="form-label">Dirección</label>
                        <input type="text" name="address" className="form-control" value={form.address} onChange={handleChange} />
                    </div>

                    <div className="col-12 col-md-4">
                        <label className="form-label">Ciudad</label>
                        <input type="text" name="city" className="form-control" value={form.city} onChange={handleChange} />
                    </div>
                </div>
            </div>

            <div className="card-footer text-end">
                <Button type="submit" variant="primary" loading={isSubmitting}>
                    Guardar datos personales
                </Button>
            </div>
        </form>
    );
};
