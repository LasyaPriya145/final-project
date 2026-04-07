import React from "react";

const Home = () => {
  return (
    <div className="home-container">

      <div className="hero-section">
        <h1 className="title">🧠 Brain Tumor Detection</h1>
        <p className="subtitle">
          Intelligent MRI scan analysis system designed to detect and classify
          brain tumors with clarity and precision.
        </p>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <h3>⚡ Fast Analysis</h3>
          <p>Quick MRI scan processing with smooth performance.</p>
        </div>

        <div className="feature-card">
          <h3>🧠 Smart Detection</h3>
          <p>Classifies tumor types based on scan patterns.</p>
        </div>

        <div className="feature-card">
          <h3>📊 Clear Results</h3>
          <p>Displays tumor type and confidence in simple format.</p>
        </div>
      </div>

      <div className="about-section">
        <h2>🔬 About</h2>
        <p>
          This system helps in identifying brain tumors such as Glioma,
          Meningioma, and Pituitary tumors using MRI scans and presents
          results with confidence levels for better understanding.
        </p>
      </div>

    </div>
  );
};

export default Home;