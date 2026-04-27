import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Coastal Crave</h1>
        <p className="tagline">Fresh from the coast to your table.</p>

        <Link to="/menu" className="cta-button">
          View Our Menu
        </Link>
      </section>

      <section className="welcome-section">
        <div className="welcome-text">
          <h2>Welcome</h2>

          <p>
            At Coastal Crave, we bring the flavors of the ocean to Salisbury
            with fresh seafood, bold coastal flavors, and a relaxing
            beach-inspired atmosphere.
          </p>

          <p style={{ marginTop: "1rem" }}>
            Whether you're stopping in for a quick lunch, dinner with family, or
            a night out with friends, every meal is made fresh and served with
            friendly hospitality. Our goal is to make every visit feel like a
            mini vacation by the sea.
          </p>
        </div>

        <div className="welcome-image">
         <img
    src="/paul-einerhand-eysa6RORvl0-unsplash.jpg"
    alt="Fresh seafood"
  />
        </div>
      </section>

      <section>
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🍽️</div>
            <h3>Fresh Ingredients</h3>
            <p>
              We use quality seafood, crisp vegetables, and bold flavors in
              every dish.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌴</div>
            <h3>Coastal Vibes</h3>
            <p>
              Relax in our beach-inspired atmosphere designed to feel bright,
              modern, and welcoming.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Service</h3>
            <p>
              Enjoy quick, friendly service whether you're dining in or grabbing
              food to go.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;