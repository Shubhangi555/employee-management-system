export interface Employee {
	id: number;
	name: string;
	email: string;
	department: string;
	salary: number;
}

export interface EmployeePage {
	content: Employee[];
	totalElements: number;
	totalPages: number;
	number: number;
	size: number;
	first: boolean;
	last: boolean;
	empty: boolean;
}
