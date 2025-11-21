import React from "react";

const destinations = [
  {
    title: "Paris",
    description: "Explore the city of lights and love.",
    image: "/img/paris.jpg",
  },
  {
    title: "Maldives",
    description: "Relax in pristine beaches and turquoise waters.",
    image: "/img/maldives.jpg",
  },
  {
    title: "Japan",
    description: "Experience the blend of tradition and modernity.",
    image: "/img/japan.jpg",
  },
  {
    title: "New York",
    description: "Discover the city that never sleeps.",
    image: "/img/newyork.jpg",
  },
];

const Showcase = () => {
  return (
    <section className="container">
      <h2 className="text-center" style={{ marginBottom: "30px", fontSize: "2rem", color: "#1e3a8a" }}>
        Discover Destinations
      </h2>
      <div className="showcase-grid">
        {destinations.map((dest, index) => (
          <div key={index} className="card">
            <img
              src={dest.image}
              alt={dest.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div className="card-overlay">
              <h3>{dest.title}</h3>
              <p>{dest.description}</p>
              <button className="btn">Explore</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Showcase;





