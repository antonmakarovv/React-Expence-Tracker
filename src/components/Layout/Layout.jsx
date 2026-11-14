import { Outlet, NavLink } from "react-router-dom";
import { resetEditingId } from "../../store/useBudgetStore";
import './Layout.css'

export default function Layout() {
  return (
    <div>
      <header className='index header'>
        <h1>Личный бюджет</h1>
        <nav className='nav'>
          <NavLink className='navLink' onClick={() => resetEditingId()} to='/'>Главная</NavLink>
          <NavLink className='navLink' onClick={() => resetEditingId()} to='/transaction_form'>Добавить</NavLink>
          <NavLink className='navLink' to='/setting'>Настройки</NavLink>
        </nav>
      </header>
      <main className='index outlet'>
        <Outlet />
      </main>
    </div>
  )
}