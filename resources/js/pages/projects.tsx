import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import LinkButton from '@/Components/LinkButton';

export default function Projects() {
  return (
    <MainLayout>
      <Head title="Home" />

      {/* Section 1: Hero / Primary Blank Section */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="min-h-75 rounded-2xl flex flex-col items-start justify-center text-start">
            <h2 className="text-4xl font-bold tracking-tight text-theme-3 sm:text-5xl">My</h2>
            <h2 className="text-4xl font-normal tracking-tight text-theme-2 sm:text-5xl">Fucking</h2>
            <h2 className="text-4xl font-normal tracking-tight text-theme-3 sm:text-3xl">Projects</h2>
            <LinkButton className="mt-6" href="/contact" variant="primary">Contact</LinkButton>
          </div>
        </div>
      </section>

      {/* Section 2: Secondary Blank Section */}
      <section id="features" className="bg-surface py-20 sm:py-28 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="min-h-75 border-gray-200 flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Section 2</h2>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
