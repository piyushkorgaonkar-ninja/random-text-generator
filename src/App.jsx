

import { useState, useCallback, useEffect } from 'react';
import './App.css';

function App() {
  const [length, setLength] = useState(12);
  const [randomString, setRandomString] = useState('');
  const [copied, setCopied] = useState(false);

  const generateString = useCallback(() => {
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    let result = '';

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(
        Math.random() * characters.length
      );

      result += characters[randomIndex];
    }

    setRandomString(result);
    setCopied(false);
  }, [length]);

  const copyString = async () => {
    await navigator.clipboard.writeText(randomString);
    setCopied(true);
  };

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="container">
      <h1>Random String Generator</h1>

      <label>String Length: {length}</label>

      <input
        type="range"
        min="4"
        max="50"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <div className="result">
        {randomString}
      </div>

      <button onClick={generateString}>
        Generate String
      </button>

      <button onClick={copyString}>
        {copied ? 'Copied!' : 'Copy String'}
      </button>
    </div>
  );
}

export default App;
