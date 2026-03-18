import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'
import styles from './Stack.module.css'

export type StackProps = HTMLAttributes<HTMLDivElement> & {
  gap?: CSSProperties['gap']
  direction?: 'row' | 'column'
  align?: CSSProperties['alignItems']
}

export function Stack({
  className,
  gap = '0.75rem',
  direction = 'column',
  align,
  style,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(styles.root, direction === 'row' && styles.row, className)}
      style={{ gap, alignItems: align, ...style }}
      {...props}
    />
  )
}
