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
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50583.13213807684!2d-80.01263929799781!3d32.81062638215784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88fe7a6edf620e4b%3A0x656908a89362d09a!2sEast%20Side%20Soul%20Food!5e0!3m2!1sen!2sus!4v1777301056798!5m2!1sen!2sus"
    width="100%"
    height="350"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
        </div>
      </div>
  
  );
}

export default Location;
