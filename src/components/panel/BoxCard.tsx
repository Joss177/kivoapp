interface BoxCardProps {
  label: string
  count: number
  size: string
  iconSize: number
}

export function BoxCard({ label, count, size, iconSize }: BoxCardProps) {
  return (
    <div
      className="bg-[#ffffff] border border-[#e0e0e0] rounded p-4 flex items-center gap-4 transition-colors"
      style={{ borderColor: count > 0 ? '#e0e0e0' : '#ebebeb' }}
    >
      <div
        className="bg-[#f5f5f5] border border-[#e0e0e0] rounded flex items-center justify-center flex-shrink-0"
        style={{
          width: iconSize,
          height: iconSize,
          borderColor: count > 0 ? '#F5A800' : '#e0e0e0',
        }}
      >
        <span
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: iconSize * 0.4,
            color: count > 0 ? '#F5A800' : '#cccccc',
          }}
        >
          {size}
        </span>
      </div>

      <div className="flex-1">
        <p
          className="text-xs uppercase tracking-widest"
          style={{ color: '#666666', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
        >
          {label}
        </p>
        <p
          className="text-[#0d0d0d] leading-none mt-0.5"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 40 }}
        >
          {count}
        </p>
      </div>
    </div>
  )
}
