import { FileText, House } from 'lucide-react'

function NavigationItem({ label, icon, active, onClick }) {
  const Icon = icon === 'home' ? House : FileText

  return (
    <button
      className={`navigation-item${active ? ' is-active' : ''}`}
      type="button"
      aria-current={active ? 'page' : undefined}
      aria-label={label}
      onClick={onClick}
    >
      <Icon className="navigation-icon" aria-hidden="true" />
      <span className="navigation-label">{label}</span>
    </button>
  )
}

export default NavigationItem
