import React, { useState, useEffect } from "react";
import restaurants from "../data/Restaurant.json";
import "./Search.css";

function Search() {
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const filtered = restaurants.filter((restaurant) =>
        restaurant.name
          .toLowerCase()
          .includes(searchText.toLowerCase())
      );

      setFilteredData(filtered);
    }, 2000);

    return () => clearTimeout(timer);
  }, [searchText]);

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search restaurants..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {filteredData.map((restaurant) => (
        <div key={restaurant.id}>
          {restaurant.name}
        </div>
      ))}
    </div>
  );
}

export default Search;
