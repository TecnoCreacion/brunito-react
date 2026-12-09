import { employeesApi } from "../api/employeesApi";
import { employeeAdapter } from "../adapters/employeeAdapter";

export const employeeService = {
    async getEmployeesByCompany(companyId, filters = {}) {
        const { data } = await employeesApi.getByCompany(companyId, filters);
        return employeeAdapter.toFrontendList(data);
    },

    async getEmployeeById(companyId, employeeId) {
        const { data } = await employeesApi.getById(companyId, employeeId);
        return employeeAdapter.toFrontend(data);
    },

    async createEmployee(companyId, formData) {
        const payload = employeeAdapter.toBackend(formData);
        const { data } = await employeesApi.create(companyId, payload);
        return employeeAdapter.toFrontend(data);
    },

    async updateEmployee(companyId, employeeId, formData) {
        const payload = employeeAdapter.toBackend(formData);
        const { data } = await employeesApi.update(companyId, employeeId, payload);
        return employeeAdapter.toFrontend(data);
    },

    async deleteEmployee(companyId, employeeId) {
        const { data } = await employeesApi.delete(companyId, employeeId);
        return employeeAdapter.toFrontend(data);
    },
};
