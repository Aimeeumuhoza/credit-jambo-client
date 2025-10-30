import React, { useEffect, useState } from "react";
import DataTable from "../components/Table";
import { GrAdd } from "react-icons/gr";
import { Link } from "react-router-dom";
import { useGetMyLoans } from "../api/useApi";
import { Loader2 } from "lucide-react";

const MyLoans = () => {
  const [loans, setLoans] = useState([]);
  const [loanLimit] = useState(1000000); 
  const { getMyLoans, loading, error } = useGetMyLoans();

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const response = await getMyLoans();
        console.log("Loans response:", response); // Debug log
        
        // Extract loans from the nested data structure
        const loansData = response.data?.loans || [];
        setLoans(loansData);
      } catch (err) {
        console.error("Failed to fetch loans:", err);
      }
    };

    fetchLoans();
  }, []);

  const columns = React.useMemo(
    () => [
      {
        Header: "Loan ID",
        accessor: "id",
        Cell: ({ value }: any) => (
          <span className="text-sm font-mono text-gray-600">
            {value?.substring(0, 8)}...
          </span>
        ),
      },
      {
        Header: "Loan Amount",
        accessor: "loanAmount",
        Cell: ({ value }: any) => (
          <span className="font-semibold text-gray-800">
            RWF {value?.toLocaleString() || 0}
          </span>
        ),
      },
      {
        Header: "Interest Rate",
        accessor: "interestRate",
        Cell: ({ value }: any) => (
          <span className="text-blue-600 font-medium">{value || 0}%</span>
        ),
      },
      {
        Header: "Duration",
        accessor: "duration",
        Cell: ({ value }: any) => `${value || 0} months`,
      },
      {
        Header: "Monthly Payment",
        accessor: "monthlyPayment",
        Cell: ({ value }: any) => (
          <span className="text-purple-600 font-medium">
            RWF {value?.toLocaleString() || 0}
          </span>
        ),
      },
      {
        Header: "Amount Paid",
        accessor: "amountPaid",
        Cell: ({ value }: any) => (
          <span className="text-green-600 font-medium">
            RWF {value?.toLocaleString() || 0}
          </span>
        ),
      },
      {
        Header: "Remaining",
        accessor: "remainingBalance",
        Cell: ({ value }: any) => (
          <span className="text-orange-600 font-medium">
            RWF {Math.round(value || 0).toLocaleString()}
          </span>
        ),
      },
      {
        Header: "Purpose",
        accessor: "purpose",
        Cell: ({ value }: any) => (
          <span className="text-sm text-gray-600 capitalize">{value || 'N/A'}</span>
        ),
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ value }: any) => (
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              value === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : value === "COMPLETED"
                ? "bg-blue-100 text-blue-700"
                : value === "OVERDUE"
                ? "bg-red-100 text-red-700"
                : value === "PENDING"
                ? "bg-yellow-100 text-yellow-700"
                : value === "APPROVED"
                ? "bg-cyan-100 text-cyan-700"
                : value === "REJECTED"
                ? "bg-red-100 text-red-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : 'Unknown'}
          </span>
        ),
      },
      {
        Header: "Application Date",
        accessor: "applicationDate",
        Cell: ({ value }: any) => (
          <span className="text-sm text-gray-600">
            {value ? new Date(value).toLocaleDateString() : 'N/A'}
          </span>
        ),
      },
      {
        Header: "Actions",
        id: "actions",
        Cell: ({ row }: any) => (
          <div className="flex space-x-2">
            <button
              onClick={() => handleViewDetails(row.original.id, row.original)}
              className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm transition-colors"
            >
              View
            </button>
            {row.original.status === 'ACTIVE' && (
              <button
                onClick={() => handleMakePayment(row.original.id, row.original)}
                className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm transition-colors"
              >
                Pay
              </button>
            )}
          </div>
        ),
      },
    ],
    []
  );

  const handleViewDetails = (id: any, loan: any) => {
    console.log(`View loan details for ID: ${id}`, loan);
    
    const formatDate = (dateString: string | null) => {
      return dateString ? new Date(dateString).toLocaleDateString() : 'Not set';
    };

    alert(`Loan Details:
Loan ID: ${loan.id}
Amount: RWF ${loan.loanAmount?.toLocaleString()}
Interest Rate: ${loan.interestRate}%
Duration: ${loan.duration} months
Monthly Payment: RWF ${loan.monthlyPayment?.toLocaleString()}
Amount Paid: RWF ${loan.amountPaid?.toLocaleString()}
Remaining: RWF ${Math.round(loan.remainingBalance || 0).toLocaleString()}
Purpose: ${loan.purpose}
Status: ${loan.status}
Application Date: ${formatDate(loan.applicationDate)}
Approval Date: ${formatDate(loan.approvalDate)}
Due Date: ${formatDate(loan.dueDate)}`);
  };

  const handleMakePayment = (id: any, loan: any) => {
    console.log(`Make payment for loan ID: ${id}`, loan);
    // Navigate to payment page or open payment modal
    // navigate(`/dashboard/payment/${id}`);
    alert(`Redirecting to payment page for loan ${id.substring(0, 8)}...`);
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-green-600" size={40} />
          <p className="text-gray-600">Loading your loans...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <div className="flex flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6">
        <div className="mb-6 flex justify-start ml-60 gap-8">
          <Link
            to="/dashboard/requestLoan"
            className="inline-flex items-center px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 shadow-sm"
          >
            <GrAdd className="mr-2" size={18} />
            <span className="text-sm font-medium">Request a Loan</span>
          </Link>
          <div className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md shadow-sm">
            <span className="text-sm font-medium mr-2">Loan Limit</span>
            <span className="font-semibold">RWF {loanLimit.toLocaleString()}</span>
          </div>
        </div>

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

        {loans.length === 0 && !loading && !error ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Loans Yet</h3>
            <p className="text-gray-600 mb-6">You haven't applied for any loans yet.</p>
            <Link
              to="/dashboard/requestLoan"
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <GrAdd className="mr-2" size={18} />
              Request Your First Loan
            </Link>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500">Total Loans</h3>
                <p className="text-2xl font-bold text-gray-900">{loans.length}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500">Total Borrowed</h3>
                <p className="text-2xl font-bold text-blue-600">
                  RWF {loans.reduce((sum: number, loan: any) => sum + (loan.loanAmount || 0), 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500">Total Paid</h3>
                <p className="text-2xl font-bold text-green-600">
                  RWF {loans.reduce((sum: number, loan: any) => sum + (loan.amountPaid || 0), 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-sm font-medium text-gray-500">Total Remaining</h3>
                <p className="text-2xl font-bold text-orange-600">
                  RWF {loans.reduce((sum: number, loan: any) => sum + Math.round(loan.remainingBalance || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>

            <DataTable
              data={loans}
              columns={columns}
              title="My Loans"
              placeholder="Filter by status, purpose, or amount"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default MyLoans;