import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type NativeButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined
  }

type AnchorButtonProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string
  }

export type ButtonProps = NativeButtonProps | AnchorButtonProps

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-accent text-white shadow-[0_10px_30px_-10px_rgba(99,102,241,0.55)] hover:brightness-110 active:brightness-95 border border-white/10',
  secondary:
    'bg-surface-elevated text-ink border border-line hover:border-line-hover hover:bg-surface-elevated/90',
  outline:
    'bg-transparent text-ink-secondary border border-line hover:text-ink hover:border-accent-indigo/60 hover:bg-accent-indigo/10',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-sm sm:text-base gap-2.5 rounded-xl',
}

function buildButtonClassName({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: Pick<ButtonBaseProps, 'variant' | 'size' | 'fullWidth' | 'className'>): string {
  return [
    'inline-flex shrink-0 items-center justify-center font-medium tracking-tight',
    'transition-all duration-200 ease-out cursor-pointer select-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo',
    'disabled:pointer-events-none disabled:opacity-50',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = '',
    children,
    ...rest
  } = props

  const classes = buildButtonClassName({ variant, size, fullWidth, className })

  const content = (
    <>
      {leftIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {rightIcon}
        </span>
      ) : null}
    </>
  )

  if (typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest as Omit<AnchorButtonProps, keyof ButtonBaseProps>
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonProps } = rest as Omit<
    NativeButtonProps,
    keyof ButtonBaseProps
  >

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
