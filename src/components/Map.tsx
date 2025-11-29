import React from 'react';
import { MapPin } from 'lucide-react';
import { useMap } from './hooks/useMap';
import type { MapProps } from '../types';

export const Map: React.FC<MapProps> = ({ selectedLocation }) => {
  const mapRef = useMap(selectedLocation);

  return (
    <div className="flex-1 relative w-full h-full">
      <div 
        ref={mapRef} 
        className="w-full h-full"
        style={{ minHeight: '400px' }}
      />
      {!selectedLocation && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-5 pointer-events-none">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Search for a location to view on map</p>
          </div>
        </div>
      )}
    </div>
  );
};