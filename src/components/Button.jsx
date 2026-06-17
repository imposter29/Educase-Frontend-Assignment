function Button({ variant = 'primary', onClick, children, fullWidth = false, type = 'button' }) {
  const base =
    'rounded-md py-3 px-4 text-[15px] font-medium transition-colors focus:outline-none'

  const variants = {
    primary: 'bg-popx-purple text-white hover:opacity-95',
    secondary: 'bg-popx-purple-light text-popx-dark hover:opacity-95',
    disabled: 'bg-popx-grey text-white cursor-not-allowed',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={variant === 'disabled'}
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''}`}
    >
      {children}
    </button>
  )
}

export default Button
