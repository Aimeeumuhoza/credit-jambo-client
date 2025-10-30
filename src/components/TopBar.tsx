import {  Menu } from "lucide-react";
import { Link } from "react-router-dom";

const TopBar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <div className="bg-white shadow h-16 flex items-center justify-between px-6 fixed top-0 left-0 w-full z-50 ">
      {/* Left Section: Sidebar Toggle & Logo */}
      <div className="flex items-center space-x-4">
        <button onClick={toggleSidebar} className="text-gray-700 md:hidden">
          <Menu size={24} />
        </button>
        <Link to="/" className="flex items-center space-x-2">
          {/* <img src={logo} alt="QuickHouse Logo" className="h-16" /> */}
          <h1 className="text-4xl text-green-600 font-bold">CREDIT </h1>
          <h1 className="text-4xl font-bold"> JAMBO</h1>
        </Link>
      </div>

      {/* Right Section: Notifications & Profile */}
      <div className="flex items-center space-x-5">
        {/* Profile */}
        <div className="flex items-center space-x-2">
          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-gray-700 hidden md:inline">John Doe</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
