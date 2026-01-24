

function FilterBar({ filters, setFilters }) {
  return (
    <div className="filter-bar">
      <select
        onChange={(e) =>
          setFilters({ ...filters, sortBy: e.target.value })
        }
      >
        <option value="">Sort By</option>
        <option value="rating">Highest Rating</option>
        <option value="distance">Nearest</option>
        <option value="popularity">Most Popular</option>
      </select>

      <select
        onChange={(e) =>
          setFilters({ ...filters, price: e.target.value })
        }
      >
        <option value="">Budget</option>
        <option value="1">Low</option>
        <option value="2">Medium</option>
        <option value="3">High</option>
      </select>

      <select
        onChange={(e) =>
          setFilters({ ...filters, rating: 4 })
        }
      >
        <option value="">Rating</option>
        <option value="4">4★ & above</option>
      </select>
    </div>
  );
}

export default FilterBar;

