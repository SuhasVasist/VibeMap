function MoodSelector({ onSelectMood }) {
  return (
    <div>
      <button onClick={() => onSelectMood("work")}>💼 Work</button>
      <button onClick={() => onSelectMood("date")}>❤️ Date</button>
      <button onClick={() => onSelectMood("quick_bite")}>🍔 Quick Bite</button>
      <button onClick={() => onSelectMood("budget")}>💸 Budget</button>
    </div>
  );
}

export default MoodSelector;

