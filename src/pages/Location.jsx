function Location() {
  return (
    <div className="page">
      <div className="location-header">
        <h1>Find Us</h1>
      </div>

      <div className="location-content">
        <div className="location-info">
          <h2>Address</h2>
          <p>123 Harbor Lane</p>
          <p>Salisbury, NC 28144</p>
          <p className="phone">(704) 555-2847</p>

          <h2>Hours of Operation</h2>

          <div>
            <div className="hours-row">
              <span className="day">Monday – Thursday</span>
              <span className="time">11:00 AM – 9:00 PM</span>
            </div>

            <div className="hours-row">
              <span className="day">Friday</span>
              <span className="time">11:00 AM – 10:00 PM</span>
            </div>

            <div className="hours-row">
              <span className="day">Saturday</span>
              <span className="time">11:00 AM – 10:00 PM</span>
            </div>

            <div className="hours-row">
              <span className="day">Sunday</span>
              <span className="time">12:00 PM – 8:00 PM</span>
            </div>
          </div>

          <h2>Getting Here</h2>
          <p>
            Coastal Crave is conveniently located near downtown Salisbury with
            free parking available for guests. We are just minutes from local
            shops, campus, and community attractions.
          </p>
        </div>

        <div className="map-container">
          <div className="map-placeholder">
            <p>
              📍 Coastal Crave Location
              <br />
              <small>Salisbury, North Carolina</small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Location;
