import React from 'react' 
import Child4 from './Child4'; 
function Child3(props) {
  return (
    <div className="child-container child3">
      <h3>
        Child3 name: {props.name} <br /> City: {props.city}
      </h3>
      <div>
        <Child4 name="yashvi" city="ahemdabad" />
      </div>
    </div>
  );
} 
 
export default Child3;