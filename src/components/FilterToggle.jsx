function FilterToggle({
  vegFilter,
  setVegFilter,
  nonVegFilter,
  setNonVegFilter,
}) {
  return (
    <div className="filters">
      <button
        className={vegFilter ? "active-filter" : ""}
        onClick={() => setVegFilter(!vegFilter)}
      >
        Veg
      </button>

      <button
        className={nonVegFilter ? "active-filter" : ""}
        onClick={() => setNonVegFilter(!nonVegFilter)}
      >
        Non-Veg
      </button>
    </div>
  );
}

export default FilterToggle;