import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo dengan nama */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center group-hover:from-blue-700 group-hover:to-purple-700 transition-all">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Grandy</h1>
              <p className="text-xs text-gray-500">Student Developer</p>
            </div>
          </Link>

          {/* Menu Navigasi */}
          <div className="flex gap-1">
            <Link
              to="/"
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                location.pathname === '/'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              Beranda
            </Link>
            <Link
              to="/projects"
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                location.pathname === '/projects'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              Proyek
            </Link>
            <Link
              to="/contact"
              className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                location.pathname === '/contact'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              Kontak
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
