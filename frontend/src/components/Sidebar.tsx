const Sidebar = () => {
	return (
		<aside className="flex min-h-screen w-64 flex-col bg-slate-900 px-5 py-6 text-white">
			<h1 className="mb-10 text-2xl font-bold">EMS Portal</h1>

			<nav className="flex flex-col gap-3">
				<a href="/" className="rounded-lg bg-blue-600 px-4 py-3 font-medium">
					Dashboard
				</a>

				<a
					href="/employees"
					className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800"
				>
					Employees
				</a>

				<a
					href="/departments"
					className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800"
				>
					Departments
				</a>
			</nav>
		</aside>
	);
};

export default Sidebar;
