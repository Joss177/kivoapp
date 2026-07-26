export function AuthBtn({ label }: { label: string }) {
  return (
    <button
      type="submit"
      className="py-3 rounded tracking-widest uppercase text-sm transition-colors mt-1"
      style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontWeight: 700,
        background: '#F5A800',
        color: '#f5f5f5',
      }}
    >
      {label}
    </button>
  )
}
