const Container = ({
  children,
  className = '',
  size = 'default',
}) => {
  const sizes = {
    sm: 'max-w-4xl',
    default: 'max-w-[1400px]',
    lg: 'max-w-[1600px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={`
        ${sizes[size]}
        mx-auto
        px-6 md:px-10
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Container;
