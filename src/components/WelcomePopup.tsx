import React, { useState } from 'react';
import { X, TrendingUp } from 'lucide-react';

interface WelcomePopupProps {
  onClose: () => void;
}

const WelcomePopup: React.FC<WelcomePopupProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('User data:', formData);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black border border-white/20 rounded-2xl p-8 max-w-md w-full relative transform animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-black" />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent mb-2">
            Bienvenue !
          </h2>
          <p className="text-gray-400 text-sm">
            Rejoignez notre communauté d'investisseurs et entrepreneurs africains
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Votre nom complet"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200"
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Votre email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200"
            />
          </div>
          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Votre numéro de téléphone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200"
            />
          </div>
          <div>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200"
            >
              <option value="" className="bg-gray-900">Sélectionnez votre pays</option>
              <option value="CI" className="bg-gray-900">Côte d'Ivoire</option>
              <option value="SN" className="bg-gray-900">Sénégal</option>
              <option value="MA" className="bg-gray-900">Maroc</option>
              <option value="TN" className="bg-gray-900">Tunisie</option>
              <option value="CM" className="bg-gray-900">Cameroun</option>
              <option value="BF" className="bg-gray-900">Burkina Faso</option>
              <option value="ML" className="bg-gray-900">Mali</option>
              <option value="TG" className="bg-gray-900">Togo</option>
              <option value="BJ" className="bg-gray-900">Bénin</option>
              <option value="GH" className="bg-gray-900">Ghana</option>
              <option value="NG" className="bg-gray-900">Nigeria</option>
              <option value="KE" className="bg-gray-900">Kenya</option>
              <option value="ZA" className="bg-gray-900">Afrique du Sud</option>
              <option value="AE" className="bg-gray-900">Émirats Arabes Unis</option>
              <option value="FR" className="bg-gray-900">France</option>
              <option value="CA" className="bg-gray-900">Canada</option>
              <option value="US" className="bg-gray-900">États-Unis</option>
              <option value="OTHER" className="bg-gray-900">Autre</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-400 to-orange-600 text-black font-semibold py-3 px-6 rounded-lg hover:from-amber-500 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
          >
            Rejoindre la communauté
          </button>
        </form>
      </div>
    </div>
  );
};

export default WelcomePopup;