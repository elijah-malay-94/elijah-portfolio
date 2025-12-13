import React, { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);

    const response = await fetch("https://formspree.io/f/meoykvgg", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setSubmitted(true);
      form.reset();

      setTimeout(() => setSubmitted(false), 4000);
    } else {
      alert("Message failed. Check your Formspree form ID.");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <p>If you have a project in mind or just want to say hello, feel free to reach out.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />
        </div>

        <div className="form-group">
          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />
        </div>

        <div className="form-group">
          <label>Your Message</label>
          <textarea name="message" placeholder="Write your message..." rows="5" required></textarea>
        </div>

        <button type="submit" className="contact-btn">Send Message</button>

        {submitted && <p className="success-message">Message delivered successfully ✔️</p>}
      </form>
    </section>
  );
}
