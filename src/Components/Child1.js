import React from 'react' 
import Child2 from './Child2' 
function Child1(props) {
  return (
    <div className="child-container child1">
      <h3>
        Child1 name: {props.name} <br /> City: {props.city}
      </h3>
      <div>
        <Child2 name="aayushi" city="ahemdabad" />
      </div>
    </div>
  );
} 
export default Child1; 