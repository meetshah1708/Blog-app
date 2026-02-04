import './Navbar.css'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Write', to: '/write' },
  { label: 'Login', to: '/login' }
]

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar__brand">
        <div className="topbar__logo">NovaBlog</div>
        <span className="topbar__tagline">AI-powered storytelling hub</span>
      </div>
      <nav className="topbar__nav">
        {navLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `topbar__link${isActive ? ' topbar__link--active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="topbar__actions">
        <div className="topbar__social">
          <i className="socialicon fa-brands fa-instagram" aria-hidden="true"></i>
          <i className="socialicon fa-brands fa-twitter" aria-hidden="true"></i>
          <i className="socialicon fa-brands fa-linkedin" aria-hidden="true"></i>
          <i className="socialicon fa-brands fa-facebook" aria-hidden="true"></i>
        </div>
        <NavLink to="/setting" className="topbar__profile">
          <img
            className="profile"
            src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80"
            alt="Profile"
          />
        </NavLink>
        <button className="topbar__cta">Launch Studio</button>
      </div>
    </header>
  )
}
