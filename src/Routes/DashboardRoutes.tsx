import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import Dashboard from "../pages/Dashbord";
import Account from "../pages/Account";
import MyDeposits from "../pages/MyDeposits";
import MyLoans from "../pages/MyLoans";
import DepositAmount from "../pages/DepositAmount";
import RequestLoan from "../pages/RequestLoan";
import SignUp from "../pages/SignUp";
import Login from "../pages/Login";
const DashboardRoutes = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Dashboard Layout */}
      <div className="flex flex-col w-full">
        <TopBar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="myDeposits" element={<MyDeposits />} />
            <Route path="myLoans" element={<MyLoans />} />
            <Route path="deposit" element={<DepositAmount />} />
            <Route path="requestLoan" element={<RequestLoan />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="login" element={<Login />} />
            {/* <Route
              path="viewSingleBooking/:id"
              element={<ViewSingleBooking />}
            /> */}
            <Route path="settings" element={<Account />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default DashboardRoutes;
