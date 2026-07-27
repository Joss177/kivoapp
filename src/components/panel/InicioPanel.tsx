import { BoxCard } from './BoxCard'
import type { BoxCounts } from '../../types'

interface InicioPanelProps {
  boxes: BoxCounts
}

export function InicioPanel({ boxes }: InicioPanelProps) {
  const totalBoxes = boxes.small + boxes.medium + boxes.large

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      <div className="mb-7">
        <p
          className="text-xs uppercase tracking-widest mb-1"
          style={{ color: '#F5A800', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
        >
          Panel de control
        </p>
        <h2
          className="text-4xl text-black"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: '0.03em' }}
        >
          Inventario de Cajas
        </h2>
      </div>

      {/* Total counter */}
      <div
        className="rounded p-4 mb-5 flex items-center justify-between"
        style={{ background: '#F5A800' }}
      >
        <div>
          <p
            className="text-xs uppercase tracking-widest"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, color: '#f5f5f5' }}
          >
            Total detectadas
          </p>
          <p
            className="leading-none mt-1"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 56, color: '#f5f5f5' }}
          >
            {totalBoxes}
          </p>
        </div>
        {/* Conveyor / box icon */}
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none" opacity="0.25">
          <rect x="8" y="20" width="36" height="24" rx="3" stroke="#f5f5f5" strokeWidth="3" />
          <path d="M18 20V14a8 8 0 0116 0v6" stroke="#f5f5f5" strokeWidth="3" strokeLinecap="round" />
          <line x1="8" y1="30" x2="44" y2="30" stroke="#f5f5f5" strokeWidth="3" />
          <circle cx="16" cy="46" r="3" fill="#f5f5f5" />
          <circle cx="26" cy="46" r="3" fill="#f5f5f5" />
          <circle cx="36" cy="46" r="3" fill="#f5f5f5" />
        </svg>
      </div>

      {/* Box cards */}
      <div className="grid gap-3">
        <BoxCard label="Cajas Pequeñas" count={boxes.small} size="S" iconSize={36} />
        <BoxCard label="Cajas Medianas" count={boxes.medium} size="M" iconSize={46} />
        <BoxCard label="Cajas Grandes" count={boxes.large} size="L" iconSize={58} />
      </div>

      {/* Visual bar chart */}
      <div className="mt-6 bg-[#ffffff] border border-[#e0e0e0] rounded p-4">
        <p
          className="text-xs uppercase tracking-widest mb-4"
          style={{ color: '#666666', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
        >
          Distribución visual
        </p>
        <div className="flex items-end gap-4 h-24">
          {[
            { label: 'Pequeñas', count: boxes.small, color: '#F5A800' },
            { label: 'Medianas', count: boxes.medium, color: '#FFB733' },
            { label: 'Grandes', count: boxes.large, color: '#FFC94D' },
          ].map(item => {
            const max = Math.max(boxes.small, boxes.medium, boxes.large, 1)
            const h = (item.count / max) * 100
            return (
              <div key={item.label} className="flex flex-col items-center gap-1 flex-1">
                <span className="text-[#0d0d0d] text-xs">{item.count}</span>
                <div
                  className="w-full rounded-t transition-all duration-500"
                  style={{ height: `${h}%`, minHeight: item.count > 0 ? 4 : 0, backgroundColor: item.color }}
                />
                <span className="text-[#666666] text-xs">{item.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
