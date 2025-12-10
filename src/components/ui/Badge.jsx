const variants = {
  default: 'bg-ampro-navy text-white',
  yellow: 'bg-ampro-yellow text-ampro-navy',
  outline: 'bg-transparent text-ampro-navy border border-ampro-navy',
  white: 'bg-white text-ampro-navy',
  gray: 'bg-gray-100 text-gray-700',
  blue: 'bg-ampro-blue text-white',
};

const sizes = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-1.5 text-xs',
};

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  return (
    <span
      className={`
        inline-flex items-center
        font-bold uppercase tracking-widest
        rounded
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
