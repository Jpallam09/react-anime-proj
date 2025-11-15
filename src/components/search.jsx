import { Search } from "lucide-react";

const SearchComponent = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="flex justify-center mt-6">
      <div className="flex items-center w-full max-w-md">
        <Search className="w-5 h-5 mr-2" />
        <input
          type="text"
          placeholder="Search for anime..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 outline-none"
          aria-label="Search anime"
        />
      </div>
    </div>
  );
};

export default SearchComponent;
