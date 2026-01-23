import { useState, useRef } from 'react';
import './App.css';

import Alert from './Alert';

function App() {

  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);
  const [alert, setAlert] = useState(false);

  function plus(e) {
    e.preventDefault();
    nullValidate();
    setResult((result) => result + Number(inputRef.current.value));
  };

  function minus(e) {
    e.preventDefault();
    nullValidate();
    setResult((result) => result - Number(inputRef.current.value));
  };

  function times(e) {
    e.preventDefault();
    nullValidate();
    setResult((result) => result * Number(inputRef.current.value));
  };

  function divide(e) {
    e.preventDefault();
    nullValidate();
    setResult((result) => result / Number(inputRef.current.value));
  };

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = null;
  };

  function resetResult(e) {
    e.preventDefault();
    resultRef.current.innerText = 0;
  };

  function nullValidate () {
    if (inputRef.current.value === '') {
      setAlert(true);
    } else {
      setAlert(false);
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Simplest Working Calculator</h1>
      </header>
      <form>
        <p ref={resultRef}>
          {/* Value of the current total */}
          {result}
        </p>
        <div>
          <Alert alert={alert} />
        </div>
        <div>
          <input
            pattern='[0-9]'
            min='0'
            ref={inputRef}
            type='number'
            placeholder='Type a Number'
          />
        </div>
        <div>
          <button onClick={plus}>add</button>
          <button onClick={minus}>subtract</button>
          <button onClick={times}>multiply</button>
          <button onClick={divide}>divide</button>
          <button onClick={resetInput}>reset input</button>
          <button onClick={resetResult}>reset result</button>
        </div>
      </form>
    </div>
  );
}

export default App;
