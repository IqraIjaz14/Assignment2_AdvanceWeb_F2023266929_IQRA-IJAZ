import React, { useEffect, useState } from "react";

const stats = [
  { title: "Destinations", number: 120 },
  { title: "Happy Travelers", number: 5000 },
  { title: "Tours Completed", number: 350 },
  { title: "Awards Won", number: 15 },
];

const CountCard = ({ title, number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = number;
    const duration = 2000;
    const increment = end / (duration / 50);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 50);

    return () => clearInterval(counter);
  }, [number]);

  return (
    <div className="count-card">
      <h3>{count}</h3>
      <p>{title}</p>
    </div>
  );
};

const Counts = () => {
  return (
    <section className="container counts-grid">
      {stats.map((stat, idx) => (
        <CountCard key={idx} title={stat.title} number={stat.number} />
      ))}
    </section>
  );
};

export default Counts;




