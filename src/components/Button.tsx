import {
  cloneElement,
  forwardRef,
  isValidElement,
  useRef,
  type ButtonHTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type Ref,
} from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'lg'
  fullWidth?: boolean
  magnetic?: boolean
  asChild?: boolean
}

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-light focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep disabled:pointer-events-none disabled:opacity-50'

const variantClasses = {
  primary:
    'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40',
  ghost:
    'border border-border-hover bg-transparent text-text-primary hover:bg-border-hover/20',
  outline:
    'border border-border-hover bg-transparent text-text-primary hover:border-blue hover:bg-blue/10 hover:text-blue-light',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  lg: 'px-8 py-4 text-base',
}

interface ChildProps {
  className?: string
  ref?: Ref<HTMLElement>
  onMouseMove?: (event: ReactMouseEvent<HTMLElement>) => void
  onMouseLeave?: (event: ReactMouseEvent<HTMLElement>) => void
  [key: string]: unknown
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'lg',
    fullWidth = false,
    magnetic = false,
    asChild = false,
    className = '',
    children,
    type = 'button',
    onMouseMove,
    onMouseLeave,
    ...props
  },
  forwardedRef,
) {
  const elementRef = useRef<HTMLElement | null>(null)
  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const setElementRef = (element: HTMLElement | null) => {
    elementRef.current = element

    if (typeof forwardedRef === 'function') {
      forwardedRef(element as unknown as HTMLButtonElement)
    } else if (forwardedRef) {
      forwardedRef.current = element as unknown as HTMLButtonElement
    }
  }

  const handleMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    onMouseMove?.(event as unknown as ReactMouseEvent<HTMLButtonElement>)

    if (!magnetic || !window.matchMedia('(min-width: 768px)').matches) {
      return
    }

    const rect = elementRef.current?.getBoundingClientRect()
    if (!rect) return

    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    event.currentTarget.style.transform = `translate(${dx * 0.15}px, ${dy * 0.15}px)`
  }

  const handleMouseLeave = (event: ReactMouseEvent<HTMLElement>) => {
    onMouseLeave?.(event as unknown as ReactMouseEvent<HTMLButtonElement>)

    if (elementRef.current) {
      elementRef.current.style.transform = 'translate(0, 0)'
    }
  }

  if (asChild) {
    if (!isValidElement(children)) {
      throw new Error('Button: asChild requires exactly one valid child element.')
    }

    const child = children as ReactElement<ChildProps>
    return cloneElement(child, {
      className: [classes, child.props.className].filter(Boolean).join(' '),
      ref: setElementRef,
      onMouseMove: (event: ReactMouseEvent<HTMLElement>) => {
        child.props.onMouseMove?.(event)
        handleMouseMove(event)
      },
      onMouseLeave: (event: ReactMouseEvent<HTMLElement>) => {
        child.props.onMouseLeave?.(event)
        handleMouseLeave(event)
      },
    })
  }

  return (
    <button
      ref={setElementRef as unknown as Ref<HTMLButtonElement>}
      type={type}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </button>
  )
})
