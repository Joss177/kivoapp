import type { ReactNode } from 'react'

interface NavBtnProps {
  active: boolean
  onClick: () => void
  icon: ReactNode
  label: string
  badge?: boolean
}

export function NavBtn({ active, onClick, icon, label, badge }: NavBtnProps) {
  return (
    <button
      onClick={onClick}
      className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors relative"
      style={{ color: active ? '#F5A800' : '#666666' }}
    >
      {icon}
      <span
        className="text-xs uppercase tracking-widest"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
      >
        {label}
      </span>
      {active && (
        <div
          className="absolute bottom-0 rounded-full"
          style={{ width: 40, height: 2, background: '#F5A800' }}
        />
      )}
      {badge && (
        <div className="absolute top-2 right-8 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
      )}
    </button>
  )
}
