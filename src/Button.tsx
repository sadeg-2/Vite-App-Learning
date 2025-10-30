import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import { useStoreZustand } from './context/ThemUseZustand';
import { useAtom } from 'jotai';
import { atomTheme } from './context/ThemAtom';

export default function Button() {
    const themeContext = useContext(ThemeContext);
    const {theme,toggleTheme} = useStoreZustand();
    const [themeatom , setTheme] = useAtom(atomTheme)
  return (
    <>
    <button onClick={()=> themeContext.changeTheme(themeContext.theme === 'dark' ? 'light' : 'dark')}>
       Button 1 {themeContext.theme}
    </button>
    <button onClick={()=> toggleTheme()}>
       Button 2 {theme}
    </button>
    <button onClick={()=>{setTheme(themeatom === 'dark' ? 'light' : 'dark')}}>
       Button 3 {themeatom}
    </button>

    </>
  )
}
