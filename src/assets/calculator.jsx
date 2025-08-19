import React, { useState } from 'react';
import './cal.css';

const Calculator = () => {
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    if (value === 'AC') {
      setInput('');
    } else if (value === 'back') {
      setInput((prev) => prev.slice(0, -1));
    } else if (value === '=') {
      try {
        const result = eval(input.replace('x', '*'));
        setInput(result.toString());
      } catch (error) {
        setInput('Error');
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  return (
    <>
      <h1>Simple Calculator</h1>
      <div className="total">
        <input type="text" className="text" value={input} placeholder="Calculator"/>

        <div className="row1">
          <button onClick={() => handleClick('AC')}>AC</button>
          <button onClick={() => handleClick('%')}>%</button>
          <button onClick={() => handleClick('back')}>X</button>
          <button onClick={() => handleClick('/')}>/</button>
        </div>

        <div className="row2">
          <button onClick={() => handleClick('7')}>7</button>
          <button onClick={() => handleClick('8')}>8</button>
          <button onClick={() => handleClick('9')}>9</button>
          <button onClick={() => handleClick('*')}>x</button>
        </div>

        <div className="row3">
          <button onClick={() => handleClick('4')}>4</button>
          <button onClick={() => handleClick('5')}>5</button>
          <button onClick={() => handleClick('6')}>6</button>
          <button onClick={() => handleClick('-')}>-</button>
        </div>

        <div className="row4">
          <button onClick={() => handleClick('1')}>1</button>
          <button onClick={() => handleClick('2')}>2</button>
          <button onClick={() => handleClick('3')}>3</button>
          <button onClick={() => handleClick('+')}>+</button>
        </div>

        <div className="row5">
          <button onClick={() => handleClick('00')}>00</button>
          <button onClick={() => handleClick('0')}>0</button>
          <button onClick={() => handleClick('.')}>.</button>
          <button onClick={() => handleClick('=')}>=</button>
        </div>
      </div>
    </>
  );
};

export default Calculator;
