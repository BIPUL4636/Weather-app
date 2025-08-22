import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { SearchLocation } from '../types/weather';
import { searchLocations } from '../utils/weatherApi';

interface SearchBarProps {
  onLocationSelect: (location: string) => void;
  onCurrentLocation: () => void;
  isLoading?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onLocationSelect, onCurrentLocation, isLoading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchLocation[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchHandler = async () => {
      if (query.length >= 2) {
        setIsSearching(true);
        try {
          const results = await searchLocations(query);
          setSuggestions(results);
          setIsOpen(true);
        } catch (error) {
          console.error('Search failed:', error);
          setSuggestions([]);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    };

    const debounceTimer = setTimeout(searchHandler, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleLocationSelect = (location: SearchLocation) => {
    setQuery(location.name);
    setIsOpen(false);
    onLocationSelect(location.name);
  };

  const handleClearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onLocationSelect(query.trim());
      setIsOpen(false);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto" ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            disabled={isLoading}
            className="w-full pl-10 pr-20 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 disabled:opacity-50"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
            {query && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="p-1 hover:bg-white/20 rounded-full transition-colors duration-200"
              >
                <X className="w-4 h-4 text-white/70" />
              </button>
            )}
            <button
              type="button"
              onClick={onCurrentLocation}
              disabled={isLoading}
              className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200 disabled:opacity-50"
              title="Use current location"
            >
              <MapPin className="w-4 h-4 text-white/70" />
            </button>
          </div>
        </div>
      </form>

      {/* Search suggestions */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/30 overflow-hidden z-50">
          {suggestions.map((location) => (
            <button
              key={location.id}
              onClick={() => handleLocationSelect(location)}
              className="w-full px-4 py-3 text-left hover:bg-blue-50/50 transition-colors duration-200 border-b border-gray-100 last:border-b-0"
            >
              <div className="text-gray-800 font-medium">{location.name}</div>
              <div className="text-gray-600 text-sm">
                {location.region}, {location.country}
              </div>
            </button>
          ))}
        </div>
      )}

      {isSearching && (
        <div className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-white/30 p-4 text-center z-50">
          <div className="text-gray-600">Searching...</div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;