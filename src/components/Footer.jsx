import React from 'react';
import { Users, Heart } from 'lucide-react'; // Icon library

const Footer = () => {
  // বর্তমান সাল পাওয়ার জন্য
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 pt-10 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center justify-center space-y-4">
          
          {/* 1. Logo or Brand Name */}
          <div className="flex items-center gap-2">
            <div className="bg-gray-100 p-1.5 rounded-lg">
              <Users className="text-indigo-600" size={20} />
            </div>
            <span className="text-lg font-bold text-gray-800">KinKeeper</span>
          </div>

          {/* 2. Short Description or Tagline */}
          <p className="text-gray-500 text-sm text-center max-w-xs">
            Helping you maintain meaningful connections with the people who matter most.
          </p>

          {/* 3. Divider Line */}
          <div className="w-16 h-px bg-indigo-200 my-2"></div>

                {/* 4. Copyright & Credits */}
                <div className="flex flex-col md:flex-row items-center gap-2 text-gray-400 text-xs">
                  <p>© {currentYear} KinKeeper. All rights reserved.</p>
                  <span className="hidden md:block">|</span>
                  <p className="flex items-center gap-1">
                    Made with <Heart size={12} className="text-red-400 fill-current" /> for Friends
                  </p>
                </div>
      
              </div>
            </div>
          </footer>
        );
      };
      
      export default Footer;