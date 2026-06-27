import Header from "../components/Header";
import RestaurantSection from "../components/RestaurantSection";
import restaurants from "../data/Restaurant.json";
import "./Home.css";

function Home() {
  const topRestaurants = restaurants.slice(0, 5);

  return (
    <>
      <Header />

      <div className="container">
        <RestaurantSection
          title="Top restaurant chains in Noida"
          restaurants={topRestaurants}
        />

        <RestaurantSection
          title="Restaurants with online food delivery in Noida"
          restaurants={restaurants}
        />
      </div>
    </>
  );
}

export default Home;