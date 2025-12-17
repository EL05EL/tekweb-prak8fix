import { useNavigate } from 'react-router-dom';

// Import gambar untuk beranda
import ternaryTeamPhoto from '../assets/images/TernaryJunction-members.jpg';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">Halo, Saya Grandy!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Mahasiswa Sistem Informasi UAD Semester 3
        </p>
        <button
          onClick={() => navigate('/projects')}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Lihat Proyek Saya
        </button>
      </section>

      {/* Tentang Saya */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-6">Tentang Saya</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-700 mb-4">
              Saya seorang mahasiswa semester 3 Sistem Informasi UAD. Portofolio
              ini saya buat sebagai bagian dari tugas praktikum teknologi web!
            </p>
          </div>
          <div className="rounded-lg h-64 overflow-hidden shadow-lg">
            <img
              src={ternaryTeamPhoto}
              alt="Ternary Junction Members"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
