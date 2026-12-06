import type { ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

interface DashboardLayoutProps {
	children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
	return (
		<div className="flex min-h-screen bg-slate-50">
			<Sidebar />

			<div className="flex min-w-0 flex-1 flex-col">
				<Topbar />

				<main className="flex-1 p-8">{children}</main>
			</div>
		</div>
	);
};

export default DashboardLayout;
