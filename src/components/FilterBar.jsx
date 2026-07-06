function FilterBar({
  city,
  setCity,
  sort,
  setSort,
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        margin: "20px",
        flexWrap: "wrap",
      }}
    >
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="">All Cities</option>
        <option value="Ahmedabad">Ahmedabad</option>
        <option value="Bengaluru">Bengaluru</option>
        <option value="Chennai">Chennai</option>
        <option value="Delhi">Delhi</option>
        <option value="Goa">Goa</option>
        <option value="Gurgaon">Gurgaon</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Jaipur">Jaipur</option>
        <option value="Kolkata">Kolkata</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Noida">Noida</option>
        <option value="Pune">Pune</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="priceLow">
          Price: Low → High
        </option>
        <option value="priceHigh">
          Price: High → Low
        </option>
        <option value="ratingHigh">
          Rating: High → Low
        </option>
        <option value="ratingLow">
          Rating: Low → High
        </option>
      </select>
    </div>
  );
}

export default FilterBar;