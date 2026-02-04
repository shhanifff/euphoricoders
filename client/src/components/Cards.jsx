import React from 'react';

const CountryCard = ({ country, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(country)}
      className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
    >
      <div className="h-40 w-full overflow-hidden">
        <img 
          src={country.flags.png} 
          alt={`${country.name.common} flag`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg mb-4 text-gray-900">{country.name.common}</h3>
        <div className="space-y-1 text-sm text-gray-700">
          <p><span className="font-semibold">Population:</span> {country.population.toLocaleString()}</p>
          <p><span className="font-semibold">Region:</span> {country.region}</p>
          <p><span className="font-semibold">Capital:</span> {country.capital ? country.capital[0] : 'N/A'}</p>
        </div>
      </div>
    </div>
  );
};

export default CountryCard;
