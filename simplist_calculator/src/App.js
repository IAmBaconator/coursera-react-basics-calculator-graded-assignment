import { useState, useRef } from 'react';
import './App.css';

import Alert from './Alert';

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    setResult((result) => result + Number(inputRef.current.value));
  };

  function minus(e) {
    e.preventDefault();
    setResult((result) => result - Number(inputRef.current.value));
  };

  function times(e) {
    e.preventDefault();
    setResult((result) => result * Number(inputRef.current.value));
  };

  function divide(e) {
    e.preventDefault();
    setResult((result) => result / Number(inputRef.current.value));
  };

  function resetInput(e) {
    e.preventDefault();
    e.inputRef.current.value.resetInput();
  };

  function resetResult(e) {
    
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Simplest Working Calculator</h1>
      </header>
      <form>
        <p ref={resetResult}>
          {/* Value of the current total */}
          {result}
        </p>

        <input
          pattern='[0-9]'
          ref={inputRef}
          type='number'
          placeholder='Type a Number'
        />
      {/* {<Alert alert={alert} />} */}
        <button onClick={plus}>add</button>
        <button onClick={minus}>subtract</button>
        <button onClick={times}>multiply</button>
        <button onClick={divide}>divide</button>
        <button onClick={resetInput}>reset input</button>
        <button onClick={resetResult}>reset result</button>
      </form>
    </div>
  );
}

export default App;
