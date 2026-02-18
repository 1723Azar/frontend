import { Carousel } from "react-bootstrap";

function Services() {

  const services = [

    {
      title: "Import Logistics",
      image: "https://images.unsplash.com/photo-1504615755583-2916b52192a3",
      description: "We manage international import operations with secure and timely delivery.",
      rating: 5,
      feedback: "Excellent service and fast clearance process."
    },

    {
      title: "Export Management",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d",
      description: "Complete export documentation and shipping support worldwide.",
      rating: 4,
      feedback: "Very professional team and reliable support."
    },

    {
      title: "Custom Clearance",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7",
      description: "Quick customs clearance and regulatory compliance assistance.",
      rating: 5,
      feedback: "Saved us a lot of time and paperwork."
    }

  ];


  const renderStars = (count) => {
    return "⭐".repeat(count);
  };


  return (

    <div>

      {/* ================= SLIDER ================= */}

      <div className="service-wrapper">

        <h2 className="text-center mb-4">Our Services</h2>

        <Carousel interval={3000} pause={false} fade>

          {services.map((service, index) => (

            <Carousel.Item key={index}>

              <img
                src={service.image}
                alt={service.title}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />

              <Carousel.Caption className="service-caption">

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <p className="rating">
                  Rating: {renderStars(service.rating)}
                </p>

                <p className="feedback">
                  "{service.feedback}"
                </p>

              </Carousel.Caption>

            </Carousel.Item>

          ))}

        </Carousel>

      </div>


      {/* ================= SERVICE LIST ================= */}

      <div className="container mt-5">

        <h3 className="mb-4 text-center">What We Offer</h3>


        <div className="row text-center">

          <div className="col-md-4 mb-4">

            <h5>🚢 Import Services</h5>

            <p>
              International sourcing, documentation,
              customs clearance, and delivery.
            </p>

          </div>


          <div className="col-md-4 mb-4">

            <h5>📦 Export Solutions</h5>

            <p>
              Export planning, packaging,
              shipping coordination, and compliance.
            </p>

          </div>


          <div className="col-md-4 mb-4">

            <h5>📝 Documentation</h5>

            <p>
              Invoice preparation, licenses,
              certificates, and regulatory filings.
            </p>

          </div>


          <div className="col-md-4 mb-4">

            <h5>⚙ Supply Chain</h5>

            <p>
              End-to-end logistics management
              and supply optimization.
            </p>

          </div>


          <div className="col-md-4 mb-4">

            <h5>🌍 Global Consulting</h5>

            <p>
              Market research, trade advisory,
              and international expansion support.
            </p>

          </div>


          <div className="col-md-4 mb-4">

            <h5>📞 Customer Support</h5>

            <p>
              24/7 assistance, shipment tracking,
              and query resolution.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Services;
