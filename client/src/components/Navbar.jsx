import React from 'react';
import { Globe } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-gray-800">
          <Globe className="w-6 h-6 sm:w-8 sm:h-8" />
          <h1 className="text-xl sm:text-2xl font-bold">Country Explorer</h1>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
