import type { NavItem, PageId } from '../../types/navigation'
import Icon from '../Icon'
import './Sidebar.css'

interface SidebarProps {
  items: readonly NavItem[]
  activePage: PageId
  isOpen: boolean
  onNavigate: (page: PageId) => void
}

function Sidebar({ items, activePage, isOpen, onNavigate }: SidebarProps) {
  return (
    <aside id="sidebar" className={`sidebar${isOpen ? ' sidebar--open' : ''}`}>
      <nav aria-label="Main navigation">
        <ul className="sidebar__list">
          {items.map((item) => {
            const isActive = item.id === activePage

            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                >
                  <Icon name={item.id} />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
