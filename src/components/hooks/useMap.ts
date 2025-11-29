import { useEffect, useRef } from 'react';
import type { Location } from '../../types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export const useMap = (selectedLocation: Location | null) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize the map with a temporary default
    mapInstanceRef.current = L.map(mapRef.current).setView([0, 0], 13);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(mapInstanceRef.current);

    // Try to get the user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          mapInstanceRef.current?.setView([latitude, longitude], 15);

          markerRef.current = L.marker([latitude, longitude])
            .addTo(mapInstanceRef.current!)
            .bindPopup(`<b>Your Location</b><br>Lat: ${latitude.toFixed(6)}<br>Lon: ${longitude.toFixed(6)}`)
            .openPopup();
        },
        (error) => {
          console.error('Geolocation error:', error);
          // fallback location if user denies or error occurs
          mapInstanceRef.current?.setView([26.4499, 80.3319], 13);
        }
      );
    } else {
      // fallback if browser doesn't support geolocation
      mapInstanceRef.current.setView([26.4499, 80.3319], 13);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedLocation || !mapInstanceRef.current) return;

    // Move map to selected location
    mapInstanceRef.current.setView(
      [selectedLocation.lat, selectedLocation.lon],
      15
    );

    // Remove previous marker
    if (markerRef.current) {
      markerRef.current.remove();
    }

    // Add new marker
    markerRef.current = L.marker([selectedLocation.lat, selectedLocation.lon])
      .addTo(mapInstanceRef.current)
      .bindPopup(`<b>${selectedLocation.name}</b><br>Lat: ${selectedLocation.lat.toFixed(6)}<br>Lon: ${selectedLocation.lon.toFixed(6)}`)
      .openPopup();
  }, [selectedLocation]);

  return mapRef;
};
