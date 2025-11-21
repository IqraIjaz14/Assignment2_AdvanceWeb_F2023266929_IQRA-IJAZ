import React from "react";
import { FaPlane, FaHotel, FaMapMarkedAlt, FaUmbrellaBeach } from "react-icons/fa";

const features = [
  {
    icon: <FaPlane className="icon" />,
    title: "Fast Booking",
    description: "Book your travels quickly and securely with our easy-to-use system.",
  },
  {
    icon: <FaHotel className="icon" />,
    title: "Best Hotels",
    description: "Stay at top-rated hotels handpicked for comfort and convenience.",
  },
  {
    icon: <FaMapMarkedAlt className="icon" />,
    title: "Guided Tours",
    description: "Enjoy guided tours with expert local guides at every destination.",
  },
  {
    icon: <FaUmbrellaBeach className="icon" />,
    title: "Beach Holidays",
    description: "Relax on pristine beaches and enjoy unforgettable holidays.",
  },
];

const Features = () => {
  return (
    <section className="container features-grid">
      {features.map((feature, idx) => (
        <div key={idx} className="feature-card">
          {feature.icon}
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </section>
  );
};

export default Features;




