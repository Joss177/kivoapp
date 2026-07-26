interface HeaderProps {
  logo: string
  username: string
  onLogout: () => void
}

export function Header({ logo, username, onLogout }: HeaderProps) {
  return (
    <header className="bg-[#ffffff] border-b border-[#e0e0e0] px-4 py-2 flex items-center justify-between">
      <img
        src={logo}
        alt="KIVO"
        className="h-10 w-auto object-contain"
      />
      <div className="flex items-center gap-3">
        <span className="text-[#666666] text-xs hidden sm:block">
          {username || 'Usuario'}
        </span>
        <button
          onClick={onLogout}
          className="text-[#666666] hover:text-[#F5A800] text-xs uppercase tracking-widest transition-colors"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
        >
          Salir
        </button>
      </div>
    </header>
  )
}
