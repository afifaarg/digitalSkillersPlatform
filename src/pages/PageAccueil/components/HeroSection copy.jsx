// components/HeroSection.js
import React from "react";
import {
  SearchOutlined,
  FileTextOutlined,
  SafetyOutlined,
  RobotOutlined,
  FileDoneOutlined,
  FileProtectOutlined,
  TeamOutlined,
  UsergroupAddOutlined,
  ReconciliationOutlined,
  ThunderboltOutlined,
  CloudOutlined,
  StarOutlined,
  RocketOutlined,
  BulbOutlined,
  CrownOutlined,
} from "@ant-design/icons";

const HeroSection = () => {
  const features = [
    {
      icon: <SafetyOutlined className="text-3xl text-blue-600" />,
      title: "Résolution de litiges",
      description: "Gestion simplifiée et sécurisée des conflits",
    },
    {
      icon: <RobotOutlined className="text-3xl text-blue-600" />,
      title: "Matching par IA",
      description: "Notre intelligence artificielle trouve le profil idéal",
    },
    {
      icon: <ReconciliationOutlined className="text-3xl text-blue-600" />,
      title: "Facturation",
      description: "Système de paiement automatisé et transparent",
    },
    {
      icon: <FileProtectOutlined className="text-3xl text-blue-600" />,
      title: "Contrats en ligne",
      description: "Documents juridiques sécurisés et signables en ligne",
    },
    {
      icon: <FileDoneOutlined className="text-3xl text-blue-600" />,
      title: "Génération de contrats",
      description: "Créez des contrats personnalisés en quelques clics",
    },
    {
      icon: <TeamOutlined className="text-3xl text-blue-600" />,
      title: "Confidentialité",
      description: "Protection absolue de vos données sensibles",
    },
    {
      icon: <UsergroupAddOutlined className="text-3xl text-blue-600" />,
      title: "Partenariats",
      description: "Étendez votre réseau professionnel",
    },
    {
      icon: <ThunderboltOutlined className="text-3xl text-blue-600" />,
      title: "Notifications intelligentes",
      description: "Alertes personnalisées pour ne rien manquer",
    },
  ];

  // Random decorative icons data
  const decorativeIcons = [
    { icon: <StarOutlined className="text-xl text-yellow-400 opacity-30" />, position: "top-20 left-10" },
    { icon: <CloudOutlined className="text-xl text-white opacity-20" />, position: "top-1/3 right-20" },
    { icon: <RocketOutlined className="text-xl text-white opacity-20" />, position: "bottom-40 left-1/4" },
    { icon: <BulbOutlined className="text-xl text-yellow-400 opacity-20" />, position: "top-1/4 right-1/3" },
    { icon: <CrownOutlined className="text-xl text-white opacity-20" />, position: "bottom-20 right-10" },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white relative overflow-hidden">
      {/* Decorative background icons */}
      {decorativeIcons.map((item, index) => (
        <div key={`dec-${index}`} className={`absolute ${item.position} animate-float`}>
          {item.icon}
        </div>
      ))}

      {/* Section Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Connectez-vous avec les meilleurs{" "}
              <span className="text-yellow-400">Freelances</span> et{" "}
              <span className="text-yellow-400">Employeurs</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
              DigitalSkillers crée le lien entre les talents indépendants et les
              entreprises à la recherche de compétences digitales d'exception.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 px-6 rounded-full transition duration-300 shadow-lg hover:shadow-xl">
                <SearchOutlined className="mr-2" />
                Trouver un talent
              </button>
              <button className="flex items-center bg-white hover:bg-gray-100 text-blue-600 font-medium py-3 px-6 rounded-full transition duration-300 shadow-lg hover:shadow-xl">
                <FileTextOutlined className="mr-2" />
                Trouver un projet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Fonctionnalités */}
      <section className="bg-white py-20 text-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nos fonctionnalités
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez tout ce que notre plateforme offre pour faciliter votre
              collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white hover:bg-blue-50 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col items-center"
              >
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-center mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add some global styles for animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default HeroSection;