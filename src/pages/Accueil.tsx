import React from 'react';
import { Play, ExternalLink, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Accueil = () => {
  const popularInterviews = [
    {
      title: 'Interview avec Stan Zeze',
      url: 'https://youtu.be/WWqok58YT64?si=XojcGS2cjmkGmmyn',
      thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Une conversation inspirante sur l\'entrepreneuriat en Afrique'
    },
    {
      title: 'Interview avec Thione Niang',
      url: 'https://youtu.be/92dk-CU7qoY?si=lCIBk8U6VMO20FSJ',
      thumbnail: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Découvrez les secrets du succès entrepreneurial'
    },
    {
      title: 'Interview avec Sefora Kodjo',
      url: 'https://youtu.be/rcxnhfLHMRY?si=MrawQJMw1PCaWbVm',
      thumbnail: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Leadership féminin et innovation en Afrique'
    }
  ];

  const socialPlatforms = [
    { icon: Facebook, name: 'Facebook', followers: '50K+', href: 'https://fb.me/LinvestisseurAfricain' },
    { icon: Instagram, name: 'Instagram', followers: '75K+', href: 'https://instagram.com/linvestisseurafricain' },
    { icon: Linkedin, name: 'LinkedIn', followers: '25K+', href: 'https://www.linkedin.com/in/sbragbo/' },
    { icon: Youtube, name: 'YouTube', followers: '100K+', href: 'https://www.youtube.com/@linvestisseurafricain' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 bg-[url('/Yves.jpg')] bg-cover bg-center opacity-20"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
                L'Investisseur
              </span>
              <br />
              <span className="text-white">Africain</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Entrepreneur visionnaire, expert en data science et promoteur des opportunités d'investissement en Afrique
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://youtu.be/N-rIofpokhk?si=aUnsTUi0RBLRDA0c"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-amber-400 to-orange-600 text-black px-8 py-4 rounded-full font-semibold text-lg hover:from-amber-500 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Dernier Projet</span>
              </a>
              <a
                href="/contact"
                className="group border-2 border-amber-400 text-amber-400 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-400 hover:text-black transition-all duration-300 transform hover:scale-105"
              >
                Partenariat
              </a>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-gradient-to-br from-amber-400/20 to-orange-600/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-br from-orange-600/20 to-red-600/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </section>

      {/* Latest Project */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Dernier Projet
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Découvrez notre dernière réalisation dans le secteur du tourisme de luxe
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-white/10">
                <div className="aspect-video relative">
                  <img
                    src="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Akwa Luxury Lodge"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <a
                      href="https://youtu.be/N-rIofpokhk?si=aUnsTUi0RBLRDA0c"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    >
                      <Play className="w-8 h-8 text-black ml-1" />
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Le tour d'Akwa Luxury Lodge</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Une immersion exclusive dans notre projet de tourisme de luxe, 
                    alliant innovation, durabilité et excellence africaine.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Interviews */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Interviews Populaires
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Rencontrez les leaders qui façonnent l'avenir de l'Afrique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularInterviews.map((interview, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={interview.thumbnail}
                    alt={interview.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center">
                      <Play className="w-6 h-6 text-black ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">
                    {interview.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {interview.description}
                  </p>
                  <a
                    href={interview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-amber-400 hover:text-orange-500 transition-colors duration-200"
                  >
                    <span className="text-sm font-medium">Regarder</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Suivez-nous
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Restez connecté avec notre communauté sur toutes les plateformes
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {socialPlatforms.map((platform, index) => (
              <a
                key={index}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-center hover:from-amber-400/10 hover:to-orange-600/10 border border-white/10 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400/20 to-orange-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-amber-400/30 group-hover:to-orange-600/30 transition-all duration-300">
                  <platform.icon className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
                  {platform.name}
                </h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                  {platform.followers} abonnés
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Accueil;