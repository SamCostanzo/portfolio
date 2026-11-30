import { AnchorHTMLAttributes } from 'react';

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string; // Makes href a required prop
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function LinkButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: LinkButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-md px-6 py-2.5 text-sm font-normal uppercase tracking-wider no-underline transition focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer';

  const variants = {
    primary: 'bg-theme-1 text-white hover:bg-theme-2 focus:ring-theme-1',
    secondary: 'bg-theme-2 text-white hover:bg-theme-2 focus:ring-gray-900',
    outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-theme-1',
  };

  return (
    <a className={`${baseStyles} ${variants[variant]} ${className}`.trim()} {...props}>
      {children}
    </a>
  );
}
