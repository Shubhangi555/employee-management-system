import type { Employee } from "../types/employee";

interface EmployeeDetailsProps {
	employee: Employee;
	onClose: () => void;
}

const EmployeeDetails = ({ employee, onClose }: EmployeeDetailsProps) => {
	const details = [
		{ label: "Employee ID", value: employee.id },
		{ label: "Full Name", value: employee.name },
		{ label: "Email Address", value: employee.email },
		{ label: "Department", value: employee.department },
		{
			label: "Salary",
			value: `₹${employee.salary.toLocaleString("en-IN")}`,
		},
	];

	return (
		<div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
			<div className="mb-6 flex items-center justify-between">
				<div>
					<h3 className="text-xl font-semibold text-slate-800">
						Employee Details
					</h3>
					<p className="mt-1 text-sm text-slate-500">
						Complete employee information
					</p>
				</div>

				<button
					type="button"
					onClick={onClose}
					className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
				>
					Close
				</button>
			</div>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				{details.map((detail) => (
					<div key={detail.label} className="rounded-lg bg-slate-50 p-4">
						<p className="text-sm text-slate-500">{detail.label}</p>
						<p className="mt-1 font-semibold text-slate-800">{detail.value}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default EmployeeDetails;
