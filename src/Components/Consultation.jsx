import "./Consultation.css";
import { useState } from "react";

function Consultation() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    projectDescription: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/consultations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Consultation Request Sent Successfully!");

        setFormData({
          fullName: "",
          email: "",
          phone: "",
          service: "",
          projectDescription: "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <section className="consultation">
      <div className="consultation-container">
        <h1>Book a Free Consultation</h1>
        <p>
          Let's discuss your project and find the best solution for your
          business.
        </p>

        <form className="consultation-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Select Service</option>
            <option>Web Design</option>
            <option>Web Development</option>
            <option>UI/UX Design</option>
            <option>SEO Optimization</option>
          </select>

          <textarea
            name="projectDescription"
            value={formData.projectDescription}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            rows="6"
          ></textarea>

          <button type="submit">Schedule Consultation</button>
        </form>
      </div>
    </section>
  );
}

export default Consultation;
