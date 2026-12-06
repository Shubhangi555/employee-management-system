const Topbar = () => {
	return (
		<header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
			<div>
				<h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>
				<p className="text-sm text-slate-500">
					Manage your workforce efficiently
				</p>
			</div>

			<div className="flex items-center gap-3">
				<div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
					S
				</div>

				<div>
					<p className="text-sm font-semibold text-slate-800">Admin</p>
					<p className="text-xs text-slate-500">Administrator</p>
				</div>
			</div>
		</header>
	);
};

export default Topbar;
