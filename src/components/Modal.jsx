import React, { useState } from "react";

const Modal = ({ title, text, closeModal }) => {
  const [successMessage, setSuccessMessage] = useState("");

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
      setSuccessMessage("Message delivered successfully!");
      form.reset();

      setTimeout(() => setSuccessMessage(""), 3000);
    } else {
      alert("Message failed. Check your Formspree form ID.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{title}</h3>
        <p>{text}</p>

        <form className="modal-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" required></textarea>

          <button type="submit" className="send-btn">Send Message</button>

          {successMessage && (
            <p className="success-message">{successMessage}</p>
          )}
        </form>

        <div className="modal-footer-socials">
          <a href="#" className="social-icon fb">📘</a>
          <a href="#" className="social-icon ln">💼</a>
          <a href="#" className="social-icon wa">💬</a>
        </div>

        <button className="close-btn" onClick={closeModal}>Close</button>
      </div>
    </div>
  );
};

export default Modal;
