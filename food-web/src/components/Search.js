import { useState, useEffect } from "react";
import restaurants from "../data/restaurant.json";

function Search() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filteredData, setFilteredData] = useState(restaurants);

  // Debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 2000);

    return () => clearTimeout(timer);
  }, [search]);

  // Filter restaurants
  useEffect(() => {
    if (debouncedSearch === "") {
      setFilteredData(restaurants);
    } else {
      const result = restaurants.filter((restaurant) =>
        restaurant.info.name
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase())
      );

      setFilteredData(result);
    }
  }, [debouncedSearch]);

  return (
    <div className="search-page">

      <div className="search-container">
        <input
          type="text"
          placeholder="Search Restaurants and Food"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <h2>Popular Restaurants</h2>

      <div className="popular-restaurants">

        {filteredData.slice(0, 8).map((restaurant) => (
          <div key={restaurant.info.id} className="popular-card">

            <img
              src={`https://media-assets.swiggy.com/swiggy/image/upload/${restaurant.info.cloudinaryImageId}`}
              alt={restaurant.info.name}
            />

            <p>{restaurant.info.name}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Search;
