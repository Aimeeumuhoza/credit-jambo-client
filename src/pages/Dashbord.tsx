
import { useEffect, useState } from "react";
import { 
  TrendingUp, 
  DollarSign, 
  CreditCard, 
  PiggyBank,
  Target,
  ArrowUpRight,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import { 
  useGetProfile, 
  useGetMyTransaction, 
  useGetMyLoans 
} from "../api/useApi";

const Dashboard = () => {
  const [userProfile, setUserProfile] = useState({
    name: '',
    balance: 0,
    totalDeposits: 0,
    loanBalance: 0
  });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [activeLoans, setActiveLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { getProfile } = useGetProfile();
  const { getMyTransaction } = useGetMyTransaction();
  const { getMyLoans } = useGetMyLoans();

  // ✅ Implemented fetchUserData function
  const fetchUserData = async () => {
    try {
      setLoading(true);
      
      // Fetch user profile
      const profileResponse = await getProfile();
      console.log("Profile response:", profileResponse);
      setUserProfile(profileResponse.data || profileResponse);

      // Fetch user's transactions
      const transactionsResponse = await getMyTransaction();
      console.log("Transactions response:", transactionsResponse);
      const transactions = transactionsResponse.data?.transactions || [];
      setRecentTransactions(transactions.slice(0, 5)); // Show only last 5

      // Fetch user's loans
      const loansResponse = await getMyLoans();
      console.log("Loans response:", loansResponse);
      const loans = loansResponse.data?.loans || [];
      setActiveLoans(loans.filter((loan: any) => loan.status === 'ACTIVE'));

    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  };

  const calculateSavingsProgress = () => {
    const goal = 1000000; // 1M RWF goal
    const current = userProfile.balance || 0;
    return Math.min((current / goal) * 100, 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Personal Welcome Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Good {getTimeOfDay()}, {userProfile?.name || 'Customer'}! 👋
              </h1>
              <p className="text-gray-600 mt-2">
                Here's your financial overview for today
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Today</p>
              <p className="font-semibold">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Personal Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          
          {/* Personal Balance */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Current Balance</p>
                <h3 className="text-2xl font-bold">
                  RWF {userProfile?.balance?.toLocaleString() || '0'}
                </h3>
                <p className="text-green-200 text-xs mt-1">
                  Total deposits: RWF {userProfile?.totalDeposits?.toLocaleString() || '0'}
                </p>
              </div>
              <PiggyBank size={32} className="text-green-200" />
            </div>
          </div>

          {/* Personal Savings Goal */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Savings Goal</p>
                <h3 className="text-2xl font-bold">{Math.round(calculateSavingsProgress())}%</h3>
                <p className="text-blue-200 text-xs">
                  RWF {userProfile?.balance?.toLocaleString() || '0'} of 1M
                </p>
              </div>
              <Target size={32} className="text-blue-200" />
            </div>
          </div>

          {/* Personal Active Loans */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Active Loans</p>
                <h3 className="text-2xl font-bold">{activeLoans.length}</h3>
                <p className="text-purple-200 text-xs">
                  RWF {userProfile?.loanBalance?.toLocaleString() || '0'} remaining
                </p>
              </div>
              <CreditCard size={32} className="text-purple-200" />
            </div>
          </div>

          {/* Monthly Growth */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">This Month</p>
                <h3 className="text-2xl font-bold">+12%</h3>
                <p className="text-orange-200 text-xs">Growing steadily</p>
              </div>
              <TrendingUp size={32} className="text-orange-200" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Personal Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link 
                to="/dashboard/deposit"
                className="w-full p-4 bg-green-50 hover:bg-green-100 rounded-lg text-left transition block"
              >
                <div className="flex items-center gap-3">
                  <ArrowUpRight className="text-green-600" size={20} />
                  <div>
                    <p className="font-medium text-green-700">Make Deposit</p>
                    <p className="text-sm text-green-600">Add money to savings</p>
                  </div>
                </div>
              </Link>
              
              <Link 
                to="/dashboard/requestLoan"
                className="w-full p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-left transition block"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="text-blue-600" size={20} />
                  <div>
                    <p className="font-medium text-blue-700">Request Loan</p>
                    <p className="text-sm text-blue-600">Apply for credit</p>
                  </div>
                </div>
              </Link>
              
              <Link 
                to="myLoans"
                className="w-full p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-left transition block"
              >
                <div className="flex items-center gap-3">
                  <DollarSign className="text-purple-600" size={20} />
                  <div>
                    <p className="font-medium text-purple-700">My Loans</p>
                    <p className="text-sm text-purple-600">View & manage loans</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Personal Recent Transactions */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">My Recent Transactions</h3>
              <Link 
                to="/dashboard/myDeposits" 
                className="text-blue-600 text-sm hover:underline"
              >
                View All
              </Link>
            </div>
            
            {recentTransactions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No transactions yet</p>
                <Link 
                  to="/dashboard/deposit"
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  <Plus size={16} className="mr-2" />
                  Make Your First Deposit
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentTransactions.map((transaction: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-green-100 text-green-600">
                        <ArrowUpRight size={16} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {transaction.paymentType?.replace('_', ' ') || 'Deposit'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        +RWF {transaction.amount?.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {transaction.referenceId}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;