import Icon from '../Icon'
import './Header.css'

interface HeaderProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

function Header({ isSidebarOpen, onToggleSidebar }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__left">
        <button
          type="button"
          className="header__menu-button"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isSidebarOpen}
          aria-controls="sidebar"
        >
          <Icon name={isSidebarOpen ? 'close' : 'menu'} />
        </button>

        <div className="header__brand">
          <span className="header__logo" aria-hidden="true">
            MB
          </span>
          <span className="header__name">MiniBank</span>
        </div>
      </div>

      <div className="header__profile" aria-label="User profile">
        <span className="header__avatar" aria-hidden="true">
          JD
        </span>
        <span className="header__user">
          <span className="header__user-name">John Doe</span>
          <span className="header__user-role">Personal Account</span>
        </span>
      </div>
    </header>
  )
}

export default Header
