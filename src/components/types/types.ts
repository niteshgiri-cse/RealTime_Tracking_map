export interface Location {
  lat: number;
  lon: number;
  name: string;
}

export interface MapProps {
  selectedLocation: Location | null;
}

export interface SearchPanelProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  loading: boolean;
  error: string;
  selectedLocation: Location | null;
  onSearch: () => void;
}