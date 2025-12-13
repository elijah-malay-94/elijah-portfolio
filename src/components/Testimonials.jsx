import React from "react";

import client1 from "../assets/client.jpg";
import client2 from "../assets/people.jpg";
import client3 from "../assets/women.jpg";

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section">
      <h2>Testimonials</h2>
      <p>Happy clients sharing their experiences and satisfaction with my work.</p>

      <div className="testimonials-grid">

        {/* Card 1 */}
        <div className="testimonial-card">
          <img src={client1} alt="Sarah" className="testimonial-img" />
          <div className="testimonial-content">
            <h5>
              "Elijah delivered exceptional work. The final product exceeded our expectations."
            </h5>
            <h3>Sarah — Product Manager</h3>
          </div>
        </div>

        {/* Card 2 */}
        <div className="testimonial-card">
          <img src={client2} alt="Mark" className="testimonial-img" />
          <div className="testimonial-content">
            <h5>
              "Very professional and great communication. I highly recommend working with him."
            </h5>
            <h3>Mark — Tech Leader</h3>
          </div>
        </div>

        {/* Card 3 */}
        <div className="testimonial-card">
          <img src={client3} alt="Jessica" className="testimonial-img" />
          <div className="testimonial-content">
            <h5>
              "Amazing attention to detail! Elijah builds high-quality, clean UI."
            </h5>
            <h3>Jessica — UX Designer</h3>
          </div>
        </div>

      </div>
    </section>
  );
}
