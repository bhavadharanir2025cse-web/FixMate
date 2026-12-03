
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import './App.css';
import SideBar from "./SideBar";
import Login from "./Login";
import Signup from "./Signup";
import Products from "./Products";
import Dashboard from "./Dashboard";
import ReportIssue from "./ReportIssue";
import RepairRecords from "./RepairRecords";
import ServiceSuggestions from "./ServiceSuggestions";
import { GuestRoute, ProtectedRoute } from "./ProtectedRoute";

const App = () => {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={
            <div className="app-layout">
              <SideBar />
              <main className="app-main"><Outlet /></main>
            </div>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="report-issue" element={<ReportIssue />} />
          <Route path="repair-records" element={<RepairRecords />} />
          <Route path="suggestions" element={<ServiceSuggestions />} />
          <Route path="products" element={<Products />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  );
};

export default App;
