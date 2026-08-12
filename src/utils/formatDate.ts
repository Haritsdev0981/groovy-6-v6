export function formatTwoDigits(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatEventDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}
