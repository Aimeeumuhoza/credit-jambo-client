import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApplyLoan } from "../api/useApi";
import { Loader2 } from "lucide-react";

const RequestLoan = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    loanAmount: "",
    duration: "",
    purpose: "",
  });

  const { applyLoan, loading, error } = useApplyLoan();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await applyLoan({
        loanAmount: parseFloat(formData.loanAmount),
        duration: parseInt(formData.duration),
        purpose: formData.purpose,
      });
      
      // Success - navigate to loans page
      navigate("/dashboard/myloans");
    } catch (err) {
      console.error("Failed to apply for loan:", err);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <div className="flex flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto w-full">
          <h1 className="text-2xl flex text-center justify-center font-bold text-gray-800 mb-6">
            Request Loan with{" "}
            <Link to="/" className="ml-2 flex items-center space-x-2">
              <h1 className="text-2xl text-green-600 font-bold">CREDIT </h1>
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

            {/* Loan Amount */}
            <div>
              <label
                htmlFor="loanAmount"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Loan Amount (RWF)
              </label>
              <input
                type="number"
                id="loanAmount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleInputChange}
                required
                min="1"
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., 500000"
              />
            </div>

            {/* Duration */}
            <div>
              <label
                htmlFor="duration"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Duration (Months)
              </label>
              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                required
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Select duration</option>
                <option value="3">3 Months</option>
                <option value="6">6 Months</option>
                <option value="12">12 Months</option>
                <option value="18">18 Months</option>
                <option value="24">24 Months</option>
              </select>
            </div>

            {/* Purpose */}
            <div>
              <label
                htmlFor="purpose"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Purpose
              </label>
              <textarea
                id="purpose"
                name="purpose"
                value={formData.purpose}
                onChange={handleInputChange}
                required
                rows={4}
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., Business expansion, School fees, Emergency medical, etc."
              />
            </div>

            {/* Loan Calculation Preview */}
            {formData.loanAmount && formData.duration && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Loan Summary</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>Loan Amount: <span className="font-medium text-gray-800">RWF {parseFloat(formData.loanAmount).toLocaleString()}</span></p>
                  <p>Duration: <span className="font-medium text-gray-800">{formData.duration} months</span></p>
                  <p className="text-xs text-gray-500 mt-2">* Interest rate and monthly payment will be calculated upon approval</p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate("/dashboard/myloans")}
                disabled={loading}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={18} />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RequestLoan;