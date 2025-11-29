import React from 'react';
import { MapPin } from 'lucide-react';
import type { Location } from '../types';

interface LocationDetailsProps {
  location: Location;
}

export const LocationDetails: React.FC<LocationDetailsProps> = ({ location }) => {
  return (
    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex items-start gap-3">
        <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-gray-800 mb-2">Location Found</h3>
          <p className="text-sm text-gray-700 mb-3">{location.name}</p>
          <div className="space-y-1 text-sm">
            <p className="text-gray-600">
              <span className="font-medium">Latitude:</span> {location.lat.toFixed(6)}
            </p>
            <p className="text-gray-600">
              <span className="font-medium">Longitude:</span> {location.lon.toFixed(6)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};