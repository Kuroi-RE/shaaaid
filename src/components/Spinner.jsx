export default function Spinner({ label = 'Memuat…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted">
      <span
        className="h-8 w-8 animate-spin rounded-full border-2 border-transparent"
        style={{ borderTopColor: 'rgb(var(--brand))', borderRightColor: 'rgb(var(--brand))' }}
      />
      <span className="text-sm">{label}</span>
    </div>
  )
}
