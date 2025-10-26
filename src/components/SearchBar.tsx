import { Search } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterDepartment: string;
  onFilterChange: (value: string) => void;
  departments: string[];
}

const SearchBar = ({
  searchTerm,
  onSearchChange,
  filterDepartment,
  onFilterChange,
  departments,
}: SearchBarProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      {/* Search Input */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-gray-800 text-gray-100 transition-colors duration-200"
        />
      </div>

      {/* Department Filter */}
      <select
        value={filterDepartment}
        onChange={(e) => onFilterChange(e.target.value)}
        className="px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent bg-gray-800 text-gray-100 transition-colors duration-200 cursor-pointer"
      >
        <option value="">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;
