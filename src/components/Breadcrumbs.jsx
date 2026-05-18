import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <nav className="flex mb-8" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="inline-flex items-center text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-zinc-950 transition-colors"
          >
            <Home size={12} className="mr-2" />
            Home
          </Link>
        </li>
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;

          // Format value for display (e.g., replace hyphens with spaces)
          const displayValue = value.replace(/-/g, ' ');

          return (
            <li key={to}>
              <div className="flex items-center">
                <ChevronRight size={12} className="text-zinc-300 mx-1" />
                {last ? (
                  <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-950 truncate max-w-[150px] md:max-w-none">
                    {displayValue}
                  </span>
                ) : (
                  <Link
                    to={to}
                    className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-zinc-950 transition-colors"
                  >
                    {displayValue}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
