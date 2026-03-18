import type { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'
import styles from './Card.module.css'

export type CardProps = HTMLAttributes<HTMLDivElement>

export function Card({ className, ...props }: CardProps) {
  return <div className={cn(styles.root, className)} {...props} />
}
