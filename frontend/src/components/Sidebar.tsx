import { NavLink } from "react-router-dom";

const Sidebar = () => {
	return (
		<aside className="flex min-h-screen w-64 flex-col bg-slate-900 px-5 py-6 text-white">
			<h1 className="mb-10 text-2xl font-bold">EMS Portal</h1>

			<nav className="flex flex-col gap-3">
				<NavLink
					to="/"
					end
					className={({ isActive }) =>
						`rounded-lg px-4 py-3 font-medium transition ${
							isActive
								? "bg-blue-600 text-white"
								: "text-slate-300 hover:bg-slate-800"
						}`
					}
				>
					Dashboard
				</NavLink>

				<NavLink
					to="/employees"
					className={({ isActive }) =>
						`rounded-lg px-4 py-3 font-medium transition ${
							isActive
								? "bg-blue-600 text-white"
								: "text-slate-300 hover:bg-slate-800"
						}`
					}
				>
					Employees
				</NavLink>

				<NavLink
					to="/departments"
					className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800"
				>
					Departments
				</NavLink>
			</nav>
		</aside>
	);
};

export default Sidebar;
