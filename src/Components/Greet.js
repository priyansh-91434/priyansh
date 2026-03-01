import React from 'react';

export default function Greet(props) {
  return (
    <div className="greet-container">
      <h1 className="greet-title">Welcome {props.name} from {props.city}</h1>
    </div>
  );
}
