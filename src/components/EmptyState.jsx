import { AlertIcon } from './Icons.jsx'

export default function EmptyState({ icon: Icon = AlertIcon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{ backgroundColor: 'rgb(var(--brand) / 0.12)', color: 'rgb(var(--brand))' }}
      >
        <Icon className="h-8 w-8" />
      </div>
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">{title}</h2>
        {message && <p className="max-w-md text-sm text-muted">{message}</p>}
      </div>
      {action}
    </div>
  )
}
