export type Theme = 'light' | 'dark'

export interface IThemeContext{
    theme:Theme,
    changeTheme : (theme:Theme) => void
}