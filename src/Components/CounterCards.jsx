import React, { useEffect, useRef, useState } from "react";
import {
  FaHeartbeat,
  FaStethoscope,
  FaUserMd,
  FaAward,
  FaAmbulance,
  FaHandHoldingHeart,
} from "react-icons/fa";
import "../Style/CounterCards.css";

const counterData = [
  {
    id: 1,
    number: 50000,
    suffix: "+",
    title: "Lives Saved",
    icon: <FaHeartbeat />,
    description: "Successfully treated heart patients",
  },
  {
    id: 2,
    number: 98,
    suffix: "%",
    title: "Success Rate",
    icon: <FaStethoscope />,
    description: "In cardiac procedures",
  },
  {
    id: 3,
    number: 30,
    suffix: "+",
    title: "Expert Cardiologists",
    icon: <FaUserMd />,
    description: "Highly experienced doctors",
  },
  {
    id: 4,
    number: 25,
    suffix: "+",
    title: "Years of Excellence",
    icon: <FaAward />,
    description: "Trusted heart care since 1999",
  },
  {
    id: 5,
    number: 100,
    suffix: "+",
    title: "ICU Beds",
    icon: <FaAmbulance />,
    description: "Advanced cardiac care units",
  },
  {
    id: 6,
    number: 15000,
    suffix: "+",
    title: "Successful Surgeries",
    icon: <FaHandHoldingHeart />,
    description: "Complex cardiac procedures",
  },
];

function CounterCard({ item, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startValue = 0;
    const endValue = item.number;
    const duration = 2000;
    const incrementTime = 20;
    const step = Math.ceil(endValue / (duration / incrementTime));

    const timer = setInterval(() => {
      startValue += step;

      if (startValue >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(startValue);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [start, item.number]);

  // Special formatting for percentage
  const formatValue = () => {
    if (item.suffix === "%") {
      return count.toLocaleString();
    }
    return count.toLocaleString();
  };

  return (
    <div className="counter-card">
      <div className="counter-icon">
        <div className="icon-pulse"></div>
        {item.icon}
      </div>
      <h2>
        {formatValue()}
        {item.suffix}
      </h2>
      <p>{item.title}</p>
      <span className="counter-description">{item.description}</span>
    </div>
  );
}

function CounterCards() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const currentRef = sectionRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.unobserve(currentRef);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(currentRef);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="counter-section" ref={sectionRef}>
      <div className="counter-header">
        <span className="counter-tag">
          <FaHeartbeat className="tag-heart" />
          Our Impact
        </span>
        <h2>Making Hearts Healthier Every Day</h2>
        <p>
          With state-of-the-art technology and compassionate care, we've been transforming 
          cardiac healthcare and saving countless lives.
        </p>
      </div>
      <div className="counter-container">
        {counterData.map((item) => (
          <CounterCard key={item.id} item={item} start={startCount} />
        ))}
      </div>
    </section>
  );
}

export default CounterCards;