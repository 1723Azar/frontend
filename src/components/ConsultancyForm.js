import { useState } from "react";
import axios from "axios";

function ConsultancyForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = (e) => {

    e.preventDefault();

    axios.post("http://127.0.0.1:8000/api/consultancy/", form)
      .then(() => {
        alert("Form Submitted");
        setForm({ name:"", email:"", phone:"", message:"" });
      })
      .catch(() => alert("Error"));
  };


  // ✅ RETURN MUST BE INSIDE FUNCTION
  return (

    <div className="card p-4 shadow-sm">

      <h4 className="mb-3">Free Consultancy</h4>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control mb-3"
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button className="btn btn-dark w-100">
          Submit Request
        </button>

      </form>

    </div>
  );
}

export default ConsultancyForm;
