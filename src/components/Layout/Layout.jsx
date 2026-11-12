import { Outlet, NavLink } from "react-router-dom";
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <div className={styles.index}>
      <header>
        <nav>
          <NavLink className={styles.navLink} to='/'>Главная</NavLink>
          <NavLink className={styles.navLink} to='/transaction_form'>Добавить</NavLink>
          <NavLink className={styles.navLink} to='/setting'>Настройки</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}