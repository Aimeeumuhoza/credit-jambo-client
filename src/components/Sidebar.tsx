import {
  LayoutDashboard,
  DollarSign,
  User,
  Menu,
  X,
  CarTaxiFront, 
  LogOut
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const Sidebar = ({
  isSidebarOpen,
  toggleSidebar,
}: {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}) => {
  const location = useLocation();

  const handleLogout = () => {
    console.log("User logged out");
    window.location.href = "/login";
  };

  return (
    <div
      className={`h-screen bg-white shadow-lg flex flex-col fixed left-0 top-0 border-r border-gray-200 transition-all duration-300 z-50 
        ${isSidebarOpen ? "w-56" : "w-16 md:w-56"}`}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        <img src={logo} alt="QuickHouse Logo" className="h-8 hidden md:block" />
        <button onClick={toggleSidebar} className="text-gray-500 md:hidden">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="mt-10 flex flex-col space-y-1 px-2">
        <NavItem
          icon={LayoutDashboard}
          text="Dashboard"
          link="/dashboard"
          isSidebarOpen={isSidebarOpen}
          active={location.pathname === "/dashboard"}
        />
        <NavItem
          icon={CarTaxiFront }
          text="myDeposits"
          link="/dashboard/myDeposits"
          isSidebarOpen={isSidebarOpen}
          active={location.pathname === "/dashboard/myDeposits"}
        />
        <NavItem
          icon={CarTaxiFront }
          text="My Loans"
          link="/dashboard/myLoans"
          isSidebarOpen={isSidebarOpen}
          active={location.pathname === "/dashboard/myLoans"}
        />
        <NavItem
          icon={User}
          text="Account & Settings"
          link="/dashboard/settings"
          isSidebarOpen={isSidebarOpen}
          active={location.pathname === "/dashboard/settings"}
        />
        <NavItem
          icon={DollarSign}
          text="Transactions"
          link="/dashboard/transactions"
          isSidebarOpen={isSidebarOpen}
          active={location.pathname === "/dashboard/transactions"}
        />
      </nav>
      <div className="mt-auto px-2 pb-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3 w-full text-gray-700 hover:bg-red-100 hover:text-red-900 rounded-lg font-medium transition-all duration-300"
          >
            <LogOut size={22} className="text-gray-500 hover:text-red-900" />
            <span
              className={`truncate transition-all duration-300 ${
                isSidebarOpen ? "block" : "hidden md:block"
              }`}
            >
              Logout
            </span>
          </button>
        </div>
    </div>
  );
};

const NavItem = ({
  icon: Icon,
  text,
  link,
  active,
  badge,
  isSidebarOpen,
}: any) => (
  <Link
    to={link}
    className={`flex items-center gap-4 px-4 py-3 rounded-lg font-medium relative transition-all duration-300 
      ${
        active
          ? "bg-indigo-100 text-indigo-900"
          : "text-gray-700 hover:bg-gray-100"
      }`}
  >
    <Icon size={22} className={active ? "text-indigo-900" : "text-gray-500"} />

    {/* Show Text Only If Sidebar is Open */}
    <span
      className={`truncate transition-all duration-300 ${
        isSidebarOpen ? "block" : "hidden md:block"
      }`}
    >
      {text}
    </span>

    {badge && (
      <span className="absolute right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
        {badge}
      </span>
    )}
  </Link>
);

export default Sidebar;
