import { useState } from 'react';

// Import semua gambar proyek
import portfolioImage from '../assets/images/Portofolio.png';
import webProjectImage from '../assets/images/EL-WebProject.png';
import elCardImage from '../assets/images/EL-Card.png';
import todoListImage from '../assets/images/To-Do_List.png';
import lunchcraftImage from '../assets/images/LunchCraft-TernaryJunction.jpg';

// Data proyek yang telah diperbarui
const projectsData = [
  {
    id: 1,
    title: 'Portofolio Website',
    description: 'Inilah Portofolio Website pertama saya!',
    technologies: ['React', 'Tailwind', 'Vite'],
    image: portfolioImage,
    link: null,
  },
  {
    id: 2,
    title: 'Web Project',
    description: 'Proyek website untuk tugas kuliah',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: webProjectImage,
    link: 'https://el05el.github.io/EL-webproject/',
  },
  {
    id: 3,
    title: 'EL Card',
    description: 'Kartu identitas digital',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: elCardImage,
    link: 'https://el05el.github.io/tekweb-teori2/',
  },
  {
    id: 4,
    title: 'To-Do List',
    description: 'Aplikasi daftar tugas sederhana',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: todoListImage,
    link: 'https://el05el.github.io/tekweb-prak3/',
  },
  {
    id: 5,
    title: 'LunchCraft by TernaryJunction',
    description:
      'Aplikasi rekomendasi box makan siang dengan personalisasi menu',
    technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js'],
    image: lunchcraftImage,
    link: null,
  },
];

function Projects() {
  const [showLunchCraftModal, setShowLunchCraftModal] = useState(false);

  const handleDetailClick = (project) => {
    if (project.link) {
      window.open(project.link, '_blank');
    } else if (project.title === 'LunchCraft by TernaryJunction') {
      setShowLunchCraftModal(true);
    } else {
      alert(project.description);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Proyek Saya</h1>
      <p className="text-gray-600 mb-8">
        Koleksi proyek yang telah saya kembangkan selama pembelajaran teknologi
        web
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative overflow-hidden h-48">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button
                onClick={() => handleDetailClick(project)}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-medium flex items-center justify-center gap-2"
              >
                <span>Lihat Detail</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal untuk LunchCraft */}
      {showLunchCraftModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    LunchCraft by TernaryJunction
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Aplikasi rekomendasi box makan siang cerdas
                  </p>
                </div>
                <button
                  onClick={() => setShowLunchCraftModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl p-2 rounded-full hover:bg-gray-100 transition"
                >
                  ✕
                </button>
              </div>

              {/* Gambar utama LunchCraft */}
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={lunchcraftImage}
                  alt="LunchCraft User Interface"
                  className="w-full h-96 object-cover"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-xl mb-3 text-gray-800 flex items-center gap-2">
                      <span className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                        📋
                      </span>
                      Deskripsi Proyek
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      LunchCraft adalah aplikasi rekomendasi box makan siang
                      yang dikembangkan oleh tim TernaryJunction. Aplikasi ini
                      menggunakan algoritma machine learning untuk
                      merekomendasikan menu makan siang yang sehat dan sesuai
                      dengan preferensi pengguna.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-xl mb-3 text-gray-800 flex items-center gap-2">
                      <span className="p-2 bg-green-100 text-green-600 rounded-lg">
                        ✨
                      </span>
                      Fitur Utama
                    </h4>
                    <ul className="space-y-2">
                      {[
                        'Personalized meal recommendations berdasarkan profil kesehatan',
                        'Nutrition tracking dengan analisis kalori dan makronutrien',
                        'Integration dengan layanan food delivery (GrabFood, GoFood)',
                        'Meal planning untuk seminggu ke depan',
                        'Allergy & dietary restriction filters',
                        'Budget tracking and optimization',
                      ].map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-green-500 mt-1">•</span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-xl mb-3 text-gray-800 flex items-center gap-2">
                      <span className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                        🛠️
                      </span>
                      Teknologi yang Digunakan
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {projectsData[4].technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 font-medium rounded-full shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
              
                  </div>

                  <div>
                    <h4 className="font-bold text-xl mb-3 text-gray-800 flex items-center gap-2">
                      <span className="p-2 bg-red-100 text-red-600 rounded-lg">
                        👥
                      </span>
                      Tim Pengembang
                    </h4>
                    <p className="text-gray-700">
                      <strong>TernaryJunction</strong> - Tim mahasiswa Sistem
                      Informasi UAD yang terdiri dari 3 anggota
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-gray-200 flex justify-between items-center">
                <div className="text-gray-600 text-sm">
                  <p>
                    Untuk informasi lebih lanjut tentang proyek ini, hubungi
                    saya melalui halaman kontak
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowLunchCraftModal(false)}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
                  >
                    Tutup
                  </button>
                  <button
                    onClick={() =>
                      window.open('https://github.com/EL05EL', '_blank')
                    }
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition font-medium"
                  >
                    Lihat GitHub
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistik Proyek */}
      <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Statistik Proyek
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">5</div>
            <div className="text-gray-600">Total Proyek</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">4</div>
            <div className="text-gray-600">Telah Dipublikasi</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">1</div>
            <div className="text-gray-600">Dalam Pengembangan</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">3+</div>
            <div className="text-gray-600">Teknologi Dikuasai</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
