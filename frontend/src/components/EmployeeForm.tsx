import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import type { Employee } from "../types/employee";

interface EmployeeFormProps {
	initialData?: Employee;
	onSubmit: (employee: Omit<Employee, "id">) => Promise<void>;
	onCancel: () => void;
}

const EmployeeForm = ({
	initialData,
	onSubmit,
	onCancel,
}: EmployeeFormProps) => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		department: "",
		salary: 0,
	});

	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (initialData) {
			setFormData({
				name: initialData.name,
				email: initialData.email,
				department: initialData.department,
				salary: initialData.salary,
			});
		} else {
			setFormData({
				name: "",
				email: "",
				department: "",
				salary: 0,
			});
		}
	}, [initialData]);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;

		setFormData((previousData) => ({
			...previousData,
			[name]: name === "salary" ? Number(value) : value,
		}));
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setError("");

		try {
			setSaving(true);
			await onSubmit(formData);
		} catch {
			setError("Unable to save employee. Please try again.");
		} finally {
			setSaving(false);
		}
	};

	const isEditing = Boolean(initialData);

	return (
		<form
			onSubmit={handleSubmit}
			className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
		>
			<div>
				<h3 className="text-xl font-semibold text-slate-800">
					{isEditing ? "Edit Employee" : "Add New Employee"}
				</h3>

				<p className="mt-1 text-sm text-slate-500">
					{isEditing
						? "Update the employee information."
						: "Enter the employee information below."}
				</p>
			</div>

			{error && (
				<p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
			)}

			<div className="space-y-2">
				<label
					htmlFor="name"
					className="block text-sm font-medium text-slate-700"
				>
					Employee Name
				</label>

				<input
					id="name"
					name="name"
					type="text"
					value={formData.name}
					onChange={handleChange}
					placeholder="Enter employee name"
					required
					maxLength={100}
					className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			<div className="space-y-2">
				<label
					htmlFor="email"
					className="block text-sm font-medium text-slate-700"
				>
					Email Address
				</label>

				<input
					id="email"
					name="email"
					type="email"
					value={formData.email}
					onChange={handleChange}
					placeholder="Enter email address"
					required
					className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			<div className="space-y-2">
				<label
					htmlFor="department"
					className="block text-sm font-medium text-slate-700"
				>
					Department
				</label>

				<input
					id="department"
					name="department"
					type="text"
					value={formData.department}
					onChange={handleChange}
					placeholder="Enter department"
					required
					maxLength={100}
					className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			<div className="space-y-2">
				<label
					htmlFor="salary"
					className="block text-sm font-medium text-slate-700"
				>
					Salary (₹)
				</label>

				<input
					id="salary"
					name="salary"
					type="number"
					value={formData.salary}
					onChange={handleChange}
					placeholder="Enter salary"
					required
					min="0.01"
					step="0.01"
					className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
				/>
			</div>

			<div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
				<button
					type="button"
					onClick={onCancel}
					disabled={saving}
					className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
				>
					Cancel
				</button>

				<button
					type="submit"
					disabled={saving}
					className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
				>
					{saving
						? "Saving..."
						: isEditing
							? "Update Employee"
							: "Add Employee"}
				</button>
			</div>
		</form>
	);
};

export default EmployeeForm;
