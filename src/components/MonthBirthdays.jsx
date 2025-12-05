// components/MonthBirthdays.jsx
import React from "react";
import SimpleBirthdayItem from "./SimpleBirthdayItem";

const MonthBirthdays = ({ people }) => {
  const month = new Date().getMonth() + 1;

  const birthdaysThisMonth = people.filter((p) => {
    const d = new Date(p.birthday);
    return d.getMonth() + 1 === month;
  });

  const styles = {
    section: { marginBottom: "30px" },
    sectionTitle: { color: "#444", marginBottom: "15px", fontSize: "24px" },
    emptyMessage: { color: "#999", fontStyle: "italic" },
  };

  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>📅 Birthdays This Month</h2>
      {birthdaysThisMonth.length ? (
        birthdaysThisMonth.map((person) => (
          <SimpleBirthdayItem key={person.id} person={person} />
        ))
      ) : (
        <p style={styles.emptyMessage}>No birthdays this month.</p>
      )}
    </section>
  );
};

export default MonthBirthdays;