import { NavLink } from 'react-router-dom';
import { Home, Clock, BarChart3, Users } from 'lucide-react';

const Navbar = () => {
  const links = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Timeline', path: '/timeline', icon: <Clock size={20} /> },
    { name: 'Stats', path: '/stats', icon: <BarChart3 size={20} /> },
  ];

  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-5 bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      
      {/* 1. Logo on the Left Side */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="bg-blue-600 p-2 rounded-xl text-white group-hover:rotate-12 transition-transform">
          <Users size={24} fill="currentColor" />
        </div>
        <span className="text-2xl font-black tracking-tight text-gray-900">
          Kin<span className="text-blue-600">Keeper</span>
        </span>
      </div>

      {/* 2. Navigation Links on the Right Side */}
      <div className="flex items-center gap-4 md:gap-8">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100' // Active Highlight
                  : 'text-gray-500 hover:text-blue-500 hover:bg-gray-50'
              }`
            }
          >
            {/* 3. Icons next to text */}
            <span className="opacity-80">{link.icon}</span>
            <span className="hidden sm:block">{link.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;