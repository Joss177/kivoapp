export function ErrorMsg({ msg }: { msg: string }) {
  return (
    <p className="text-red-400 text-xs border border-red-900 bg-red-950/30 px-3 py-2 rounded">
      {msg}
    </p>
  )
}
