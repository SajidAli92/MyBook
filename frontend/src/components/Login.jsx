import React from "react";

function Login({ isOpen, onClose, onSwitchToSignup }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login submitted");
    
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
              <h3 className="text-2xl font-bold dark:text-white">Welcome Back</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Sign in to continue to your account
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
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text dark:text-gray-300 font-medium">Email Address</span>
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="input input-bordered w-full dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div className="form-control">
              <div className="flex justify-between items-center mb-2">
                <label className="label">
                  <span className="label-text dark:text-gray-300 font-medium">Password</span>
                </label>
                <a 
                  href="#" 
                  className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered w-full dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            
            <div className="form-control">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="checkbox checkbox-sm checkbox-primary"
                />
                <span className="text-sm dark:text-gray-300">Keep me signed in</span>
              </label>
            </div>
            
            <div className="form-control mt-8">
              <button 
                type="submit" 
                className="btn btn-primary w-full py-3 font-semibold text-lg hover:shadow-lg transition-all duration-300"
              >
                Sign In
              </button>
            </div>
          </form>
          
          {/* Divider */}
          <div className="divider my-8 dark:divider-neutral">or continue with</div>
          
          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button 
              type="button"
              className="btn btn-outline w-full dark:btn-outline dark:text-white dark:hover:bg-gray-700"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            
            <button 
              type="button"
              className="btn btn-outline w-full dark:btn-outline dark:text-white dark:hover:bg-gray-700"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>
          
          {/* Sign Up Section with Animation */}
          <div className="text-center pt-6 border-t dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              New to MyBook?
            </p>
            <button 
              type="button"
              className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-semibold text-blue-600 transition-all duration-300 bg-transparent border-2 border-blue-500 rounded-xl hover:text-white dark:border-blue-400 dark:text-blue-400 hover:scale-[1.02] active:scale-[0.98]"
              onClick={onSwitchToSignup}
            >
              <span className="relative z-10 flex items-center text-lg">
                Create Free Account
                <svg 
                  className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:translate-x-2" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <span className="absolute top-0 left-0 w-0 h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 ease-out group-hover:w-full"></span>
            </button>
            
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              Join thousands of readers today
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;