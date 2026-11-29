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
        <h1>Личный бюджет</h1>
        <nav className='nav'>
          <NavLink className={`navLink  ${theme === 'dark' ? 'dark' : ''}`} onClick={() => resetEditingId()} to='/'>Главная</NavLink>
          <NavLink className={`navLink  ${theme === 'dark' ? 'dark' : ''}`} onClick={() => resetEditingId()} to='/transaction_form'>Добавить</NavLink>
          <NavLink className={`navLink  ${theme === 'dark' ? 'dark' : ''}`} to='/setting'>Настройки</NavLink>
        </nav>
      </header>
      <main className='index outlet'>
        <Outlet />
      </main>
    </div>
  )
}