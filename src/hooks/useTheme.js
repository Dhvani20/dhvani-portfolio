import { useThemeCtx } from '../context/ThemeContext'

/**
 * Drop-in replacement — same API as before: { dark, toggle }
 * Now backed by React context so the AntD ConfigProvider
 * in main.jsx reacts to theme changes automatically.
 */
export function useTheme() {
  return useThemeCtx()
}
