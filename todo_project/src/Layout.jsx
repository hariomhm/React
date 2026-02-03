import { Outlet } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import { ThemeProvider, useTheme } from './contexts/Theme'
import { useEffect, useState } from 'react'

const Layout = () => {

  const [theme, setTheme] = useState('light')

  const darkTheme = () => {
    setTheme('dark')
  }
  const lightTheme = () => {
    setTheme('light')
  }
  
  useEffect(() => {
    document.querySelector('html').classList.remove('light', "dark")
    document.querySelector('html').classList.add(theme)
  }, [theme])

  return (
    <ThemeProvider value={{theme,darkTheme,lightTheme}}>
        <Header />
        <Outlet />
        <Footer />  
    </ThemeProvider>
  )
}

export default Layout