import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center page-container">
    <h1 className="text-7xl font-extrabold text-primary">404</h1>
    <p className="text-xl font-semibold text-gray-700 mt-4">Page Not Found</p>
    <p className="text-gray-500 mt-2">The page you're looking for doesn't exist or has been moved.</p>
    <Link to="/" className="btn-primary mt-6">Back to Home</Link>
  </div>
);

export default NotFound;
