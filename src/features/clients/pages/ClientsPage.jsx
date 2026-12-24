import { useEffect, useState } from "react";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { Button } from "@/shared/components/Button";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { SectionLoader } from "@/shared/components/SectionLoader";
import { IconEdit, IconPlus, IconSearch, IconTrash, IconUsers } from "@tabler/icons-react";
import { useCompanies } from "@/features/companies";
import { useClients } from "../hooks/useClients";
import { ClientFormModal } from "../components/ClientFormModal";

export const ClientsPage = () => {
    useDocumentTitle("Clientes");

    const { companies = [], isLoading: loadingCompanies } = useCompanies();
    const [selectedCompanyId, setSelectedCompanyId] = useState("");
    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [deletingClient, setDeletingClient] = useState(null);

    useEffect(() => {
        if (!selectedCompanyId && companies.length > 0) {
            setSelectedCompanyId(String(companies[0].id));
        }
    }, [companies, selectedCompanyId]);

    const { clients, isLoading, createClient, updateClient, deleteClient, isSaving, isDeleting } = useClients(selectedCompanyId, { search: search.trim() || undefined });

    const handleSave = async (formData) => {
        if (editingClient?.id) {
            await updateClient(editingClient.id, formData);
        } else {
            await createClient(formData);
        }
        setEditingClient(null);
    };

    const handleConfirmDelete = async () => {
        if (!deletingClient) return;
        await deleteClient(deletingClient.id);
        setDeletingClient(null);
    };

    if (loadingCompanies) return <SectionLoader />;

    return (
        <div className="container-fluid">
            <div className="page-header d-print-none mb-4">
                <div className="row align-items-center g-2">
                    <div className="col">
                        <h2 className="page-title d-flex align-items-center gap-2">
                            <IconUsers size={24} className="text-primary" />
                            <span>Clientes</span>
                        </h2>
                        <div className="text-muted small">Cartera de clientes vinculada a tus servicios y operaciones.</div>
                    </div>

                    <div className="col-auto d-flex flex-wrap gap-2">
                        {companies.length > 1 && (
                            <select className="form-select w-auto" value={selectedCompanyId} onChange={(e) => setSelectedCompanyId(e.target.value)}>
                                {companies.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        )}

                        <Button
                            variant="primary"
                            onClick={() => {
                                setEditingClient(null);
                                setModalOpen(true);
                            }}
                            disabled={!selectedCompanyId}
                            className="d-inline-flex align-items-center gap-1"
                        >
                            <IconPlus size={16} />
                            <span>Nuevo Cliente</span>
                        </Button>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <div className="input-icon w-100" style={{ maxWidth: 340 }}>
                        <span className="input-icon-addon">
                            <IconSearch size={16} />
                        </span>
                        <input type="text" className="form-control" placeholder="Buscar por nombre, RUT, email o teléfono..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-4">
                        <SectionLoader />
                    </div>
                ) : clients.length === 0 ? (
                    <div className="card-body text-center text-muted py-5">No hay clientes registrados para esta empresa.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-vcenter card-table">
                            <thead>
                                <tr>
                                    <th>Cliente</th>
                                    <th>RUT / DNI</th>
                                    <th>Contacto</th>
                                    <th>Estado</th>
                                    <th className="w-1 text-end">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clients.map((client) => (
                                    <tr key={client.id}>
                                        <td>
                                            <div className="fw-semibold">{client.name}</div>
                                            {client.address && <div className="text-muted small">{client.address}</div>}
                                        </td>
                                        <td>{client.identifier || "—"}</td>
                                        <td>
                                            <div className="small">{client.phone || "—"}</div>
                                            <div className="text-muted small">{client.email || ""}</div>
                                        </td>
                                        <td>
                                            <span className={`badge ${client.status ? "bg-success-lt text-success" : "bg-secondary-lt text-secondary"}`}>{client.status ? "Activo" : "Inactivo"}</span>
                                        </td>
                                        <td className="text-end">
                                            <div className="btn-list flex-nowrap justify-content-end">
                                                <button
                                                    type="button"
                                                    className="btn btn-icon btn-sm btn-ghost-secondary"
                                                    title="Editar"
                                                    onClick={() => {
                                                        setEditingClient(client);
                                                        setModalOpen(true);
                                                    }}
                                                >
                                                    <IconEdit size={16} />
                                                </button>
                                                <button type="button" className="btn btn-icon btn-sm btn-ghost-danger" title="Eliminar" onClick={() => setDeletingClient(client)}>
                                                    <IconTrash size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <ClientFormModal
                isOpen={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setEditingClient(null);
                }}
                onSubmit={handleSave}
                initialData={editingClient}
                isSaving={isSaving}
            />

            <ConfirmDialog isOpen={Boolean(deletingClient)} onClose={() => setDeletingClient(null)} onConfirm={handleConfirmDelete} title="Eliminar Cliente" message={`¿Estás seguro de eliminar a "${deletingClient?.name}"?`} confirmText="Eliminar" variant="danger" isLoading={isDeleting} />
        </div>
    );
};
