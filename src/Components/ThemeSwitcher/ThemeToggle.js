import React, { createContext, useContext, useState } from 'react';
import './Style.css';

const ThemeContext = createContext();

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  const toggle = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <div className={`app ${theme}`}> 
        <h1>{theme.toUpperCase()} Mode </h1>
        <button className='btn btn-success' onClick={toggle}>Toggle</button>
        <Child />
      </div>
    </ThemeContext.Provider>
  );
}

function Child() {
  const { theme } = useContext(ThemeContext);
  return (
    <p className={theme}>This follows the theme!</p>
  );
}
