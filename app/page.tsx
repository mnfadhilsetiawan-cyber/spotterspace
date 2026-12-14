const photos = [
  {
    title: "Singapore Airlines A350",
    category: "AIRCRAFT",
    author: "AviationLens",
    location: "Singapore Changi Airport",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000"
  },
  {
    title: "The Beauty of Railways",
    category: "RAILWAY",
    author: "RailwayWorld",
    location: "Europe",
    image:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1000"
  },
  {
    title: "Urban Automotive",
    category: "AUTOMOTIVE",
    author: "CarSpotter",
    location: "Tokyo, Japan",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
  },
  {
    title: "Into the Blue",
    category: "MARITIME",
    author: "OceanFrames",
    location: "Open Sea",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
  }
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">S</span>
          SPOTTERSPACE
        </a>

        <div className="nav-links">
          <a href="#" className="active">Discover</a>
          <a href="#categories">Categories</a>
          <a href="#community">Community</a>
        </div>

        <div className="nav-actions">
          <a href="#" className="login">Log in</a>
          <a href="#" className="signup">Join community ↗</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            ✦ THE GLOBAL SPOTTING COMMUNITY
          </span>

          <h1>
            See the world.
            <br />
            <span>Capture the moment.</span>
          </h1>

          <p>
            A place for spotters around the world to share
            extraordinary moments, discover new perspectives,
            and connect through photography.
          </p>

          <div className="hero-buttons">
            <a href="#gallery" className="primary-btn">
              Explore photographs ↗
            </a>
            <a href="#categories" className="secondary-btn">
              Discover categories
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>PHOTOGRAPHY WITHOUT BORDERS</span>
          <span>EST. 2026 · GLOBAL COMMUNITY</span>
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE COMMUNITY GALLERY</span>
            <h2>Recently spotted<span>.</span></h2>
            <p>Discover moments captured by spotters worldwide.</p>
          </div>

          <a href="#gallery" className="view-all">
            Explore gallery ↗
          </a>
        </div>

        <div className="photo-grid">
          {photos.map((photo, index) => (
            <article className="photo-card" key={photo.title}>
              <div
                className="photo-image"
                style={{ backgroundImage: `url("${photo.image}")` }}
              >
                <span className="photo-category">
                  {photo.category}
                </span>
                <span className="photo-number">
                  0{index + 1}
                </span>
              </div>

              <div className="photo-info">
                <div>
                  <h3>{photo.title}</h3>
                  <p>{photo.location}</p>
                </div>
                <span className="author">@{photo.author}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="community-section" id="community">
        <span className="eyebrow">YOUR WORLD. YOUR PERSPECTIVE.</span>
        <h2>Every spot has a story.</h2>
        <p>
          Join a global community of photographers and spotters.
          Share your discoveries with the world.
        </p>
        <a href="#" className="primary-btn">
          Become a spotter ↗
        </a>
      </section>

      <footer>
        <a href="#" className="brand">
          <span className="brand-icon">S</span>
          SPOTTERSPACE
        </a>
        <span>© 2026 SpotterSpace. Made for spotters worldwide.</span>
      </footer>
    </main>
  );
}
