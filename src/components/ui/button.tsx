import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'default' | 'ghost'
  size?: 'default' | 'icon'
}

export function Button({ variant = 'default', size = 'default', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50',
    variant === 'ghost' ? 'hover:bg-primary/10' : 'bg-primary text-primary-foreground hover:bg-primary/90',
    size === 'icon' ? 'size-10' : 'h-11 px-4',
    className
  )} {...props} />
}
