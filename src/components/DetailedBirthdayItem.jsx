// components/DetailedBirthdayItem.jsx
import React from "react";

const DetailedBirthdayItem = ({ person, countdown }) => {
  const { name, image, birthday } = person;

  const [year, month, day] = birthday.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  const monthDay = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  const styles = {
    card: {
      display: "flex",
      gap: "1rem",
      background: "#f5f5f5",
      padding: "1rem",
      borderRadius: "10px",
      marginBottom: "10px",
      alignItems: "center",
    },
    img: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      objectFit: "cover",
    },
    name: {
      margin: "0 0 5px 0",
      fontSize: "18px",
      color: "#333",
    },
    date: {
      margin: "0",
      color: "#666",
      fontSize: "14px",
    },
    countdown: {
      margin: "5px 0 0 0",
      color: "#888",
      fontSize: "13px",
    },
  };

  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.img} />
      <div>
        <h3 style={styles.name}>{name}</h3>
        <p style={styles.date}>🎂 {monthDay}</p>
        <p style={styles.countdown}>
          ⏰ {countdown.days} days, {countdown.hours} hours,{" "}
          {countdown.minutes} minutes
        </p>
      </div>
    </div>
  );
};

export default DetailedBirthdayItem;