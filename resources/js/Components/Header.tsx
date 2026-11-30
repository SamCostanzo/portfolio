import { Link } from '@inertiajs/react';
import LinkButton from './LinkButton';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col">
          <span className="text-black text-base uppercase">Sam Costanzo</span>
          <span className='text-xs font-light text-light-text uppercase'>Web Developer</span>
        </Link>

        <nav className="hidden space-x-8 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-theme-2">Home</Link>
          <Link href="/projects" className="text-sm font-medium text-gray-700 hover:text-theme-2">Projects</Link>
        </nav>
      </div>
    </header>
  );
}
