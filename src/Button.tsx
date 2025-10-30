import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';

export default function Button() {
    const themeContext = useContext(ThemeContext);
  return (
    <button onClick={()=> themeContext.changeTheme(themeContext.theme === 'dark' ? 'light' : 'dark')}>
       Button . {themeContext.theme}
    </button>
  )
}
