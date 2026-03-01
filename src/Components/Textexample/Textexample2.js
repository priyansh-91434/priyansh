import React, { createContext, useContext } from 'react';

// example 2: university/department information through context
const Tradmark = createContext();

function Child1() {
  const globaldata = useContext(Tradmark);
  return (
    <div>
      <h1>{globaldata}</h1>
      <h2>IT DEPARTMENT IN {globaldata}</h2>
    </div>
  );
}

function Child2() {
  const globaldata = useContext(Tradmark);
  return (
    <div>
      <h2>BTECH DEPARTMENT IN {globaldata}</h2>
    </div>
  );
}

function Child3() {
  const globaldata = useContext(Tradmark);
  return (
    <div>
      <h2>FACULTY OF TECHNOLOGY IN {globaldata}</h2>
    </div>
  );
}

export default function Textexample2() {
  return (
    <div>
      <Tradmark.Provider value="JG UNIVERSITY AHMEDABAD GUJARAT">
        <Child1 />
        <Child2 />
        <Child3 />
      </Tradmark.Provider>
    </div>
  );
}
