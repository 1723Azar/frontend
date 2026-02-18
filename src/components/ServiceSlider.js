import { Carousel } from "react-bootstrap";

function ServiceSlider() {
  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4">Our Services</h3>

      <Carousel interval={2000} pause={false} controls={true} indicators={true}>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1504615755583-2916b52192a3"
            alt="Import"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h5>Import Logistics</h5>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
            alt="Export"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h5>Export Management</h5>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7"
            alt="Shipping"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h5>Custom Clearance</h5>
          </Carousel.Caption>
        </Carousel.Item>

      </Carousel>

    </div>
  );
}

export default ServiceSlider;
