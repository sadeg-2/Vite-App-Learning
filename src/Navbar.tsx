import { useContext } from "react"
import { ThemeContext } from "./context/ThemeContext"

export default function Navbar() {
    const themeContext = useContext(ThemeContext);
  return (
    <div>
        Navbar. {themeContext.theme}
    </div>
  )
}
