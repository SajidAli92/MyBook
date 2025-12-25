import React from "react";

function Signup({ isOpen, onClose, onSwitchToLogin }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle signup logic here
    console.log("Signup submitted");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-white dark:bg-gray-800 rounded-xl w-full max-w-md mx-4 shadow-2xl">
        <div className="p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-bold dark:text-white">Create Account</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Join our community of readers
              </p>
            </div>
            <button
              onClick={onClose}
              className="btn btn-sm btn-circle btn-ghost text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text dark:text-gray-300">First Name</span>
                </label>
                <input type="text" className="input input-bordered dark:bg-gray-700 dark:border-gray-600" required />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text dark:text-gray-300">Last Name</span>
                </label>
                <input type="text" className="input input-bordered dark:bg-gray-700 dark:border-gray-600" required />
              </div>
            </div>
            
            <div className="form-control grid grid-row-2">
              <label className="label">
                <span className="label-text dark:text-gray-300">Email</span>
              </label>
              <input type="email" className="input input-bordered dark:bg-gray-700 dark:border-gray-600" required />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text dark:text-gray-300">Password</span>
              </label>
              <input type="password" className="input input-bordered dark:bg-gray-700 dark:border-gray-600" required />
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text dark:text-gray-300">Confirm Password</span>
              </label>
              <input type="password" className="input input-bordered dark:bg-gray-700 dark:border-gray-600" required />
            </div>
            
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary w-full py-3">
                Create Account
              </button>
            </div>
          </form>
          
          {/* Switch to Login */}
          <div className="text-center mt-6">
            <p className="text-sm dark:text-gray-300">
              Already have an account?{" "}
              <button 
                onClick={onSwitchToLogin}
                className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;