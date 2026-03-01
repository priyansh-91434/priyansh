import React from 'react'
import { useState } from 'react';
import { evaluate } from "mathjs"; // import math.js
import './modern.css'
function Modern() {
const[input,setInput]=useState("");
const addNum=(value) => {
setInput(input + value);
}
const clearNum = () => {
setInput("");
}
const calculateResult = () => {
try {
const result = evaluate(input); // safely calculatemath expression
setInput(result.toString()); // convert number →string for display
} catch (error) {
setInput("Error"); // show "Error" ifinvalid input
}
};
return (
<div className="calculator">
<input type="text" value={input} onChange={(e)=> setInput(e.target.value)}></input>
<div className="buttons">   
<button onClick={() => addNum("7")}>7</button>
<button onClick={() => addNum("8")}>8</button>
<button onClick={() => addNum("9")}>9</button>
<button onClick={() => addNum("/")}>/</button>
<br/>
<button onClick={() => addNum("4")}>4</button>
<button onClick={() => addNum("5")}>5</button>
<button onClick={() => addNum("6")}>6</button>
<button onClick={() => addNum("*")}>*</button>
<br/>
<button onClick={() => addNum("1")}>1</button>
<button onClick={() => addNum("2")}>2</button>
<button onClick={() => addNum("3")}>3</button>
<button onClick={() => addNum("-")}>-</button>
<br/>
<button onClick={() => addNum("0")}>0</button>
<button onClick={clearNum}>C</button>
<button onClick={calculateResult}>=</button>
<button onClick={() => addNum("+")}>+</button>
</div>
</div>
);
}
export default Modern;