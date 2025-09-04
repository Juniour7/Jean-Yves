import React from 'react';
import { Award, Briefcase, GraduationCap, Target } from 'lucide-react';

const Biographie = () => {
  const experiences = [
    {
      title: 'Senior Customer Marketing Manager / Senior Data Scientist',
      company: 'OSN',
      description: 'Responsable du marketing client et des initiatives en data science pour un grand groupe média et divertissement à Dubaï.',
      period: 'Actuel'
    },
    {
      title: 'Data Science Manager (Freelance)',
      company: 'OSN',
      description: 'A fourni une expertise en data science et analyses avancées en freelance avant de rejoindre OSN à temps plein.',
      period: '2023'
    },
    {
      title: 'Senior Data Scientist',
      company: 'Publicis Media',
      description: 'Réalisait des modèles économétriques, des analyses d\'attribution et des solutions d\'analytics digitales pour l\'un des leaders mondiaux de la publicité.',
      period: '2022'
    },
    {
      title: 'Data Scientist',
      company: 'Atos',
      description: 'Réalisait du data mining, des tableaux de bord KPI, des analyses de ROI et l\'optimisation de campagnes pour des clients de la grande distribution et de l\'agroalimentaire.',
      period: '2021'
    },
    {
      title: 'Data Analyst',
      company: 'SFR',
      description: 'Analysait les données CRM, optimisait les campagnes multicanales et améliorait le ROI pour l\'opérateur télécom français.',
      period: '2020'
    },
    {
      title: 'Data Scientist',
      company: 'Bouygues Telecom Entreprises',
      description: 'Conçu des outils analytiques et de segmentation clients pour renforcer la fidélisation B2B et la performance des campagnes.',
      period: '2019'
    }
  ];

  const achievements = [
    {
      title: 'Club Business Elite',
      description: 'Lancement et développement d\'un groupe englobant plusieurs activités stratégiques, dont Dabali Xpress, Akwa Park, Akwa Lodge et CIA Transports & Logistics.',
      icon: Award
    },
    {
      title: 'CIA Capital Invest',
      description: 'Mobilisation de plus d\'1 milliard FCFA pour financer l\'expansion de Dabali Xpress en Côte d\'Ivoire.',
      icon: Target
    },
    {
      title: 'L\'Investisseur Africain',
      description: 'Création d\'une plateforme médiatique à forte audience, promouvant l\'entrepreneuriat et l\'investissement en Afrique.',
      icon: GraduationCap
    },
    {
      title: 'Easybox Logistics Company',
      description: 'Co-fondateur d\'une startup logistique innovante basée à Dubaï.',
      icon: Briefcase
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                  Jean-Yves Souhony
                </span>
                <br />
                <span className="text-white">BRAGBO</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Entrepreneur visionnaire, expert en data science et promoteur des opportunités d'investissement en Afrique et à l'international.
              </p>
            </div>
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-600 rounded-3xl blur-2xl opacity-30"></div>
                <img
                  src="/Yves 1.jpg"
                  alt="Jean-Yves Souhony BRAGBO"
                  className="relative z-10 w-full h-full object-cover rounded-3xl border-4 border-white/20"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Parcours
              </span>
            </h2>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 border border-white/10">
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Jean-Yves Souhony BRAGBO est un entrepreneur et expert en data science, passionné par l'innovation et le développement des affaires en Afrique et à l'international. Fort d'une solide expérience dans les télécommunications, le marketing et la finance, il a occupé des postes stratégiques au sein de grandes entreprises telles que Bouygues Telecom, SFR, Atos, Publicis Media et OSN à Dubaï, où il a piloté des projets de transformation digitale et d'analyse de données à grande échelle.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Visionnaire et bâtisseur, il est aujourd'hui à la tête de plusieurs entreprises, dont Club Business Elite, CIA Capital Invest, Easybox Logistics Company et Négoce Trading Africa, qu'il dirige avec l'ambition de créer des solutions concrètes et durables pour répondre aux besoins du marché africain et mondial.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Réalisations Notables
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Des projets qui transforment l'écosystème entrepreneurial africain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-white/10 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400/20 to-orange-600/20 rounded-2xl flex items-center justify-center group-hover:from-amber-400/30 group-hover:to-orange-600/30 transition-all duration-300">
                    <achievement.icon className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">
                Expérience Professionnelle
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Plus de 10 ans d'expertise en data science et leadership dans des multinationales
            </p>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 md:p-8 border border-white/10 hover:border-amber-400/50 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <p className="text-amber-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 text-sm bg-white/10 px-3 py-1 rounded-full mt-2 md:mt-0 self-start md:self-center">
                    {exp.period}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Biographie;