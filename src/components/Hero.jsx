import "./../styles/hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>Find Your Perfect Hotel</h1>
          <p>
            Discover luxury hotels, budget stays and unforgettable experiences
            across India.
          </p>

          <button>Explore Hotels</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;