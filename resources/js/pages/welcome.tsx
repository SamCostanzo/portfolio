import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import LinkButton from '@/Components/LinkButton';

export default function Welcome() {
  return (
    <MainLayout>
      <Head title="Home" />

      {/* Section 1: Hero / Primary Blank Section */}
      <section className="bg-white">
        <div className="flex mx-auto max-w-7xl">
          <div className="flex-1 min-h-75 py-20 rounded-2xl items-start justify-center text-start">
            <h2 className="text-4xl font-bold tracking-tight text-theme-3 sm:text-6xl">Web Developer</h2>
            <h2 className="text-4xl font-normal tracking-tight text-theme-2 sm:text-6xl">Musician</h2>
            <h2 className="text-4xl font-normal tracking-tight text-theme-3 sm:text-3xl">Learning Systems Programing</h2>
            <LinkButton className="mt-6" href="/contact" variant="primary">Contact</LinkButton>
          </div>
          <div className='flex-1 bg-red-400 w-full'>
            <img src="bob.jpg" alt="Bob Belcher" />
          </div>
        </div>
        
      </section>

      {/* Section 2: Secondary Blank Section */}
      <section id="features" className="bg-surface py-20 sm:py-28 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="min-h-[300px] border-gray-200 flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Section 2</h2>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
