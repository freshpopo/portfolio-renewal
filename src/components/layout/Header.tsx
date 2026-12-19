import { NavLink } from 'react-router'

const navigation = [
  { to: '/career', label: 'Career' },
  { to: '/works', label: 'Works' },
] as const

export default function Header() {
  return (
    <header className="site-header">
      <NavLink to="/" end className="logo" aria-label="FreshPoSong Home">
        <span>FRESHPOSONG</span>
      </NavLink>

      <nav className="header-btn-wrap" aria-label="주 메뉴">
        {navigation.map(({ to, label }) => (
          <NavLink key={to} to={to} className="header-btn text">
            <span>{label}</span>
          </NavLink>
        ))}
        <a
          className="header-btn icon"
          href="https://github.com/freshpopo"
          target="_blank"
          rel="noreferrer"
          aria-label="FreshPoSong GitHub (새 창)"
        >
          <i className="pi-GithubLogo" aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
