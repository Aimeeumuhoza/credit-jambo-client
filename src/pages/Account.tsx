import { useState, useEffect } from "react";
import { useGetProfile, useUpdateProfile } from "../api/useApi";
import { Loader2, User, Mail, Phone, Calendar, DollarSign } from "lucide-react";

const Account = () => {
  const { getProfile, loading: profileLoading, error: profileError } = useGetProfile();
  const { updateProfile, loading: updateLoading, error: updateError } = useUpdateProfile();

  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    balance: 0,
    totalDeposits: 0,
    totalWithdrawals: 0,
    loanBalance: 0,
    role: "",
    status: true,
    joinDate: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // Fetch user profile on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getProfile();
        console.log("Profile response:", response);
        
        const userData = response.data || response;
        setUser(userData);
        setFormData({
          name: userData.name || "",
          email: userData.email || "",
          phone: userData.phone || "",
        });
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };

    fetchProfile();
  }, []);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    try {
      console.log("Updating profile:", formData);
      const response = await updateProfile(formData);
      console.log("Update successful:", response);
      
      // Update local user state
      setUser(prev => ({
        ...prev,
        ...formData
      }));
      
      setIsEditing(false);
      setUpdateSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setUpdateSuccess(false), 3000);
      
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
    setIsEditing(false);
  };

  const formatCurrency = (amount: number) => {
    return `RWF ${amount.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  // Loading state
  if (profileLoading) {
    return (
      <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-green-600" size={40} />
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <div className="flex flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto w-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Account & Settings
            </h1>
          </div>

          {/* Success Message */}
          {updateSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-600">✅ Profile updated successfully!</p>
            </div>
          )}

          {/* Error Messages */}
          {(profileError || updateError) && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{profileError || updateError}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <div className="bg-white shadow-md rounded-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Profile Details
                  </h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        <User className="inline w-4 h-4 mr-1" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        disabled={updateLoading}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        <Mail className="inline w-4 h-4 mr-1" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        disabled={updateLoading}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        <Phone className="inline w-4 h-4 mr-1" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        disabled={updateLoading}
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end space-x-4">
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
                        disabled={updateLoading}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={updateLoading}
                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                      >
                        {updateLoading ? (
                          <>
                            <Loader2 className="animate-spin mr-2" size={16} />
                            Saving...
                          </>
                        ) : (
                          "Save Changes"
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-600 mb-1">
                          <User className="w-4 h-4 mr-1" />
                          Full Name
                        </label>
                        <p className="text-gray-800 font-medium">{user.name || "N/A"}</p>
                      </div>
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-600 mb-1">
                          <Mail className="w-4 h-4 mr-1" />
                          Email Address
                        </label>
                        <p className="text-gray-800">{user.email || "N/A"}</p>
                      </div>
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-600 mb-1">
                          <Phone className="w-4 h-4 mr-1" />
                          Phone Number
                        </label>
                        <p className="text-gray-800">{user.phone || "N/A"}</p>
                      </div>
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-600 mb-1">
                          <Calendar className="w-4 h-4 mr-1" />
                          Member Since
                        </label>
                        <p className="text-gray-800">
                          {user.joinDate ? formatDate(user.joinDate) : "N/A"}
                        </p>
                      </div>
                    </div>
                    
                    {/* Account Status */}
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">Account Status</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status 
                            ? "bg-green-100 text-green-700" 
                            : "bg-red-100 text-red-700"
                        }`}>
                          {user.status ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-medium text-gray-600">Role</span>
                        <span className="text-sm text-gray-800 capitalize">
                          {user.role?.toLowerCase() || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="space-y-6">
              <div className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Financial Summary
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="text-sm text-green-600 font-medium">Current Balance</p>
                      <p className="text-xl font-bold text-green-700">
                        {formatCurrency(user.balance)}
                      </p>
                    </div>
                    <DollarSign className="text-green-600" size={24} />
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-600 font-medium">Total Deposits</p>
                      <p className="text-lg font-bold text-blue-700">
                        {formatCurrency(user.totalDeposits)}
                      </p>
                    </div>
                    
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <p className="text-sm text-orange-600 font-medium">Total Withdrawals</p>
                      <p className="text-lg font-bold text-orange-700">
                        {formatCurrency(user.totalWithdrawals)}
                      </p>
                    </div>
                    
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm text-purple-600 font-medium">Loan Balance</p>
                      <p className="text-lg font-bold text-purple-700">
                        {formatCurrency(user.loanBalance)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Actions */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;