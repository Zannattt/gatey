import { NavLink, useLocation } from 'react-router-dom'

function NavBar() {
  const { pathname } = useLocation()
  const isGatesRoute = pathname.startsWith('/gates') || pathname.startsWith('/items')
  const isAboutRoute = pathname === '/about'

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="brand" to="/" end aria-label="Gatey home">
          gatey.
        </NavLink>

        <nav className="site-nav" aria-label="Main navigation">
          <NavLink
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
            to="/"
            end
          >
            Home
          </NavLink>
          <NavLink className={isGatesRoute ? 'site-nav__link is-active' : 'site-nav__link'} to="/items">
            Items
          </NavLink>
          <NavLink
            className={isAboutRoute ? 'site-nav__link is-active' : 'site-nav__link'}
            to="/about"
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default NavBar
