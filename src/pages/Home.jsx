import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import HotelCard from "../components/HotelCard";
import Pagination from "../components/Pagination";
import API from "../services/api";

const HOTELS_PER_PAGE = 10;

function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchHotels();
  }, []);

  // Reset back to page 1 whenever the filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, city, sort]);

  const fetchHotels = async () => {
    try {
      const response = await API.get("/hotels/");
      setHotels(response.data.data);
    } catch (error) {
      console.error("Error fetching hotels:", error);
    } finally {
      setLoading(false);
    }
  };

  let filteredHotels = hotels.filter((hotel) => {
    const matchSearch =
      hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.location.toLowerCase().includes(search.toLowerCase());

    const matchCity =
      city === "" || hotel.location === city;

    return matchSearch && matchCity;
  });

  switch (sort) {
    case "priceLow":
      filteredHotels.sort((a, b) => Number(a.price) - Number(b.price));
      break;

    case "priceHigh":
      filteredHotels.sort((a, b) => Number(b.price) - Number(a.price));
      break;

    case "ratingHigh":
      filteredHotels.sort((a, b) => b.rating - a.rating);
      break;

    case "ratingLow":
      filteredHotels.sort((a, b) => a.rating - b.rating);
      break;

    default:
      break;
  }

  const totalPages = Math.ceil(filteredHotels.length / HOTELS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * HOTELS_PER_PAGE;
  const paginatedHotels = filteredHotels.slice(
    startIndex,
    startIndex + HOTELS_PER_PAGE
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <Hero />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <FilterBar
        city={city}
        setCity={setCity}
        sort={sort}
        setSort={setSort}
      />

      {!loading && (
        <p className="results-info">
          {filteredHotels.length} hotel{filteredHotels.length !== 1 ? "s" : ""} found
        </p>
      )}

      <div className="hotel-container">
        {loading ? (
          <h2 style={{ textAlign: "center" }}>
            Loading Hotels...
          </h2>
        ) : paginatedHotels.length === 0 ? (
          <h2 style={{ textAlign: "center" }}>
            No hotels match your search.
          </h2>
        ) : (
          paginatedHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />
          ))
        )}
      </div>

      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </>
  );
}

export default Home;
