import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header>
        <nav>
          <NavLink></NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}