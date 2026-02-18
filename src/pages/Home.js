import ServiceSlider from "../components/ServiceSlider";
import ConsultancyPopup from "../components/ConsultancyPopup";

function Home() {

  return (

    <div>

      {/* ================= HERO ================= */}

      <div className="hero-section">

        <h1>Blue Dot Import & Export</h1>

        <p>
          Your Trusted Partner for Global Trade & Logistics
        </p>

        <button className="btn btn-dark mt-3">
          Get Free Consultation
        </button>

      </div>

      {/* ================= BANNER IMAGE ================= */}

<div className="home-banner">

  <div className="banner-overlay">

    <h2>Global Trade Solutions</h2>

    <p>Connecting Businesses Worldwide</p>

  </div>

</div>



      {/* ================= WHY US ================= */}

      <div className="container mt-5 text-center">

        <h2 className="mb-4">Why Choose Blue Dot?</h2>

        <div className="row">

          <div className="col-md-4 mb-4">
            <h5>🌍 Global Network</h5>
            <p>Operations in 20+ countries worldwide</p>
          </div>

          <div className="col-md-4 mb-4">
            <h5>⚡ Fast Processing</h5>
            <p>Quick documentation and clearance</p>
          </div>

          <div className="col-md-4 mb-4">
            <h5>🔒 Secure Handling</h5>
            <p>Safe packaging and shipment tracking</p>
          </div>

        </div>

      </div>


      {/* ================= STATS ================= */}

      <div className="stats-section">

        <div className="stat-box">
          <h3>500+</h3>
          <p>Shipments</p>
        </div>

        <div className="stat-box">
          <h3>300+</h3>
          <p>Clients</p>
        </div>

        <div className="stat-box">
          <h3>20+</h3>
          <p>Countries</p>
        </div>

        <div className="stat-box">
          <h3>10+</h3>
          <p>Years</p>
        </div>

      </div>


      {/* ================= SERVICES ================= */}

      <ServiceSlider />


      {/* ================= CTA ================= */}

      <div className="cta-section">

        <h3>Ready to Expand Your Business?</h3>

        <p>Talk to our experts today</p>

        <button className="btn btn-outline-light">
          Contact Us
        </button>

      </div>


      {/* ================= POPUP ================= */}

      <ConsultancyPopup />

    </div>
  );
}

export default Home;
