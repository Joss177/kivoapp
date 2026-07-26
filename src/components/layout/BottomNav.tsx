import { NavBtn } from './NavBtn'

interface BottomNavProps {
  activeNav: 'inicio' | 'camara'
  onChange: (nav: 'inicio' | 'camara') => void
  cameraOn: boolean
}

export function BottomNav({ activeNav, onChange, cameraOn }: BottomNavProps) {
  return (
    <nav className="bg-[#ffffff] border-t border-[#e0e0e0] flex relative">
      <NavBtn
        active={activeNav === 'inicio'}
        onClick={() => onChange('inicio')}
        icon={
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="10" width="5" height="8" rx="1" fill="currentColor" />
            <rect x="8" y="6" width="5" height="12" rx="1" fill="currentColor" />
            <rect x="14" y="2" width="5" height="16" rx="1" fill="currentColor" />
          </svg>
        }
        label="Inicio"
      />
      <NavBtn
        active={activeNav === 'camara'}
        onClick={() => onChange('camara')}
        badge={cameraOn}
        icon={
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2 7a1 1 0 011-1h2l1.5-2h7L15 6h2a1 1 0 011 1v9a1 1 0 01-1 1H3a1 1 0 01-1-1V7z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="11" r="3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        }
        label="Cámara"
      />
    </nav>
  )
}
