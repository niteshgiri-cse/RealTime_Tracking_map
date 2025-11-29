import React, { useState } from 'react';
import { SearchPanel } from './components/SearchPanel';
import { Map } from './components/Map';
import type { Location } from './types';

const LocationSearchMap: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  const handleSearch = async (): Promise<void> => {
    if (!searchQuery.trim()) {
      setError('Please enter a location');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1`
      );
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const data = await response.json();

      if (data && data.length > 0) {
        const location: Location = {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          name: data[0].display_name
        };
        
        setSelectedLocation(location);
        setError('');
      } else {
        setError('Location not found. Please try another search.');
        setSelectedLocation(null);
      }
    } catch (err) {
      setError('Error searching location. Please try again.');
      setSelectedLocation(null);
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <SearchPanel
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        loading={loading}
        error={error}
        selectedLocation={selectedLocation}
        onSearch={handleSearch}
      />
      
      <div className="flex-1">
        <Map selectedLocation={selectedLocation} />
      </div>
    </div>
  );
};

export default LocationSearchMap;