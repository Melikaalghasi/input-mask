import { useState, useMemo, useEffect } from "react";
import cities from "./cities.json";

function normalize(str) {
  return str.replace(/\s+/g, "");
}

function getMatches(input, list) {
  if (!input) return [];
  return list
    .filter((city) =>
      normalize(city).startsWith(normalize(input))
    )
    .slice(0, 5);
}

function App() {
  const [value, setValue] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const matches = useMemo(() => getMatches(value, cities), [value]);

  function chooseCity(city) {
    setValue(city);
    setSelectedCity(city);
  }

  function confirmCity() {
    if (!selectedCity) return;

    setToast(`City "${selectedCity}" added ✔️`);


    setValue("");
    setSelectedCity(null);

    setTimeout(() => setToast(""), 3000);
  }

  return (
    <div className="container">
      <div className="input-wrapper">
        <button
          className="theme-toggle"
          onClick={() => setDark((d) => !d)}
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <input
          className="input"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setSelectedCity(null);
          }}
          placeholder="Search city..."
        />

        {matches.length > 0 && (
          <ul className="dropdown">
            {matches.map((city) => (
              <li key={city} onMouseDown={() => chooseCity(city)}>
                {city}
              </li>
            ))}
          </ul>
        )}

        <button
          className="confirm-btn"
          disabled={!selectedCity}
          onClick={confirmCity}
        >
          Confirm selection
        </button>

        {toast && <div className="toast">{toast}</div>}
      </div>
    </div>
  );
}

export default App;