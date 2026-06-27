import "./RestaurantSection.css";
import RestaurantCard from "./RestaurantCard";

function RestaurantSection({ title, restaurants }) {
  return (
    <div className="section">
      <h2>{title}</h2>

      <div className="cards">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.info.id}
            restaurant={restaurant}
          />
        ))}
      </div>
    </div>
  );
}

export default RestaurantSection;