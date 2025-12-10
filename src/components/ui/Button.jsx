import { forwardRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

const variants = {
  primary: 'bg-ampro-navy text-white hover:bg-ampro-yellow hover:text-ampro-navy border-ampro-navy',
  outline: 'bg-transparent text-ampro-navy border-ampro-navy hover:bg-ampro-navy hover:text-white',
  yellow: 'bg-ampro-yellow text-ampro-navy border-ampro-navy hover:bg-white',
  ghost: 'bg-transparent text-ampro-navy border-transparent hover:bg-gray-100 hover:border-gray-200',
  white: 'bg-white text-ampro-navy border-ampro-navy hover:bg-ampro-yellow',
  blue: 'bg-ampro-blue text-white border-ampro-blue hover:bg-ampro-navy',
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-xs',
  lg: 'px-8 py-4 text-sm',
};

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  withArrow = false,
  as: Component = 'button',
  ...props
}, ref) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-bold uppercase tracking-widest
    border-2 rounded
    transition-all duration-200 ease-in-out
    hover:shadow-brutal
    hover:-translate-x-0.5 hover:-translate-y-0.5
    active:shadow-none active:translate-x-0 active:translate-y-0
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0
  `;

  return (
    <Component
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {withArrow && (
        <ArrowUpRight
          size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Component>
  );
});

Button.displayName = 'Button';

export default Button;
