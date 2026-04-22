import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center mt-[-10vh]">
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full bg-indigo-100 flex items-center justify-center">
            <ShieldCheck className="h-12 w-12 text-indigo-600" />
          </div>
        </div>
        <h1 className="mt-6 text-4xl font-extrabold text-gray-900 tracking-tight">
          Secure Authentication
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          A production-ready stack using React, Node.js, Express, and MongoDB.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/login"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-6 py-3 border border-indigo-200 text-base font-medium rounded-md text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
