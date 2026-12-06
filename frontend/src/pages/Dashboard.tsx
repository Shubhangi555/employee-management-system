import StatCard from "../components/StatCard";

const Dashboard = () => {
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
					value="Loading..."
					description="Registered employees"
				/>

				<StatCard
					title="Departments"
					value="Loading..."
					description="Active departments"
				/>

				<StatCard
					title="Average Salary"
					value="Loading..."
					description="Across all employees"
				/>
			</div>
		</div>
	);
};

export default Dashboard;
