import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
  const styles = variant === 'primary'
    ? 'bg-blue-600 text-white hover:bg-blue-700'
    : 'border border-neutral-300 bg-white text-neutral-950 hover:bg-neutral-50'
  return <button {...props} className={`rounded-md px-5 py-3 text-sm font-semibold transition ${styles} disabled:cursor-not-allowed disabled:opacity-60 ${className}`} />
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-neutral-200 bg-white p-5 ${className}`}>{children}</div>
}

export function Alert({ children }: { children: ReactNode }) {
  return <div role="alert" className="flex gap-3 rounded-lg border border-neutral-300 bg-white p-4 text-sm text-neutral-950"><span aria-hidden="true">ⓘ</span><div>{children}</div></div>
}

export function Field({
  label,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className={`block text-sm font-medium text-neutral-950 ${className}`}>{label}<input {...props} className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-950" /></label>
}
