import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <img
        src="src/assets/notFound.jpg"
        alt="Not Found"
        className="w-[500px] mb-8"
      />
      <h1 className="text-3xl font-bold mb-4">That Page Can’t Be Found</h1>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        It looks like nothing was found at this location. Maybe try to search
        for what you are looking for?
      </p>
      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >
        Go To Home
      </Link>
    </div>
  );
};

export default NotFound;
