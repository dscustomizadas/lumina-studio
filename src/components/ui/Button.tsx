import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

function Button({
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF5B4D] px-5 py-3 font-medium text-black transition-[filter] duration-150 hover:brightness-95 active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5B4D] motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
