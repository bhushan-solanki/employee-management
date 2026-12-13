import { Navigate, Route, Routes } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";

export default function App() {
  return (
    <div className="app-shell">
      <main>
        <header className="topbar">
          <h1>Employee Management Dashboard</h1>
        </header>
        <div className="page-wrap">
          <Routes>
            <Route path="/" element={<Navigate to="/employees" replace />} />
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/employees/add" element={<AddEmployee />} />
            <Route path="*" element={<Navigate to="/employees" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
