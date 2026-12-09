import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import type { Employee } from "../types/employee";

interface Department {
	name: string;
	employeeCount: number;
	averageSalary: number;
}

const Departments = () => {
	const [departments, setDepartments] = useState<Department[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchDepartments = async () => {
			try {
				setLoading(true);

				// Fetch employee records from the backend
				const response = await getEmployees(0, 100);

				const employeeList: Employee[] = response.content;

				// Group employees by department
				const departmentMap = new Map<string, Employee[]>();

				employeeList.forEach((employee) => {
					const departmentName = employee.department.trim();

					const existingEmployees = departmentMap.get(departmentName) ?? [];

					departmentMap.set(departmentName, [...existingEmployees, employee]);
				});

				// Calculate department statistics
				const departmentData = Array.from(departmentMap.entries()).map(
					([name, employees]) => {
						const totalSalary = employees.reduce(
							(total, employee) => total + employee.salary,
							0,
						);

						return {
							name,
							employeeCount: employees.length,
							averageSalary: totalSalary / employees.length,
						};
					},
				);

				setDepartments(departmentData);
			} catch {
				setError("Unable to load departments.");
			} finally {
				setLoading(false);
			}
		};

		fetchDepartments();
	}, []);

	if (loading) {
		return <p className="text-slate-500">Loading departments...</p>;
	}

	if (error) {
		return <p className="text-red-600">{error}</p>;
	}

	return (
		<div className="space-y-6">
			<div>
				<h2 className="text-2xl font-bold text-slate-800">Departments</h2>
				<p className="mt-1 text-sm text-slate-500">
					Overview of departments and employee distribution.
				</p>
			</div>

			{departments.length === 0 ? (
				<div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
					<p className="text-slate-500">
						No departments found. Add employees to get started.
					</p>
				</div>
			) : (
				<div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
					{departments.map((department) => (
						<div
							key={department.name}
							className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
						>
							<h3 className="text-lg font-semibold text-slate-800">
								{department.name}
							</h3>

							<p className="mt-4 text-sm text-slate-500">Total Employees</p>
							<p className="text-2xl font-bold text-blue-600">
								{department.employeeCount}
							</p>

							<div className="mt-4 border-t border-slate-100 pt-4">
								<p className="text-sm text-slate-500">Average Salary</p>
								<p className="mt-1 font-semibold text-slate-800">
									₹
									{department.averageSalary.toLocaleString("en-IN", {
										maximumFractionDigits: 2,
									})}
								</p>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Departments;
