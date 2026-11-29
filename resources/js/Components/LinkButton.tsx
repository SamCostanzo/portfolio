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
    'inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold no-underline transition focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer';

  const variants = {
    primary: 'bg-theme-1 text-white hover:bg-theme-1 focus:ring-theme-1',
    secondary: 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900',
    outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-theme-1',
  };

  return (
    <a className={`${baseStyles} ${variants[variant]} ${className}`.trim()} {...props}>
      {children}
    </a>
  );
}
