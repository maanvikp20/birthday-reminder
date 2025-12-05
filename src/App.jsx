// App.jsx
import React from "react";
import { people } from "./data";
import TodayBirthdays from "./components/TodayBirthdays";
import MonthBirthdays from "./components/MonthBirthdays";
import BirthdayList from "./components/BirthdayList";

const App = () => {
  const styles = {
    container: {
      maxWidth: "600px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#ffffff",
    },
    mainTitle: {
      textAlign: "center",
      color: "#333",
      marginBottom: "30px",
      fontSize: "32px",
    },
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.mainTitle}>🎉 Birthday Reminder</h1>
      <TodayBirthdays people={people} />
      <MonthBirthdays people={people} />
      <BirthdayList people={people} />
    </main>
  );
};

export default App;