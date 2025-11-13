import { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    return () => {
      console.log("current count:", counter);
    };
  }, [counter]);

  return (
    <div className="App">
      <button onClick={() => setCounter((prevCount) => prevCount - 1)} disabled={counter === 0}>-</button>
      <button>{counter}</button>
      <button onClick={() => setCounter((nextCount) => nextCount + 1)} disabled={counter === 10}>+</button>
    </div>
  );
}

export default App;
