import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDeposit } from "../api/useApi";
import { Loader2 } from "lucide-react";

const DepositAmount = () => {
  const navigate = useNavigate();
  const { deposit, loading, error } = useDeposit();
  
  const [formData, setFormData] = useState({
    amount: "",
    paymentType: "DEPOSIT",
  });

  const [success, setSuccess] = useState(false);

  const paymentMethods = [
    { value: "MOBILE_MONEY", label: "Mobile Money (MTN/Airtel)" },
    { value: "BANK_TRANSFER", label: "Bank Transfer" },
    { value: "CASH", label: "Cash Deposit" },
    { value: "DEPOSIT", label: "Direct Deposit" },
  ];

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? value : value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    try {
      console.log("Submitting deposit:", formData);
      
      const depositData = {
        amount: parseFloat(formData.amount),
        paymentType: formData.paymentType,
      };

      const response = await deposit(depositData);
      console.log("Deposit successful:", response);
      
      setSuccess(true);
      
      // Redirect after success message
      setTimeout(() => {
        navigate("/dashboard/myDeposits");
      }, 2000);
      
    } catch (err) {
      console.error("Deposit failed:", err);
    }
  };

  // Success state
  if (success) {
    return (
      <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <div className="text-green-500 text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Deposit Successful!</h2>
          <p className="text-gray-600 mb-4">
            Your deposit of RWF {parseFloat(formData.amount).toLocaleString()} has been submitted.
          </p>
          <p className="text-sm text-gray-500">
            Redirecting to deposits page...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <div className="flex flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto w-full">
          <h1 className="text-2xl flex text-center justify-center font-bold text-gray-800 mb-6">
            Make a Deposit with{" "}
            <Link to="/" className="ml-2 flex items-center space-x-2">
              <h1 className="text-2xl text-green-600 font-bold">CREDIT</h1>
              <h1 className="text-2xl font-bold">JAMBO</h1>
            </Link>
          </h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-lg p-6 space-y-6"
          >
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Amount */}
            <div>
              <label
                htmlFor="amount"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Deposit Amount (RWF) *
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                required
                min="1000" // Minimum deposit amount
                step="100"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., 50000"
                disabled={loading}
              />
              <p className="text-xs text-gray-500 mt-1">
                Minimum deposit amount is RWF 1,000
              </p>
            </div>

            {/* Payment Method */}
            <div>
              <label
                htmlFor="paymentType"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Payment Method *
              </label>
              <select
                id="paymentType"
                name="paymentType"
                value={formData.paymentType}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                disabled={loading}
              >
                {paymentMethods.map((method) => (
                  <option key={method.value} value={method.value}>
                    {method.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Payment Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-800 mb-2">
                Payment Instructions:
              </h3>
              <div className="text-sm text-blue-700">
                {formData.paymentType === "MOBILE_MONEY" && (
                  <ul className="list-disc list-inside space-y-1">
                    <li>Dial *182*8*1# for MTN Mobile Money</li>
                    <li>Dial *500# for Airtel Money</li>
                    <li>Use Business Number: 1234567</li>
                    <li>Enter the exact amount: RWF {formData.amount || "0"}</li>
                  </ul>
                )}
                {formData.paymentType === "BANK_TRANSFER" && (
                  <ul className="list-disc list-inside space-y-1">
                    <li>Account Name: Credit Jambo Ltd</li>
                    <li>Account Number: 12345678901</li>
                    <li>Bank: Bank of Kigali</li>
                    <li>Reference: Your phone number</li>
                  </ul>
                )}
                {formData.paymentType === "CASH" && (
                  <ul className="list-disc list-inside space-y-1">
                    <li>Visit any of our branch offices</li>
                    <li>Present your ID and phone number</li>
                    <li>Deposit the exact amount</li>
                  </ul>
                )}
                {formData.paymentType === "DEPOSIT" && (
                  <p>
                    Your deposit will be processed automatically through our secure payment system.
                  </p>
                )}
              </div>
            </div>

            {/* Amount Summary */}
            {formData.amount && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-green-800 mb-2">
                  Deposit Summary:
                </h3>
                <div className="text-sm text-green-700">
                  <p>Amount: <span className="font-semibold">RWF {parseFloat(formData.amount).toLocaleString()}</span></p>
                  <p>Payment Method: <span className="font-semibold">
                    {paymentMethods.find(m => m.value === formData.paymentType)?.label}
                  </span></p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate("/dashboard/deposits")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !formData.amount || parseFloat(formData.amount) < 1000}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={16} />
                    Processing...
                  </>
                ) : (
                  "Submit Deposit"
                )}
              </button>
            </div>

            {/* Terms */}
            <div className="text-xs text-gray-500 text-center">
              By submitting this deposit, you agree to our{" "}
              <Link to="/terms" className="text-green-600 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="text-green-600 hover:underline">
                Privacy Policy
              </Link>
              .
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DepositAmount;