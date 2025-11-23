import React, { useContext } from 'react';
import './App.css'
import { ThemeContext } from './ThemeContext'

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`app ${theme}`}>
      <div className='card'>
        <h1>Theme Switcher com Context APi</h1>
        <p>O tema atual é: <strong>{theme}</strong></p>

        <button onClick={toggleTheme}>
          Mudar para {theme === 'light' ? 'Escuro' : 'Claro'}
        </button>
      </div>
    </div>
  );
}

export default App
