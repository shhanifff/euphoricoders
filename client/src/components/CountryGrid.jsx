import React from 'react';
import CountryCard from './Cards';

const CountryGrid = ({ countries, onSelectCountry }) => {
  if (countries.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-xl">No countries found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
      {countries.map((country) => (
        <CountryCard 
          key={country.cca3} 
          country={country} 
          onSelect={onSelectCountry} 
        />
      ))}
    </div>
  );
};

export default CountryGrid;
