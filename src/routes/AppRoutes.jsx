import { Routes, Route, Navigate } from "react-router-dom";

import Register from "../pages/Register/Register";
import Categories from "../pages/Categories/Categories";
import Dashboard from "../pages/Dashboard/Dashboard";
import DashboardPreview from "../pages/Dashboard/DashboardPreview";
import Movies from "../pages/Movies/Movies";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard-preview" element={<DashboardPreview />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default AppRoutes;
