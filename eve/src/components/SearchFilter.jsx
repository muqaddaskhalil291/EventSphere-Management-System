import { Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, locations } from '../data/events';
import './SearchFilter.css';

export function SearchFilter({ search, onSearch, category, onCategory, location, onLocation, onReset }) {
  const hasFilters = search || (category && category !== 'All') || (location && location !== 'All');

  return (
    <div className="search-filter">
      <div className="search-filter-inner">
        {/* Search */}
        <div className="search-input-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search events, expos, conferences..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => onSearch('')}>
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filters Row */}
        <div className="filter-row">
          <div className="filter-wrap">
            <SlidersHorizontal size={14} className="filter-icon" />
            <select
              className="filter-select"
              value={category}
              onChange={(e) => onCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>

          <div className="filter-wrap">
            <select
              className="filter-select"
              value={location}
              onChange={(e) => onLocation(e.target.value)}
            >
              {locations.map((l) => (
                <option key={l} value={l}>{l === 'All' ? 'All Locations' : l}</option>
              ))}
            </select>
          </div>

          {hasFilters && (
            <button className="filter-reset" onClick={onReset}>
              <X size={14} />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
