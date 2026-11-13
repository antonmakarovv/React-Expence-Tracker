import { Outlet, NavLink } from "react-router-dom";
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <div>
      <header className={styles.index}>
        <nav>
          <NavLink className={styles.navLink} to='/'>Главная</NavLink>
          <NavLink className={styles.navLink} to='/transaction_form'>Добавить</NavLink>
          <NavLink className={styles.navLink} to='/setting'>Настройки</NavLink>
        </nav>
      </header>
      <main className={`${styles.index} ${styles.outlet}`}>
        <Outlet />
      </main>
    </div>
  )
}