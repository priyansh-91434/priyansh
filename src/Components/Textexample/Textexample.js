import React, { createContext, useContext } from 'react';

// example 1: passing a surname through context
const SurName = createContext();

function Child1() {
  const globaldata = useContext(SurName);
  return (
    <div>
      <h1>Krish {globaldata}</h1>
    </div>
  );
}

function Child2() {
  const globaldata = useContext(SurName);
  return (
    <div>
      <h1>Madhav {globaldata}</h1>
    </div>
  );
}

export default function Textexample() {
  return (
    <div>
      <SurName.Provider value="Prajapati">
        <Child1 />
        <Child2 />
      </SurName.Provider>
    </div>
  );
}
