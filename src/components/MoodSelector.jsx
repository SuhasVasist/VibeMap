const moods = [
  { id: "work", label: "☕ Work" },
  { id: "date", label: "❤️ Date" },
  { id: "quick_bite", label: "🍔 Quick Bite" },
  { id: "budget", label: "💸 Budget" },
  { id: "hangout", label: "🎉 Hangout" }
];

function MoodSelector({ selectedMood, onSelectMood }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Select your mood</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => onSelectMood(mood.id)}
            style={{
              padding: "10px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              backgroundColor:
                selectedMood === mood.id ? "#000" : "#eee",
              color:
                selectedMood === mood.id ? "#fff" : "#000"
            }}
          >
            {mood.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;

