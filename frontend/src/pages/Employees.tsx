import { useEffect, useState } from "react";
import EmployeeDetails from "../components/EmployeeDetails";
import EmployeeForm from "../components/EmployeeForm";
import {
	createEmployee,
	deleteEmployee,
	getEmployees,
	updateEmployee,
} from "../services/employeeService";
import type { Employee } from "../types/employee";

const Employees = () => {
	const [employees, setEmployees] = useState<Employee[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const [searchTerm, setSearchTerm] = useState("");
	const [selectedDepartment, setSelectedDepartment] = useState("All");

	const [sortBy, setSortBy] = useState("name");
	const [direction, setDirection] = useState("asc");

	const [currentPage, setCurrentPage] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
	const [totalElements, setTotalElements] = useState(0);

	const [refreshKey, setRefreshKey] = useState(0);

	const [showForm, setShowForm] = useState(false);

	const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
		null,
	);
	const [viewEmployee, setViewEmployee] = useState<Employee | null>(null);
	const pageSize = 10;

	useEffect(() => {
		const fetchEmployees = async () => {
			try {
				setLoading(true);
				setError("");

				const response = await getEmployees(
					currentPage,
					pageSize,
					sortBy,
					direction,
				);

				setEmployees(response.content);
				setTotalPages(response.totalPages);
				setTotalElements(response.totalElements);
			} catch {
				setError("Failed to load employees. Please try again.");
			} finally {
				setLoading(false);
			}
		};

		fetchEmployees();
	}, [currentPage, sortBy, direction, refreshKey]);
	// Open form for adding an employee
	const handleAddEmployee = () => {
		setSelectedEmployee(null);
		setShowForm(true);
	};

	// Open form for editing an employee
	const handleEditEmployee = (employee: Employee) => {
		setSelectedEmployee(employee);
		setShowForm(true);
	};

	// Create or update employee
	const handleFormSubmit = async (employeeData: Omit<Employee, "id">) => {
		if (selectedEmployee) {
			await updateEmployee(selectedEmployee.id, employeeData);
		} else {
			await createEmployee(employeeData);
			setCurrentPage(0);
		}

		setShowForm(false);
		setSelectedEmployee(null);
		setRefreshKey((previous) => previous + 1);
	};

	// Delete employee
	const handleDeleteEmployee = async (id: number) => {
		const confirmed = window.confirm(
			"Are you sure you want to delete this employee?",
		);

		if (!confirmed) return;

		try {
			await deleteEmployee(id);

			if (employees.length === 1 && currentPage > 0) {
				setCurrentPage((previous) => previous - 1);
			} else {
				setRefreshKey((previous) => previous + 1);
			}
		} catch {
			setError("Failed to delete employee. Please try again.");
		}
	};
	const departments = [
		"All",
		...new Set(employees.map((employee) => employee.department)),
	];

	const filteredEmployees = employees.filter((employee) => {
		const search = searchTerm.toLowerCase().trim();

		const matchesSearch =
			employee.name.toLowerCase().includes(search) ||
			employee.email.toLowerCase().includes(search);

		const matchesDepartment =
			selectedDepartment === "All" ||
			employee.department === selectedDepartment;

		return matchesSearch && matchesDepartment;
	});

	if (loading) {
		return <p className="text-slate-500">Loading employees...</p>;
	}

	if (error) {
		return <p className="text-red-600">{error}</p>;
	}

	return (
		<div className="space-y-6">
			{/* Page Header */}
			<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
				<div>
					<h2 className="text-2xl font-bold text-slate-800">Employees</h2>

					<p className="mt-1 text-sm text-slate-500">
						Manage and view all registered employees.
					</p>
				</div>

				<button
					type="button"
					onClick={handleAddEmployee}
					className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
				>
					+ Add Employee
				</button>
			</div>

			{showForm && (
				<EmployeeForm
					initialData={selectedEmployee ?? undefined}
					onSubmit={handleFormSubmit}
					onCancel={() => {
						setShowForm(false);
						setSelectedEmployee(null);
					}}
				/>
			)}
			{viewEmployee && (
				<EmployeeDetails
					employee={viewEmployee}
					onClose={() => setViewEmployee(null)}
				/>
			)}

			{/* Search and Filter Controls */}
			<div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
				<div className="flex flex-col gap-3 md:flex-row">
					{/* Search */}
					<input
						type="text"
						placeholder="Search by employee name or email..."
						value={searchTerm}
						onChange={(event) => setSearchTerm(event.target.value)}
						className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
					/>

					{/* Department Filter */}
					<select
						value={selectedDepartment}
						onChange={(event) => setSelectedDepartment(event.target.value)}
						className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 md:w-56"
					>
						{departments.map((department) => (
							<option key={department} value={department}>
								{department === "All" ? "All Departments" : department}
							</option>
						))}
					</select>
				</div>

				{/* Sorting Controls */}
				<div className="mt-4 flex flex-col gap-3 sm:flex-row">
					<select
						value={sortBy}
						onChange={(event) => setSortBy(event.target.value)}
						className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm"
					>
						<option value="name">Name</option>
						<option value="email">Email</option>
						<option value="department">Department</option>
						<option value="salary">Salary</option>
					</select>

					<select
						value={direction}
						onChange={(event) => setDirection(event.target.value)}
						className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm"
					>
						<option value="asc">Ascending</option>
						<option value="desc">Descending</option>
					</select>
				</div>
			</div>

			{/* Employee Table */}
			<div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
				<div className="border-b border-slate-200 px-6 py-5">
					<h3 className="text-lg font-semibold text-slate-800">
						All Employees
					</h3>

					<p className="mt-1 text-sm text-slate-500">
						Showing {filteredEmployees.length} of {totalElements} employees
					</p>
				</div>

				<div className="overflow-x-auto">
					<table className="w-full text-left text-sm">
						<thead className="bg-slate-50 text-slate-500">
							<tr>
								<th className="px-6 py-4 font-medium">Name</th>
								<th className="px-6 py-4 font-medium">Email</th>
								<th className="px-6 py-4 font-medium">Department</th>
								<th className="px-6 py-4 font-medium">Salary</th>
								<th className="px-6 py-4 font-medium">Actions</th>
							</tr>
						</thead>

						<tbody className="divide-y divide-slate-100">
							{filteredEmployees.map((employee) => (
								<tr key={employee.id} className="hover:bg-slate-50">
									<td className="px-6 py-4 font-medium text-slate-800">
										{employee.name}
									</td>

									<td className="px-6 py-4 text-slate-600">{employee.email}</td>

									<td className="px-6 py-4 text-slate-600">
										{employee.department}
									</td>

									<td className="px-6 py-4 font-medium text-slate-800">
										₹{employee.salary.toLocaleString("en-IN")}
									</td>
									<td className="px-6 py-4">
										<div className="flex gap-3">
											<button
												type="button"
												onClick={() => setViewEmployee(employee)}
												className="font-medium text-emerald-600 hover:text-emerald-800"
											>
												View
											</button>
											<button
												type="button"
												onClick={() => handleEditEmployee(employee)}
												className="font-medium text-blue-600 hover:text-blue-800"
											>
												Edit
											</button>

											<button
												type="button"
												onClick={() => handleDeleteEmployee(employee.id)}
												className="font-medium text-red-600 hover:text-red-800"
											>
												Delete
											</button>
										</div>
									</td>
								</tr>
							))}

							{filteredEmployees.length === 0 && (
								<tr>
									<td
										colSpan={4}
										className="px-6 py-8 text-center text-slate-500"
									>
										No employees found.
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{/* Pagination */}
			<div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
				<p className="text-sm text-slate-500">
					Page {totalPages === 0 ? 0 : currentPage + 1} of {totalPages}
				</p>

				<div className="flex gap-3">
					<button
						type="button"
						onClick={() => setCurrentPage((page) => page - 1)}
						disabled={currentPage === 0}
						className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
					>
						Previous
					</button>

					<button
						type="button"
						onClick={() => setCurrentPage((page) => page + 1)}
						disabled={currentPage >= totalPages - 1}
						className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
					>
						Next
					</button>
				</div>
			</div>
		</div>
	);
};

export default Employees;
