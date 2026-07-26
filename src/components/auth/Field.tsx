import type { ReactNode } from 'react'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label
        className="text-xs uppercase tracking-widest"
        style={{ color: '#666666', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
      >
        {label}
      </label>
      {children}
    </div>
  )
}
