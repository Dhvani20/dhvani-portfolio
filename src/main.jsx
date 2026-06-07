import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider, theme } from 'antd'
import { ThemeProvider, useThemeCtx } from './context/ThemeContext'
import App from './App'
import './index.css'

/* ── Reactive AntD ConfigProvider ─────────────────────────────────────────── */
// This inner component can read the ThemeContext (must be inside ThemeProvider)
function AntDProvider({ children }) {
  const { dark } = useThemeCtx()

  const antdTheme = {
    algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: '#8b5cf6',
      colorLink: '#8b5cf6',
      colorLinkHover: '#a78bfa',
      colorSuccess: '#10b981',
      colorWarning: '#f59e0b',
      colorError: '#f43f5e',
      colorInfo: '#38bdf8',

      colorBgBase: dark ? '#0c0c0e' : '#f4f4f9',
      colorBgContainer: dark ? 'rgba(255,255,255,0.03)' : '#ffffff',
      colorBgElevated: dark ? '#1a1a1f' : '#ffffff',
      colorBgLayout: dark ? '#0c0c0e' : '#f4f4f9',

      colorBorder: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
      colorBorderSecondary: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',

      colorText: dark ? '#f1f1f3' : '#0d0d12',
      colorTextSecondary: dark ? '#71717a' : '#52525b',
      colorTextTertiary: dark ? '#3f3f46' : '#a1a1aa',
      colorTextPlaceholder: dark ? '#52525b' : '#a1a1aa',

      fontFamily: "'DM Sans', 'Syne', sans-serif",
      fontFamilyCode: "'JetBrains Mono', monospace",
      fontSize: 14,
      borderRadius: 12,
      borderRadiusLG: 16,
      borderRadiusSM: 8,

      motionDurationMid: '0.3s',
      motionEaseOut: 'cubic-bezier(0.23, 1, 0.32, 1)',

      boxShadow: dark ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(0,0,0,0.08)',
      boxShadowSecondary: dark ? '0 8px 40px rgba(0,0,0,0.4)' : '0 8px 40px rgba(0,0,0,0.12)',
    },
    components: {
      Button: {
        primaryColor: '#ffffff',
        defaultBg: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
        defaultBorderColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        defaultColor: dark ? '#c4b5fd' : '#7c3aed',
        borderRadius: 100,
        controlHeight: 42,
      },
      Input: {
        colorBgContainer: dark ? 'rgba(255,255,255,0.03)' : '#ffffff',
        colorBorder: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)',
        colorText: dark ? '#f1f1f3' : '#0d0d12',
        colorTextPlaceholder: dark ? '#52525b' : '#a1a1aa',
        activeBorderColor: '#8b5cf6',
        hoverBorderColor: 'rgba(139,92,246,0.4)',
        borderRadius: 12,
      },
      Form: {
        labelColor: dark ? '#71717a' : '#52525b',
        labelFontSize: 11,
      },
      Card: {
        colorBgContainer: dark ? 'rgba(255,255,255,0.025)' : '#ffffff',
        colorBorderSecondary: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)',
        borderRadiusLG: 20,
      },
      Timeline: {
        colorBgContainer: 'transparent',
      },
      Drawer: {
        colorBgElevated: dark ? 'rgba(12,12,14,0.98)' : 'rgba(244,244,249,0.98)',
      },
      Tag: {
        borderRadius: 8,
      },
      Notification: {
        colorBgElevated: dark ? '#1a1a1f' : '#ffffff',
      },
      Progress: {
        colorText: dark ? '#71717a' : '#52525b',
      },
      Segmented: {
        itemSelectedBg: dark ? 'rgba(139,92,246,0.2)' : 'rgba(139,92,246,0.12)',
        itemSelectedColor: dark ? '#c4b5fd' : '#6d28d9',
        colorBgLayout: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
      },
    },
  }

  return (
    <ConfigProvider theme={antdTheme}>
      {children}
    </ConfigProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AntDProvider>
        <App />
      </AntDProvider>
    </ThemeProvider>
  </React.StrictMode>
)
