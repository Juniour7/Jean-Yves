import React from 'react';
import { Building2, TrendingUp, Users, Heart, Globe, Briefcase } from 'lucide-react';

const Entreprise = () => {
  const businesses = [
    {
      title: 'Club Business Elite',
      role: 'Fondateur & CEO',
      description: 'Dirige plusieurs entreprises regroupées sous Club Business Elite, dont CIA Transports & Logistics, Akwa Park, Akwa Lodge et Dabali Xpress.',
      icon: Building2,
      color: 'from-amber-400 to-orange-600'
    },
    {
      title: 'CIA Capital Invest',
      role: 'Fondateur & CEO',
      description: 'À la tête d\'une société d\'investissement ayant mobilisé 1 milliard FCFA pour soutenir l\'expansion de Dabali Xpress en Côte d\'Ivoire.',
      icon: TrendingUp,
      color: 'from-emerald-400 to-teal-600'
    },
    {
      title: 'L\'Investisseur Africain',
      role: 'Fondateur',
      description: 'Créateur d\'une plateforme dédiée à la promotion des opportunités d\'affaires et d\'investissement en Afrique.',
      icon: Globe,
      color: 'from-blue-400 to-indigo-600'
    },
    {
      title: 'Easybox Logistics Company',
      role: 'Co-Fondateur & CEO',
      description: 'Co-fondateur d\'une entreprise logistique basée à Dubaï, spécialisée dans des solutions innovantes de transport et de livraison.',
      icon: Briefcase,
      color: 'from-purple-400 to-pink-600'
    }
  ];

  const socialCauses = [
    {
      title: 'Éducation Entrepreneuriale',
      description: 'Formation et mentorat des jeunes entrepreneurs africains à travers des programmes dédiés.',
      impact: '500+ entrepreneurs formés',
      icon: Users
    },
    {
      title: 'Développement Durable',
      description: 'Promotion d\'investissements responsables et de projets respectueux de l\'environnement.',
      impact: '15 projets verts financés',
      icon: Heart
    },
    {
      title: 'Innovation Technologique',
      description: 'Soutien aux startups africaines dans le domaine de la technologie et de l\'innovation.',
      impact: '25 startups accompagnées',
      icon: TrendingUp
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Entreprises
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Un écosystème d'entreprises innovantes au service du développement économique africain
            </p>
          </div>
        </div>
      </section>

      {/* Businesses Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Portfolio d'Entreprises
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Des entreprises diversifiées créant de la valeur à travers l'Afrique et le Moyen-Orient
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {businesses.map((business, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border border-white/10 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-start space-x-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${business.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <business.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="mb-2">
                      <span className="text-sm font-medium text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full">
                        {business.role}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
                      {business.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {business.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Causes */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Impact Social
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Nos initiatives pour un développement durable et inclusif de l'Afrique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {socialCauses.map((cause, index) => (
              <div
                key={index}
                className="group text-center bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-white/10 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-amber-400/20 to-orange-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-amber-400/30 group-hover:to-orange-600/30 transition-all duration-300">
                  <cause.icon className="w-10 h-10 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
                  {cause.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {cause.description}
                </p>
                <div className="text-amber-400 font-semibold text-lg">
                  {cause.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Entreprise;