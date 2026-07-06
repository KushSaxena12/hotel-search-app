import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="hotel-image"
      />

      <div className="hotel-content">
        <h2>{hotel.name}</h2>

        <p>📍 {hotel.location}</p>

        <p>⭐ {hotel.rating} / 5</p>

        <h3>₹ {hotel.price}</h3>

        <p>{hotel.description.substring(0, 120)}...</p>

        <Link to={`/hotel/${hotel.id}`}>
          <button>View Details</button>
        </Link>
      </div>
    </div>
  );
}

export default HotelCard;
