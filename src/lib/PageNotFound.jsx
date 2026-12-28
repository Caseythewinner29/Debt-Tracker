import { Link, useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-800">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-7xl font-light text-stone-300">404</h1>
            <div className="h-0.5 w-16 bg-stone-200 mx-auto"></div>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-medium">Page Not Found</h2>
            <p className="text-stone-500 leading-relaxed">
              The page <span className="font-medium text-stone-700">"{pageName}"</span> could not be found in this application.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
      <footer className="px-4 pb-10 pt-4 text-center">
        <p className="text-xs text-stone-400">
          © {new Date().getFullYear()} Casey Goldstein. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
