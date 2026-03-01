import React from 'react';

export default function Header() {
    const myStyle = {
        color: 'blue',
        backgroundColor: 'lightyellow',
        padding: '8px',
        borderRadius: '6px',
        fontFamily: 'Arial',
        textAlign: 'center'
    };

    return (
      <header className="header">
        <h1 style={myStyle} title="React inline style example">
          work to use inline style
        </h1>
        {/* use a placeholder image since local file isn't available */}
        <h1>welcome to react js</h1>
      </header>
    );
}
