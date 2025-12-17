import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="text-center py-20">
                <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-8">
                  Halaman Tidak Ditemukan
                </p>
                <a
                  href="/"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Kembali ke Beranda
                </a>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold">Grandy's Portfolio</h3>
              <p className="text-gray-400 mt-2">
                Mahasiswa Sistem Informasi UAD
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://github.com/EL05EL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition"
              >
                GitHub
              </a>
              <a
                href="https://instagram.com/_l.dyyy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition"
              >
                Instagram
              </a>
              <a
                href="/contact"
                className="text-gray-300 hover:text-white transition"
              >
                Kontak
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-400 text-sm">
            <p>
              &copy; 2024 Grandy. Dibuat dengan React, Tailwind CSS, dan Vite.
            </p>
            <p className="mt-1">
              Portofolio ini merupakan bagian dari tugas praktikum teknologi web
              UAD.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
