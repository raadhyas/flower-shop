
import React from "react";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          Bloom<span>.</span>
        </div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#flowers">Flowers</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#flowers" className="nav-button">
          Shop Now
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-subtitle">
            BEAUTY BLOOMS HERE
          </p>

          <h1>
            Flowers Make
            <br />
            Life <span>Beautiful.</span>
          </h1>

          <p className="hero-description">
            Bring happiness to every moment with our
            beautiful collection of fresh and handpicked
            flowers.
          </p>

          <a href="#flowers" className="primary-button">
            Explore Flowers
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
            alt="Beautiful pink flower bouquet"
          />
        </div>
      </section>

      {/* Featured Flowers */}
      <section className="flowers-section" id="flowers">
        <p className="section-subtitle">OUR COLLECTION</p>
        <h2>Featured Flowers</h2>

        <div className="flower-grid">
          {[
            {
              name: "Pink Roses",
              price: "$25",
              image:
                "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=500",
            },
            {
              name: "White Tulips",
              price: "$30",
              image:
                "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500",
            },
            {
              name: "Spring Bouquet",
              price: "$35",
              image:
                "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=500",
            },
          ].map((flower, index) => (
            <div className="flower-card" key={index}>
              <img src={flower.image} alt={flower.name} />

              <div className="flower-info">
                <h3>{flower.name}</h3>
                <p>{flower.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800"
            alt="Fresh flowers arranged beautifully"
          />
        </div>

        <div className="about-content">
          <p className="section-subtitle">ABOUT BLOOM</p>
          <h2>Making Every Moment Special</h2>

          <p>
            At Bloom, we believe flowers have the power
            to express emotions and create unforgettable
            memories. Every bouquet is carefully arranged
            with love and creativity.
          </p>

          <a href="#contact" className="primary-button">
            Know More
          </a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <p className="section-subtitle">WHY BLOOM</p>
        <h2>Why Choose Us?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <span>🌸</span>
            <h3>Fresh Flowers</h3>
            <p>Beautiful, fresh flowers selected every day.</p>
          </div>

          <div className="feature-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>Get your favourite flowers delivered on time.</p>
          </div>

          <div className="feature-card">
            <span>💗</span>
            <h3>Made With Love</h3>
            <p>Every bouquet is designed with special care.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <p className="section-subtitle">GET IN TOUCH</p>
        <h2>Let's Make Someone Smile!</h2>

        <p>
          Have a special occasion coming up? We'd love
          to help you find the perfect flowers.
        </p>

        <a
          href="mailto:hello@bloomflowers.com"
          className="primary-button"
        >
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>Bloom<span>.</span></h2>
        <p>Bringing beauty and happiness through flowers.</p>
        <p>© 2026 Bloom Flower Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
