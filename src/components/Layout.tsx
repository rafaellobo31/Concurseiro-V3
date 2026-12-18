import { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { CarregandoPagina } from './CarregandoPagina';

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<CarregandoPagina />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between gap-3 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Concurseiro. Questões criadas por IA podem conter erros; confira sempre o edital e a legislação.</p>
          <Link to="/planos" className="font-semibold text-indigo-600 hover:underline">Planos</Link>
        </div>
      </footer>
    </div>
  );
}
