import type { Employee, EmployeePage } from "../types/employee";
import api from "./api";

export const getEmployees = async (
	page = 0,
	size = 10,
	sortBy = "salary",
	direction = "asc",
) => {
	const response = await api.get<EmployeePage>("/employees", {
		params: { page, size, sortBy, direction },
	});

	return response.data;
};

export const getEmployeeById = async (id: number) => {
	const response = await api.get(`/employees/${id}`);
	return response.data;
};

export const createEmployee = async (employee: Omit<Employee, "id">) => {
	const response = await api.post("/employees", employee);
	return response.data;
};

export const updateEmployee = async (
	id: number,
	employee: Omit<Employee, "id">,
) => {
	const response = await api.put(`/employees/${id}`, employee);
	return response.data;
};

export const deleteEmployee = async (id: number) => {
	await api.delete(`/employees/${id}`);
};
