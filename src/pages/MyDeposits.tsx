import React, { useEffect, useState } from "react";
import DataTable from "../components/Table";
import { Link } from "react-router-dom";
import { GrAdd } from "react-icons/gr";
import { useGetMyTransaction } from "../api/useApi";
import { Loader2 } from "lucide-react";

const MyDeposits = () => {
  const [deposits, setDeposits] = useState([]);
  const [totalBalance, setTotalBalance] = useState(0);
  const { getMyTransaction, loading, error } = useGetMyTransaction();

  useEffect(() => {
    const fetchDeposits = async () => {
      try {
        console.log("Fetching deposits..."); // Debug log
        const response = await getMyTransaction();
        const depositsData = response.data?.transactions || [];
        setDeposits(depositsData);
        
        const total = depositsData.reduce((sum: number, deposit: any) => {
          return sum + (deposit.amount || 0);
        }, 0);
        setTotalBalance(total);
      } catch (err) {
        console.error("Failed to fetch deposits:", err);
      }
    };

    fetchDeposits();
  }, []);

  const columns = React.useMemo(
    () => [
      {
        Header: "Reference ID",
        accessor: "referenceId",
        Cell: ({ value }: any) => (
          <span className="text-sm font-mono text-gray-600">
            {value || 'N/A'}
          </span>
        ),
      },
      {
        Header: "Amount",
        accessor: "amount",
        Cell: ({ value }: any) => (
          <span className="font-semibold text-green-600">
            RWF {value?.toLocaleString() || '0'}
          </span>
        ),
      },
      {
        Header: "Payment Type",
        accessor: "paymentType",
        Cell: ({ value }: any) => (
          <span className="text-sm text-gray-700">
            {value?.replace('_', ' ') || 'N/A'}
          </span>
        ),
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ value }: any) => (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
            {/* Since there's no status in the API, we'll assume all are completed */}
            Completed
          </span>
        ),
      },
      {
        Header: "Date & Time",
        accessor: "createdAt",
        Cell: ({ value }: any) => {
          if (value) {
            const dateObj = new Date(value);
            return (
              <div className="text-sm text-gray-600">
                <div>{dateObj.toLocaleDateString()}</div>
                <div className="text-xs text-gray-500">
                  {dateObj.toLocaleTimeString()}
                </div>
              </div>
            );
          }
          return <span className="text-sm text-gray-600">N/A</span>;
        },
      },
      {
        Header: "Actions",
        accessor: "id",
        Cell: ({ value, row }: any) => (
          <div className="flex space-x-2">
            <button
              onClick={() => handleView(value, row.original)}
              className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm transition-colors"
            >
              View
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const handleView = (id: any, deposit: any) => {
    console.log(`View deposit with ID: ${id}`, deposit);
    alert(`Viewing Deposit Details:
Reference ID: ${deposit.referenceId}
Amount: RWF ${deposit.amount?.toLocaleString()}
Payment Type: ${deposit.paymentType}
Date: ${new Date(deposit.createdAt).toLocaleString()}`);
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-green-600" size={40} />
          <p className="text-gray-600">Loading your deposits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <div className="flex flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6">
        {/* Header with actions and stats */}
        <div className="mb-6 flex justify-between items-center ml-60">
          <div className="flex gap-4">
            <Link
              to="/dashboard/deposit"
              className="inline-flex items-center px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 shadow-sm"
            >
              <GrAdd className="mr-2" size={18} />
              <span className="text-sm font-medium">Make Deposit</span>
            </Link>
            
            <div className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md shadow-sm">
              <span className="text-sm font-medium mr-2">Total Savings</span>
              <span className="font-semibold">RWF {totalBalance.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-2 text-sm text-red-700 underline hover:text-red-800"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {deposits.length === 0 && !loading && !error ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">💰</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Deposits Yet</h3>
            <p className="text-gray-600 mb-6">Start saving money by making your first deposit.</p>
            <Link
              to="/dashboard/deposit"
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <GrAdd className="mr-2" size={18} />
              Make Your First Deposit
            </Link>
          </div>
        ) : (
          <DataTable
            data={deposits}
            columns={columns}
            title="My Deposits"
            placeholder="Filter by reference ID or amount"
          />
        )}
      </div>
    </div>
  );
};

export default MyDeposits;