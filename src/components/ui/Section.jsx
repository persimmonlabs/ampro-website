const Section = ({
  children,
  className = '',
  background = 'white',
  paddingY = 'lg',
  id,
}) => {
  const backgrounds = {
    white: 'bg-white',
    black: 'bg-ampro-navy text-white',
    navy: 'bg-ampro-navy text-white',
    blue: 'bg-ampro-blue text-white',
    gray: 'bg-gray-50',
    yellow: 'bg-ampro-yellow',
  };

  const paddings = {
    sm: 'py-12',
    md: 'py-16',
    lg: 'py-24',
    xl: 'py-32',
    none: '',
  };

  return (
    <section
      id={id}
      className={`
        ${backgrounds[background]}
        ${paddings[paddingY]}
        ${className}
      `}
    >
      {children}
    </section>
  );
};

export default Section;
