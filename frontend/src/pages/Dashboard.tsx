import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import { getEmployees } from "../services/employeeService";
import type { Employee } from "../types/employee";

const Dashboard = () => {
	const [employees, setEmployees] = useState<Employee[]>([]);
	const [totalEmployees, setTotalEmployees] = useState(0);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchDashboardData = async () => {
			try {
				setLoading(true);
				setError("");

				const response = await getEmployees(0, 100);

				setEmployees(response.content);
				setTotalEmployees(response.totalElements);
			} catch {
				setError("Failed to load dashboard data.");
			} finally {
				setLoading(false);
			}
		};

		fetchDashboardData();
	}, []);

	const departmentCount = new Set(
		employees.map((employee) => employee.department),
	).size;

	const averageSalary =
		employees.length > 0
			? employees.reduce((total, employee) => total + employee.salary, 0) /
				employees.length
			: 0;

	if (loading) {
		return <p className="text-slate-500">Loading dashboard...</p>;
	}

	if (error) {
		return <p className="text-red-600">{error}</p>;
	}

	return (
		<div className="space-y-8">
			<div>
				<h2 className="text-2xl font-bold text-slate-800">Overview</h2>
				<p className="mt-1 text-sm text-slate-500">
					Here's what's happening in your organization.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
				<StatCard
					title="Total Employees"
					value={totalEmployees}
					description="Registered employees"
				/>

				<StatCard
					title="Departments"
					value={departmentCount}
					description="Unique departments"
				/>

				<StatCard
					title="Average Salary"
					value={`₹${averageSalary.toLocaleString("en-IN", {
						maximumFractionDigits: 2,
					})}`}
					description="Average employee salary"
				/>
			</div>

			<div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
				<div className="border-b border-slate-200 px-6 py-5">
					<h3 className="text-lg font-semibold text-slate-800">
						Employee List
					</h3>
					<p className="mt-1 text-sm text-slate-500">
						Preview of registered employees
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
							</tr>
						</thead>

						<tbody className="divide-y divide-slate-100">
							{employees.slice(0, 5).map((employee) => (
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
								</tr>
							))}

							{employees.length === 0 && (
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
		</div>
	);
};

export default Dashboard;
