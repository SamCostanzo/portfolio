import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import LinkButton from '@/Components/LinkButton';

export default function Welcome() {
  return (
    <MainLayout>
      <Head title="Home" />

      {/* Section 1: Hero / Primary Blank Section */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="min-h-[300px] rounded-2xl border-2 border-dashed border-gray-200 p-8 flex flex-col items-start justify-center text-start">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Web Developer
            </h2>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Musician
            </h2>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Learning Systems Programing
            </h2>
            <div className="mt-6">
                <LinkButton href="/contact" variant="primary">Contact</LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Secondary Blank Section */}
      <section id="features" className="bg-surface py-20 sm:py-28 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="min-h-[300px] rounded-2xl border-2 border-dashed border-gray-200 p-8 flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Section 2
            </h2>
            <p className="mt-4 max-w-xl text-gray-600">
              Replace this placeholder with your features, grid, or secondary content.
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
