import React from 'react' 
import Child1 from './Child1.js' 
function Parent(props) {
  return (
    <div className="parent-container">
      <h3>Parent name: {props.name} City: {props.city}</h3>
      <div>
        <Child1 name="ishika" city="ahemdabad" />
      </div>
    </div>
  );
} 
export default Parent; 
