import React from 'react';
import { SearchBar } from './SearchBar';
import { LocationDetails } from './LocationDetails';
import type { SearchPanelProps } from '../types';

export const SearchPanel: React.FC<SearchPanelProps> = ({
  searchQuery,
  setSearchQuery,
  loading,
  error,
  selectedLocation,
  onSearch
}) => {
  return (
    <div className="relative w-96">
  
      <div className="absolute top-4 left-4 w-96 bg-gray/30 backdrop-blur-lg shadow-lg p-6 overflow-y-auto rounded-xl border border-white/40">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Location Finder</h1>
          <p className="text-gray-700">Search for any location worldwide</p>
        </div>

        {/* Search Bar */}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          loading={loading}
          onSearch={onSearch}
          error={error}
        />

        {/* Location Details */}
        {selectedLocation && (
          <div className="mt-6">
            <LocationDetails location={selectedLocation} />
          </div>
        )}
      </div>
    </div>
  );
};
