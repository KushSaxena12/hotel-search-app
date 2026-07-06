import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function extractHotel(data) {
  if (!data) return null;
  if (Array.isArray(data)) return data[0] || null;
  return data;
}

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchHotel = async () => {
      setLoading(true);
      setError(false);

      try {
        // Try fetching the single hotel directly by id
        const response = await API.get(`/hotels/${id}/`);
        const found = extractHotel(response.data.data ?? response.data);

        if (isMounted && found) {
          setHotel(found);
          setActivePhoto(found.thumbnail);
          setLoading(false);
          return;
        }
        throw new Error("Hotel not found in direct response");
      } catch (err) {
        // Fallback: fetch the full list and find the hotel locally
        try {
          const listResponse = await API.get("/hotels/");
          const match = listResponse.data.data.find(
            (h) => String(h.id) === String(id)
          );

          if (isMounted) {
            if (match) {
              setHotel(match);
              setActivePhoto(match.thumbnail);
            } else {
              setError(true);
            }
          }
        } catch (fallbackErr) {
          console.error("Error fetching hotel:", fallbackErr);
          if (isMounted) setError(true);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchHotel();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="details-loading">Loading hotel details...</div>
      </>
    );
  }

  if (error || !hotel) {
    return (
      <>
        <Navbar />
        <div className="details-error">
          <p>We couldn't find that hotel.</p>
          <Link to="/" className="back-link">
            ← Back to all hotels
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="details-page">
        <Link to="/" className="back-link">
          ← Back to all hotels
        </Link>

        <img
          src={activePhoto || hotel.thumbnail}
          alt={hotel.name}
          className="details-hero"
        />

        <div className="details-header">
          <h1>{hotel.name}</h1>
          <span className="details-price">₹ {hotel.price} / night</span>
        </div>

        <div className="details-meta">
          <span>📍 {hotel.location}</span>
          <span>⭐ {hotel.rating} / 5</span>
        </div>

        <p className="details-description">{hotel.description}</p>

        {Array.isArray(hotel.photos) && hotel.photos.length > 0 && (
          <div className="details-gallery">
            {hotel.photos.map((photo, idx) => (
              <img
                key={idx}
                src={photo}
                alt={`${hotel.name} ${idx + 1}`}
                onClick={() => setActivePhoto(photo)}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default HotelDetails;
