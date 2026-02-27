
import React, { useState, useRef, useEffect } from 'react';
import { COUNTRIES } from '../constants/countries';
import { Country } from '../types';
import { ChevronDown, Search, Check } from 'lucide-react';

interface CountrySelectorProps {
  selectedCountry: Country;
  onSelect: (country: Country) => void;
  language?: 'AR' | 'EN';
}

const CountrySelector: React.FC<CountrySelectorProps> = ({ selectedCountry, onSelect, language = 'AR' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCountries = COUNTRIES.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.dial_code.includes(searchTerm)
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchPlaceholder = language === 'AR' ? "ابحث عن اسم الدولة أو الرمز..." : "Search country or code...";
  const noResultsText = language === 'AR' ? "لا توجد نتائج مطابقة" : "No results found";

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 px-4 py-2 ${language === 'AR' ? 'border-l' : 'border-r'} border-gray-200 h-full min-w-[90px] justify-center text-gray-700 hover:bg-gray-50 transition-colors`}
      >
        <span className="text-xl leading-none">{selectedCountry.flag}</span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className={`absolute top-full ${language === 'AR' ? 'right-0' : 'left-0'} mt-3 w-[320px] max-h-[450px] overflow-hidden bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] z-[100] border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300 flex flex-col`}>
          {/* Search Bar */}
          <div className="p-3 bg-gray-50/50 border-b border-gray-100">
            <div className="relative">
              <Search className={`absolute ${language === 'AR' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400`} size={18} />
              <input
                type="text"
                autoFocus
                className={`w-full ${language === 'AR' ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-sm bg-white rounded-xl outline-none border border-gray-200 focus:border-[#005CB4] focus:ring-4 focus:ring-blue-50 transition-all shadow-sm`}
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* List */}
          <div className="overflow-y-auto py-1 scroll-smooth">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={`${country.code}-${country.dial_code}`}
                  type="button"
                  className={`w-full flex items-center gap-3 px-4 py-4 hover:bg-blue-50/50 transition-colors group border-b border-gray-50 last:border-0 ${
                    selectedCountry.code === country.code ? 'bg-blue-50/30' : ''
                  }`}
                  onClick={() => {
                    onSelect(country);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                >
                  <span className={`flex-1 flex items-center gap-3 ${language === 'AR' ? 'flex-row' : 'flex-row-reverse'}`}>
                    <span className="text-gray-800 font-medium group-hover:text-[#005CB4]">{country.name}</span>
                    <span className="text-2xl">{country.flag}</span>
                    <span className="text-gray-400 font-bold group-hover:text-gray-600">({country.dial_code})</span>
                  </span>
                  {selectedCountry.code === country.code && (
                    <Check size={18} className="text-[#005CB4]" />
                  )}
                </button>
              ))
            ) : (
              <div className="py-10 text-center text-gray-400 italic">{noResultsText}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CountrySelector;
