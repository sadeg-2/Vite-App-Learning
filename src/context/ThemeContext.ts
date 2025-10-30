import { createContext } from "react";
import type { IThemeContext } from "./Type";

export const ThemeContext = createContext<IThemeContext>({} as IThemeContext);