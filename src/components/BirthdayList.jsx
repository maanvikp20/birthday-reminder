// components/BirthdayList.jsx
import React, { useState, useEffect } from "react";
import DetailedBirthdayItem from "./DetailedBirthdayItem";

const BirthdayList = ({ people }) => {
  const [countdowns, setCountdowns] = useState({});

  const calculateCountdown = (birthday) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const [year, month, day] = birthday.split("-").map(Number);
    let b = new Date(year, month - 1, day);

    const bMonth = b.getMonth();
    const bDay = b.getDate();

    let nextBirthday = new Date(today.getFullYear(), bMonth, bDay);
    if (nextBirthday < today)
      nextBirthday = new Date(today.getFullYear() + 1, bMonth, bDay);

    const diffMs = nextBirthday - now;

    return {
      days: Math.floor(diffMs / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      ),
      minutes: Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60)),
      nextBirthday,
    };
  };

  useEffect(() => {
    const update = () => {
      const updated = {};
      people.forEach(
        (p) => (updated[p.id] = calculateCountdown(p.birthday))
      );
      setCountdowns(updated);
    };

    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [people]);

  const sorted = [...people].sort((a, b) => {
    if (!countdowns[a.id] || !countdowns[b.id]) return 0;
    return (
      countdowns[a.id].nextBirthday - countdowns[b.id].nextBirthday
    );
  });

  const styles = {
    section: { marginBottom: "30px" },
    sectionTitle: {
      color: "#444",
      marginBottom: "15px",
      fontSize: "24px",
    },
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>📆 All Birthdays</h2>
      {sorted.map((person) => (
        <DetailedBirthdayItem
          key={person.id}
          person={person}
          countdown={
            countdowns[person.id] || {
              days: 0,
              hours: 0,
              minutes: 0,
            }
          }
        />
      ))}
    </section>
  );
};

export default BirthdayList;