import { useCallback, useMemo, useState } from 'react'
import './App.css'
import type { Theme } from './context/Type'
import { ThemeContext } from './context/ThemeContext';
import Navbar from './Navbar';
import Button from './Button';


function App() {
  const [theme,setTheme] = useState<Theme>('dark');
  const changeTheme = useCallback(
    (theme:Theme)=>{
    setTheme(theme);
  },[]
  )

  const memoizedState = useMemo(()=>(
    {theme,changeTheme}
  )
  ,[theme,changeTheme])
  
  return (
    <ThemeContext.Provider value={memoizedState}>
        <Navbar/>
        <Navbar/>
        <Navbar/>
        <Button/>
    </ThemeContext.Provider>
  )
}

export default App
