import React from "react";

import project1 from "../assets/ecommerces.png";
import project2 from "../assets/school-app.png"
import project3 from "../assets/medical.png";
import project4 from "../assets/construction.png";
import project5 from "../assets/malay-blog.png";
import project6 from "../assets/space.png";

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>Projects</h2>
      <p>
        Here are some of the projects I’ve worked on, showcasing my experience
        in design, frontend development, and real-world problem solving.
      </p>

      <div className="projects-grid">
        {/* Card 1 */}
        <div className="project-card">
          <img src={project1} alt="E-commerce Website" />
          <div className="project-card-content">
            <h3>E-commerce Platform</h3>
            <p>
              A modern e-commerce site with product filters, cart, and payment
              integration.
            </p>
            <a href="https://edmalay-ecommerce-website.netlify.app/"target="_blank" className="project-btn">View My Project</a>
          </div>
        </div>

        {/* Card 2 */}
        <div className="project-card">
          <img src={project2} alt="School Management" />
          <div className="project-card-content">
            <h3>School Management System</h3>
            <p>
              A complete school system for managing students, teachers,
              attendance, and exams.
            </p>
            <a href="https://malay-school-system.netlify.app/"target="_blank" className="project-btn">View My Project</a>
          </div>
        </div>

        {/* Card 3 */}
        <div className="project-card">
          <img src={project3} alt="Transport App" />
          <div className="project-card-content">
            <h3>Medical booking website</h3>
            <p>
             Delivering trusted healthcare services focused on prevention, diagnosis, and personalized treatment to improve patient wellbeing and long-term health outcomes.
            </p>
            <a href="https://malay-medical-website.netlify.app/"target="_blank" className="project-btn">View My Project</a>
          </div>
        </div>

        {/* Card 4 */}
        <div className="project-card">
          <img src={project4} alt="Web3 Dashboard" />
          <div className="project-card-content">
            <h3>Construction Website</h3>
            <p>
             Our construction website showcases professional building services, featured projects, and expert solutions, giving clients a clear and trusted way to learn about our work and connect with our team.
            </p>

            <a href="https://edm-construction-website.netlify.app/"target="_blank" className="project-btn">View My Project</a>
          </div>
        </div>

        {/* Card 5 */}
        <div className="project-card">
          <img src={project5} alt="Delivery App" />
          <div className="project-card-content">
            <h3>Blog Website</h3>
            <p>
             This blog website is a platform to share ideas, insights, and stories, allowing readers to explore topics, engage with content, and connect with the author.
            </p>
            <a href="https://malay-blog.netlify.app/"target="_blank" className="project-btn">View My Project</a>
          </div>
        </div>

        {/* Card 6 */}
        <div className="project-card">
          <img src={project6} alt="Travel Website" />
          <div className="project-card-content">
            <h3>Travel Booking Website</h3>
            <p>
              A travel booking website with destinations, pricing, and detailed
              trip information.
            </p>
            <a href="https://edmalay-space-app.netlify.app/"target="_blank" className="project-btn">View My Project</a>
          </div>
        </div>
      </div>
    </section>
  );
}
