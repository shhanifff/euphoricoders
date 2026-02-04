import React from 'react';
import { X } from 'lucide-react';

const CountryModal = ({ country, onClose }) => {
  if (!country) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all scale-100 relative">
        
        {/* close btn */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white rounded-full text-gray-500 hover:text-gray-900 shadow-md hover:bg-gray-100 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="h-48 sm:h-64 w-full">
          <img 
            src={country.flags.png} 
            alt={`${country.name.common} flag`} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900">
            {country.name.common}
          </h2>
          
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Official Name:</span>
              <span className="text-right">{country.name.official}</span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Capital:</span>
              <span>{country.capital ? country.capital.join(', ') : 'N/A'}</span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Region:</span>
              <span>{country.region} ({country.subregion})</span>
            </div>

            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Population:</span>
              <span>{country.population.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryModal;

