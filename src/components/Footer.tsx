import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, TrendingUp } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: 'https://fb.me/LinvestisseurAfricain', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com/linvestisseurafricain', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/sbragbo/', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://www.youtube.com/@linvestisseurafricain', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-black" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                L'Investisseur Africain
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Plateforme dédiée à la promotion des opportunités d'affaires et d'investissement en Afrique.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Navigation</h4>
            <div className="space-y-2">
              {['Accueil', 'Entreprise', 'Biographie', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`/${item.toLowerCase() === 'accueil' ? '' : item.toLowerCase()}`}
                  className="block text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Suivez-nous</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-amber-400/20 hover:text-amber-400 transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 L'Investisseur Africain. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;