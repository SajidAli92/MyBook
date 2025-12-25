import React, { useState } from "react";
import banner from "/BookBanner.png";

function Banner() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(true);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value === "") {
      setError("");
      setIsValid(true);
    } else if (!validateEmail(value)) {
      setError("Please enter a valid email address");
      setIsValid(false);
    } else {
      setError("");
      setIsValid(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      setIsValid(false);
      return;
    }
    
    // Handle form submission here
    console.log("Email submitted:", email);
    alert(`Thank you! We'll send updates to ${email}`);
    setEmail("");
    setError("");
    setIsValid(true);
  };

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center my-15">
      <div className="order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-25">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold">
            Hello, welcome here to learn something{" "}
            <span className="text-pink-500">new everyday!!!</span>
          </h1>

          <p className="text-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla,
            eligendi vitae incidunt laboriosam praesentium tenetur voluptatum,
            sequi asperiores eni iusto!
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <div className={`flex items-center border rounded-lg px-4 py-3 w-full md:w-2/3 ${
                error ? "border-red-500" : "border-gray-300"
              } ${isValid && email ? "border-green-500" : ""}`}>
                <svg
                  className="h-5 w-5 opacity-50 mr-3"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <input
                  type="email"
                  className="outline-none w-full"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={handleEmailChange}
                  required
                />
              </div>
              
              {error && (
                <div className="text-red-500 text-sm mt-1 pl-1">
                  {error}
                </div>
              )}
              
              {isValid && email && (
                <div className="text-green-500 text-sm mt-1 pl-1">
                  ✓ Valid email address
                </div>
              )}
            </div>
            
            <button 
              type="submit"
              className="btn btn-secondary mt-2 px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition duration-300"
              disabled={!email || !!error}
            >
              Get Started
            </button>
          </form>
        </div>
      </div>

      <div className="order-1 md:order-2 w-full md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
        <img 
          className="max-w-full h-auto md:h-[400px] md:w-auto object-contain" 
          src={banner} 
          alt="Book reading banner" 
        />
      </div>
    </div>
  );
}

export default Banner;