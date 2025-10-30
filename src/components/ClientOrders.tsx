import { useState } from "react";
import { ListedProperty } from "../Data/HomeContentData";
import { FcNext, FcPrevious } from "react-icons/fc";
import { Link } from "react-router-dom";

const ClientOrders = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const ordersPerPage = 4;

  const currentOrders = ListedProperty.slice(
    currentPage * ordersPerPage,
    (currentPage + 1) * ordersPerPage
  );

  const handleNext = () => {
    if ((currentPage + 1) * ordersPerPage < ListedProperty.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 my-30">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold mb-6">Client Orders</h2>
        <div className="flex gap-2 items-center mt-6">
          <button
            onClick={handlePrevious}
            className="bg-blue w-8 h-8 px-2 py-2 rounded-full disabled:opacity-50"
            disabled={currentPage === 0}
          >
            <FcPrevious className="text-white" />
          </button>
          <button
            onClick={handleNext}
            className="bg-blue w-8 h-8 px-2 py-2 rounded-full disabled:opacity-50"
            disabled={
              (currentPage + 1) * ordersPerPage >= ListedProperty.length
            }
          >
            <FcNext className="text-white" />
          </button>
          <div>
            <Link
              to={"/AllOrders"}
              className="px-4 py-2 border rounded-lg sha text-blue-600 hover:bg-blue hover:text-white"
            >
              All Orders
            </Link>
          </div>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto">
        {currentOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white flex rounded-lg h-40 overflow-hidden w-[100vw]"
          >
            <div>
              <img
                src={order.image}
                alt={order.title}
                className="w-96 h-full object-cover"
              />
            </div>
            <div className="px-4 ">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className={`px-2 text-xs font-semibold `}>
                    For Rent
                  </span>
                  <span className={` px-2 py-1 text-xs font-semibold `}>
                    Offices
                  </span>
                </div>
                <div>
                  <p className="text-medium my-16 text-orange-500 font-bold mt-2">
                    {order.price}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{order.details.size}</p>
              <p className="text-gray-500 text-sm">{order.address}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientOrders;
