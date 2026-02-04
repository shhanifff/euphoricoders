import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CountryGrid from './components/CountryGrid';
import CountryModal from './components/CountryModal';

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:3000/api/countries');
        setCountries(response.data);
        setFilteredCountries(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching countries:', err);
        setError('Failed to load countries. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    let result = countries;

    if (regionFilter) {
      result = result.filter(country => country.region === regionFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(country => 
        country.name.common.toLowerCase().includes(query)
      );
    }

    setFilteredCountries(result);
  }, [countries, searchQuery, regionFilter]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />

      <main className="container mx-auto px-4 flex-grow pb-10">
        <SearchBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          regionFilter={regionFilter}
          setRegionFilter={setRegionFilter}
        />

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg border border-red-200">
            {error}
          </div>
        ) : (
          <CountryGrid 
            countries={filteredCountries} 
            onSelectCountry={setSelectedCountry} 
          />
        )}
      </main>

      {/* Modal */}
      {selectedCountry && (
        <CountryModal 
          country={selectedCountry} 
          onClose={() => setSelectedCountry(null)} 
        />
      )}
    </div>
  );
}

export default App;
