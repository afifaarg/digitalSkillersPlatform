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
  ];

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      {/* Section Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Connectez-vous avec les meilleurs{" "}
              <span className="text-yellow-400">Freelances</span> et{" "}
              <span className="text-yellow-400">Employeurs</span>
            </h1>
            <p className="text-xl mb-8 opacity-90">
              DigitalSkillers crée le lien entre les talents indépendants et les
              entreprises à la recherche de compétences digitales d'exception.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 px-6 rounded-lg transition duration-300">
                <SearchOutlined className="mr-2" />
                Trouver un talent
              </button>
              <button className="flex items-center bg-white hover:bg-gray-100 text-blue-600 font-medium py-3 px-6 rounded-lg transition duration-300">
                <FileTextOutlined className="mr-2" />
                Trouver un projet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Fonctionnalités */}
      <section className="bg-white py-16 text-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">
            Nos fonctionnalités
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">
            Découvrez tout ce que notre plateforme offre pour faciliter votre
            collaboration
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 hover:bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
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
    </div>
  );
};

export default HeroSection;
