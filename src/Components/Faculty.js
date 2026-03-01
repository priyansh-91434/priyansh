import React from 'react';

export default function Faculty(props) {
  return (
    <div className="faculty-container">
      <h2>Faculty Information</h2>
      <p><strong>Name:</strong> {props.name}</p>
      <p><strong>Department:</strong> {props.department}</p>
      <p><strong>University:</strong> {props.university}</p>
    </div>
  );
}
