function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search dishes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-bar"
    />
  );
}

export default SearchBar;