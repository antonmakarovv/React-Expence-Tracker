import { Outlet, NavLink } from "react-router-dom";
import { resetEditingId } from "../../store/useBudgetStore";
import { useTheme } from "../../store/useSettingsStore";
import { useEffect } from "react";
import './Layout.css'

export default function Layout() {
  const theme = useTheme()

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div>
      <header className={`index header ${theme === 'dark' ? 'dark' : ''}`}>
        <h1>Personal Budget</h1>
        <nav className='nav'>
          <NavLink className={`navLink  ${theme === 'dark' ? 'dark' : ''}`} onClick={() => resetEditingId()} to='/'>Main</NavLink>
          <NavLink className={`navLink  ${theme === 'dark' ? 'dark' : ''}`} onClick={() => resetEditingId()} to='/transaction_form'>Add</NavLink>
          <NavLink className={`navLink  ${theme === 'dark' ? 'dark' : ''}`} to='/setting'>Settings</NavLink>
        </nav>
      </header>
      <main className='index outlet'>
        <Outlet />
      </main>
    </div>
  )
}