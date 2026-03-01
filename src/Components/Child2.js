import React from 'react' 
import Child3 from './Child3' 
function Child2(props) {
  return (
    <div className="child-container child2">
      <h3>
        Child2 name: {props.name} <br /> City: {props.city}
      </h3>
      <div>
        <Child3 name="priyansh" city="ahemdabad" />
      </div>
    </div>
  );
} 
 
export default Child2;