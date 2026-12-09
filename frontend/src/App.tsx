import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route
					path="/"
					element={
						<DashboardLayout>
							<Dashboard />
						</DashboardLayout>
					}
				/>

				<Route
					path="/employees"
					element={
						<DashboardLayout>
							<Employees />
						</DashboardLayout>
					}
				/>
				<Route
				  path="/departments"
				    element={
					    <DashboardLayout>
						    <Departments />
						</DashboardLayout>
					}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
