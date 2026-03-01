import React from 'react' 
function Child4(props) {
  return (
    <div className="child-container child4">
      <h3>
        Child4 name: {props.name} <br /> City: {props.city}
      </h3>
    </div>
  );
} 
export default Child4;