import React from "react";

const InstagramIcon: React.FC = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#E4405F"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="#1877F2"
    style={{ flexShrink: 0 }}
  >
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.514c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const socialRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginBottom: "12px",
};

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  fontWeight: 500,
};

const Blog: React.FC = () => {
  return (
    <section className="blog-page">
      <h2>Follow Us</h2>

      {/* Instagram */}
      <div style={socialRowStyle}>
        <InstagramIcon />
        <span>Instagram:</span>
        <a
          href="https://www.instagram.com/grandpyramidss?evlk=MTNvbWt5azM4cmVibA=="
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...linkStyle, color: "#E4405F" }}
        >
          @grandpyramids
        </a>
      </div>

      {/* Facebook */}
      <div style={socialRowStyle}>
        <FacebookIcon />
        <span>Facebook:</span>
        <a
          href="https://www.facebook.com/share/1B3FcBfRTN/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...linkStyle, color: "#1877F2" }}
        >
          Grand Pyramids
        </a>
      </div>

      <h3>Contact Us on WhatsApp</h3>
      <button
        className="whatsapp-btn"
        onClick={() => window.open("https://wa.me/201003020628", "_blank")}
      >
        Mr. Kenan (+201003020628)
      </button>
      <button
        className="whatsapp-btn"
        onClick={() => window.open("https://wa.me/201149245818", "_blank")}
      >
        Mr. Emad (+201149245818)
      </button>
    </section>
  );
};

export default Blog;