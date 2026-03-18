import clsx, { type ClassValue } from 'clsx'

/** Tailwind vb. ile birlikte kullanıma uygun sınıf birleştirme */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
