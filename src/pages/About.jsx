function About() {
  return (
    <div className="page">
      <div className="about-header">
        <h1>About Coastal Crave</h1>
        <p className="subtitle">
          Fresh seafood, coastal flavors, and a relaxing beachside atmosphere.
        </p>
        <div className="about-image">
  <img
    src="/farzad-mohsenvand-M-HX9QpEq6U-unsplash.jpg"
    alt="Coastal dining atmosphere"
  />
</div>
      </div>

      <div className="about-story">
        <p>
          Coastal Crave was inspired by the simple joy of eating fresh seafood
          near the ocean with friends and family. After years of visiting beach
          towns along the Carolina coast, our founder wanted to bring that same
          experience inland to Salisbury.
        </p>

        <p>
          What started as a small idea quickly became a favorite local spot.
          Guests fell in love with our fresh ingredients, flavorful menu, and
          friendly service. From crispy fish tacos to lobster rolls, every dish
          is made to bring coastal flavor to every table.
        </p>

        <p>
          Our mission is to create a place where everyone feels welcome, relaxed,
          and satisfied. Whether you stop in for a quick lunch or a family
          dinner, Coastal Crave wants every visit to feel like a mini vacation.
        </p>
      </div>

      <div className="about-divider"></div>

      <div className="team-section">
        <h2>Meet the Team</h2>

        <div className="team-grid">
          <div className="team-card">
            <div className="team-avatar">👨‍🍳</div>
            <h3>Chef Maria Santos</h3>
            <p className="role">Executive Chef</p>
            <p>
              Chef Maria creates our signature seafood dishes using fresh
              ingredients and bold coastal flavors.
            </p>
          </div>

          <div className="team-card">
            <div className="team-avatar">👩‍💼</div>
            <h3>Jordan Lee</h3>
            <p className="role">General Manager</p>
            <p>
              Jordan keeps the restaurant running smoothly and ensures every
              guest receives outstanding service.
            </p>
          </div>

          <div className="team-card">
            <div className="team-avatar">🌊</div>
            <h3>Gabriella Moll</h3>
            <p className="role">Founder & Owner</p>
            <p>
              Gabriella created Coastal Crave to bring beachside dining and
              fresh seafood to the Salisbury community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;