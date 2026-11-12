import { Outlet, NavLink } from "react-router-dom";
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <div className={styles.index}>
      <header>
        <nav>
          <NavLink to='/'>Добавить</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}