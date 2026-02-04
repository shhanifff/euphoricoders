import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

const SearchBar = ({ searchQuery, setSearchQuery, regionFilter, setRegionFilter }) => {
  const regions = ['Africa', 'Asia', 'Europe', 'Americas', 'Oceania'];

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 my-8">
      {/*search*/}
      <div className="relative w-full md:w-1/3 text-gray-600">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none" />
        <input
          type="text"
          placeholder="Search for a country..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-lg shadow-sm border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white placeholder-gray-400"
        />
      </div>

      {/*filter */}
      <div className="relative w-full md:w-48 text-gray-600">
        <select
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          className="w-full pl-4 pr-10 py-3 rounded-lg shadow-sm border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white appearance-none cursor-pointer"
        >
          <option value="">Filter by Region</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none" />
      </div>
    </div>
  );
};

export default SearchBar;
