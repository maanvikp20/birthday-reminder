// components/TodayBirthdays.jsx
import React from "react";
import SimpleBirthdayItem from "./SimpleBirthdayItem";

const TodayBirthdays = ({ people }) => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  const todaysBirthdays = people.filter((p) => {
    const d = new Date(p.birthday);
    return d.getMonth() + 1 === month && d.getDate() === day;
  });

  const styles = {
    section: { marginBottom: "30px" },
    sectionTitle: { color: "#444", marginBottom: "15px", fontSize: "24px" },
    emptyMessage: { color: "#999", fontStyle: "italic" },
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>🎂 Birthdays Today</h2>
      {todaysBirthdays.length ? (
        todaysBirthdays.map((person) => (
          <SimpleBirthdayItem key={person.id} person={person} />
        ))
      ) : (
        <p style={styles.emptyMessage}>No birthdays today.</p>
      )}
    </section>
  );
};

export default TodayBirthdays;