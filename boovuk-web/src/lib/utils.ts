import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function splitSemicolon(value: string): string[] {
  return value
    .split(';')
    .map(s => s.trim())
    .filter(Boolean)
}

export function joinSemicolon(values: string[]): string {
  return values.join(';')
}

export function formatDate(date: Date | null | undefined): string {
  if (!date) return '—'
  return new Intl.DateTimeFormat('pt-BR').format(new Date(date))
}
