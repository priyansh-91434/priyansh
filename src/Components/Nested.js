import React from 'react'

export default function Nested() {
  return (
    <div className="list">
        <h1>The Nested Element</h1>

        <section>
          <h3>IT tools</h3>
          <ol>
            <li>Computer</li>
            <li>Laptop</li>
            <li>Keyboard</li>
            <li>Mouse</li>
          </ol>
        </section>

        <section>
          <h3>Operating systems</h3>
          <ul>
            <li>Windows</li>
            <li>Linux</li>
            <li>MacOS</li>
            <li>Android</li>
          </ul>
        </section>
    </div>
  );
}
