import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="h-screen flex flex-col justify-center items-center text-center px-4">
    <h1 className="text-9xl font-black text-blue-100">404</h1>
    <h2 className="text-3xl font-bold mt-[-40px]">Oops! Page Not Found</h2>
    <p className="text-gray-500 mt-4 mb-8">The page you are looking for doesn't exist or has been moved.</p>
    <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-700 transition">Go Back Home</Link>
  </div>
);
export default NotFound;