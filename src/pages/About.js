function About() {

  return (

    <div className="container mt-5">

      <h2 className="mb-4">About Blue Dot</h2>

      <p>
        Blue Dot is a leading import and export consultancy company
        providing global logistics and trade solutions.
      </p>

      <img
        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
        alt="Company"
        style={{ width: "100%", height: "350px", objectFit: "cover", marginBottom: "30px", borderRadius: "10px" }}
      />

      <h4>Our Achievements</h4>

      <ul>
        <li>✔ 500+ Successful International Shipments</li>
        <li>✔ Operations in 20+ Countries</li>
        <li>✔ 10+ Years of Industry Experience</li>
        <li>✔ 300+ Satisfied Global Clients</li>
      </ul>

      <h4 className="mt-4">Contact Details</h4>

      <p><strong>Email:</strong> info@bluedot.com</p>
      <p><strong>Phone:</strong> +91 98765 43210</p>
      <p><strong>Address:</strong> Chennai, India</p>

    </div>
  );
}

export default About;
