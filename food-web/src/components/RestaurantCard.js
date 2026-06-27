function RestaurantCard({ restaurant }) {
  const info = restaurant.info;

  return (
    <div
      style={{
        width: "250px",
        border: "2px solid red",
        margin: "10px",
        display: "inline-block"
      }}
    >
      <img
        src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.cloudinaryImageId}`}
        alt={info.name}
        style={{
          width: "250px",
          height: "180px",
          objectFit: "cover"
        }}
      />

      <h3>{info.name}</h3>
    </div>
  );
}

export default RestaurantCard;