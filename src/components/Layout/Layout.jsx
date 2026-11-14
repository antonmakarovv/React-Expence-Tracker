import { Outlet, NavLink } from "react-router-dom";
import './Layout.css'

export default function Layout() {
  return (
    <div>
      <header className='index header'>
        <h1>Личный бюджет</h1>
        <nav className='nav'>
          <NavLink className='navLink' to='/'>Главная</NavLink>
          <NavLink className='navLink' to='/transaction_form'>Добавить</NavLink>
          <NavLink className='navLink' to='/setting'>Настройки</NavLink>
        </nav>
      </header>
      <main className='index outlet'>
        <Outlet />
      </main>
    </div>
  )
}