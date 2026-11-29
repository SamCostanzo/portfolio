export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-surface py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} MyApp. All rights reserved.
        </p>
        <div className="flex space-x-6 text-sm text-gray-500">
          <a href="#" className="hover:text-gray-900">Privacy</a>
          <a href="#" className="hover:text-gray-900">Terms</a>
        </div>
      </div>
    </footer>
  );
}
