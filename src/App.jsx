import { useState } from 'react';
import './App.css';

function App() {
  const [dob, setDob] = useState('');
  const [age, setAge] = useState(null);
  const [dark, setDark] = useState(false);

  const calculateAge = () => {
    if (!dob) return;

    const birthDate = new Date(dob);
    const today = new Date();
    const diffTime = today - birthDate;

    if (diffTime < 0) {
      setAge({ error: 'Future date is invalid!' });
      return;
    }

    const diffDate = new Date(diffTime);
    const years = diffDate.getUTCFullYear() - 1970;
    const months = today.getMonth() - birthDate.getMonth() + (years * 12);
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    setAge({ years, months, days });
  };

  const clear = () => {
    setDob('');
    setAge(null);
  };

  return (
    <div className={`container ${dark ? 'dark' : ''}`}>
      <h1> Age ❤️Calculator</h1>
      <button className="toggle-btn" onClick={() => setDark(!dark)}>
        {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
      />

      <div className="buttons">
        <button onClick={calculateAge}>Calculate Age</button>
        <button onClick={clear}>Clear</button>
      </div>

      {age && (
        <div className="result">
          {age.error ? (
            <p>{age.error}</p>
          ) : (
            <>
              <p>Years: {age.years}</p>
              <p>Months: {age.months}</p>
              <p>Days: {age.days}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
