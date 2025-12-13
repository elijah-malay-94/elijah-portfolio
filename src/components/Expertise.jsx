import React, { useState } from "react";
import Modal from "./Modal";

const Expertise = () => {
  const [openModal, setOpenModal] = useState(null);

  const services = [
    {
      id: 1,
      icon: "💻",
      title: "Web Design",
      desc: "Creating beautiful and user-friendly UI layouts.",
      detailsTitle: "Web Design",
      detailsText:
        "I design modern, responsive, and accessible UI layouts that provide delightful user experiences.",
    },
    {
      id: 2,
      icon: "🧩",
      title: "Web Development",
      desc: "Building responsive and scalable websites.",
      detailsTitle: "Web Development",
      detailsText:
        "I build high-performance websites using React, JavaScript, and modern frontend technologies.",
    },
    {
      id: 3,
      icon: "🛠️",
      title: "Debugging",
      desc: "Finding and fixing issues to improve stability.",
      detailsTitle: "Debugging",
      detailsText:
        "I troubleshoot, analyze, and fix bugs to ensure smooth performance and user trust.",
    },
  ];

  return (
    <section className="expertise-section" id="expertise">
      <h2>My Expertise</h2>
      <h5>Provide Wide Range of Digital Services</h5>

      <div className="expertise-cards">
        {services.map((service) => (
          <div key={service.id} className="expertise-card">
            <div className="expertise-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>

            {/* This is the ONLY button — clicking it shows the MODAL */}
            <button onClick={() => setOpenModal(service)}>
              Read More
            </button>
          </div>
        ))}
      </div>

      {/* MODAL ONLY SHOWS WHEN A USER CLICKS A CARD BUTTON */}
      {openModal && (
        <Modal
          title={openModal.detailsTitle}
          text={openModal.detailsText}
          closeModal={() => setOpenModal(null)}
        />
      )}
    </section>
  );
};

export default Expertise;
