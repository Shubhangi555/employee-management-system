interface StatCardProps {
	title: string;
	value: string | number;
	description: string;
}

const StatCard = ({ title, value, description }: StatCardProps) => {
	return (
		<div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
			<p className="text-sm font-medium text-slate-500">{title}</p>

			<h3 className="mt-3 text-3xl font-bold text-slate-800">{value}</h3>

			<p className="mt-2 text-sm text-slate-500">{description}</p>
		</div>
	);
};

export default StatCard;
