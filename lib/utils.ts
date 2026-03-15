import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatMoney(amount: number): string {
  if (amount >= 0) {
    return `节省 ¥${Math.abs(amount).toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`
  } else {
    return `增加 ¥${Math.abs(amount).toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`
  }
}

export function formatCurrency(amount: number): string {
  return `¥${amount.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`
}

export function formatDate(year: number, month: number): string {
  const date = new Date(year, month - 1)
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}`
}
