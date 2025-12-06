// DigitalSkillers.jsx
import React, { useState, useEffect } from "react";
import {
  UserOutlined,
  LineChartOutlined,
  BulbOutlined,
  MessageOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ProjectOutlined,
  SearchOutlined,
  CloudUploadOutlined,
  RobotOutlined,
  GlobalOutlined,
  MoneyCollectOutlined,
  AppstoreOutlined,
  CheckOutlined,
  TeamOutlined,
  MailOutlined,
  TwitterOutlined,
  FacebookOutlined,
  LinkedinOutlined,
  ApiOutlined,
  ToolOutlined,
  BankOutlined,
  ProfileOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  SolutionOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";

const PageAccueil = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const mobileMenu = document.getElementById("mobileMenu");
      const mobileMenuButton = document.getElementById("mobileMenuButton");

      if (
        mobileMenu &&
        !mobileMenu.contains(event.target) &&
        mobileMenuButton &&
        !mobileMenuButton.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const toggleMobileMenu = (e) => {
    e.stopPropagation();
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="bg-gray-50 font-poppins">
      {/* Main Hero Section */}
      <div className="main-section">
        <div
          className="relative bg-cover bg-center bg-no-repeat min-h-screen"
          style={{ backgroundImage: "url('./bgImage.jpg')" }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-[#0f1c2e]/70"></div>

          <section className="relative flex flex-col items-center w-full py-8 lg:py-4">
            {/* Hero Content */}
            <div className="max-w-7xl w-full px-4 mt-12 lg:mt-24">
              <div className="max-w-3xl">
                <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-white leading-tight lg:leading-snug text-left">
                  Simplify Digital Talent Management with Our SaaS Solution
                </h1>

                <p className="text-xl lg:text-2xl mb-10 text-white leading-relaxed max-w-3xl text-left">
                  A professional platform to manage profiles, skills,
                  collaborations, and documents all in one place.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <NavLink
                    to="/SkillId"
                    className="bg-cyan border-none py-3 px-6 rounded-full text-base font-bold cursor-pointer transition-all duration-300 hover:opacity-80 hover:shadow-lg text-center text-darkblue w-full sm:w-auto"
                  >
                    Create Your Skill ID
                  </NavLink>

                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSeqJ1vxwi2K1fDJFnaOf4gR0Q32qZQzhrnGjKXxcvvJa-AxpQ/viewform?usp=header"
                    className="bg-white border-none py-3 px-6 rounded-full text-lg font-semibold cursor-pointer transition-all duration-300 hover:opacity-90 hover:shadow-lg text-center w-full sm:w-auto"
                    style={{ backgroundColor: "white", color: "#0f1c2e" }}
                  >
                    For Companies
                  </a>

                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSe4h0ickgMPr2HqnDCRD0g7LGQFjEmFG8ejF3yVx8IN-x6qkw/viewform?usp=header"
                    className="bg-transparent border-2 border-white text-white py-3 px-6 rounded-full text-lg font-semibold cursor-pointer transition-all duration-300 hover:bg-white hover:text-[#0f1c2e] text-center w-full sm:w-auto"
                    style={{ color: "white" }}
                  >
                    For Skillers
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* What Digital Skillers Does Section */}
      <section className="py-16 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title center text-3xl lg:text-4xl font-bold text-darkblue mb-4">
              What Digital Skillers Does
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Digital Skillers is a SaaS platform built for digital talent
              management. We help companies identify the right profiles and
              structure their collaborations using intelligent, streamlined
              tools:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl feature-card"
              >
                <div className="benefit-icon">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-darkblue mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg font-semibold text-darkblue">
              No intermediaries. No commissions.
            </p>
            <p className="text-gray-600">
              Just a professional tool designed to simplify talent management.
            </p>
          </div>
        </div>
      </section>

      {/* For Digital Professionals Section */}
      <section className="py-16 bg-gray-50" id="forProfessionals">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-stretch gap-12">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <h2 className="section-title text-3xl lg:text-4xl font-bold text-darkblue mb-6">
                For Digital Professionals
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Develop your professional identity with the Skill ID, a complete
                space to showcase your skills, experiences and achievements.
              </p>

              <div className="space-y-4">
                {professionalBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircleOutlined className="text-cyan mt-1 mr-3" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-lg font-medium text-darkblue">
                Your Skill ID becomes your digital professional identity card.
              </p>

              <div className="mt-8">
                <NavLink
                  to="/SkillId"
                  className="bg-cyan text-darkblue py-3 px-6 rounded-full font-medium inline-block transition-all duration-300 hover:opacity-80 hover:shadow-lg"
                >
                  Create my Skill ID
                </NavLink>
              </div>
            </div>

            <div className="lg:w-1/2">
              <img
                src="./freelancers.jpg"
                alt="Skill ID"
                className="rounded-xl shadow-lg w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* For Companies Section */}
      <section className="py-16 bg-white" id="forCompanies">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse items-stretch gap-12">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <h2 className="section-title text-3xl lg:text-4xl font-bold text-darkblue mb-6">
                For Companies
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Access a complete digital talent management tool: analysis,
                selection, organization, documentation and work control.
              </p>

              <div className="space-y-4">
                {companyBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircleOutlined className="text-cyan mt-1 mr-3" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-lg font-medium text-darkblue">
                A complete system, designed for modern HR teams, startups, SMEs
                and large organizations.
              </p>

              <div className="mt-8">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeqJ1vxwi2K1fDJFnaOf4gR0Q32qZQzhrnGjKXxcvvJa-AxpQ/viewform?usp=header"
                  className="bg-cyan text-darkblue py-3 px-6 rounded-full font-medium inline-block transition-all duration-300 hover:opacity-80 hover:shadow-lg"
                >
                  Company Access
                </a>
              </div>
            </div>

            <div className="lg:w-1/2">
              <img
                src="./employers.webp"
                alt="Companies"
                className="rounded-xl shadow-lg w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Digital Skillers? Section */}
      <section className="py-16 bg-darkblue text-white" id="whyUs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Digital Skillers?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyReasons.map((reason, index) => (
              <div
                key={index}
                className="bg-white/10 p-6 rounded-xl backdrop-blur-sm"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-cyan flex items-center justify-center mr-4">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{reason.title}</h3>
                </div>
                <p className="text-gray-200">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works? Section */}
      <section className="py-16 bg-white" id="howItWorks">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title center text-3xl lg:text-4xl font-bold text-darkblue mb-4">
              How It Works?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="step-number">{step.number}</div>
                <h3 className="text-xl font-semibold text-darkblue mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50" id="mission">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title center text-3xl lg:text-4xl font-bold text-darkblue mb-6">
            Mission
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Our mission is to build the first all-in-one solution dedicated to
            digital skills management.
          </p>
          <p className="text-lg text-gray-600 mb-8">
            We want to enable companies worldwide to identify the right talents,
            collaborate easily and automate everything administrative.
          </p>
          <p className="text-xl font-semibold text-darkblue">
            Digital Skillers makes talent management faster, clearer and
            smarter.
          </p>
        </div>
      </section>

      <section className="py-16 bg-darkblue text-white" id="getStarted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to transform your talent management?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join Digital Skillers today and discover how our SaaS platform can
            simplify your recruitment and collaboration processes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#"
              className="bg-cyan text-darkblue py-3 px-8 rounded-full font-medium transition-all duration-300 hover:opacity-80 hover:shadow-lg"
            >
              Get Started Now
            </a>
            <a
              href="#"
              className="bg-transparent border-2 border-white text-white py-3 px-8 rounded-full font-medium transition-all duration-300 hover:bg-white hover:text-darkblue"
            >
              Request a Demo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer />
    </div>
  );
};

// Data arrays with Ant Design icons
const features = [
  {
    icon: <TeamOutlined className="text-cyan text-xl" />,
    title: "Centralized professional profiles",
    description:
      "All your profiles and skills in one organized and accessible place.",
  },
  {
    icon: <LineChartOutlined className="text-cyan text-xl" />,
    title: "Evaluation and scoring system",
    description: "Evaluate and score skills to identify the best talents.",
  },
  {
    icon: <BulbOutlined className="text-cyan text-xl" />,
    title: "Intelligent matching",
    description: "Identify relevant skills through our advanced algorithm.",
  },
  {
    icon: <MessageOutlined className="text-cyan text-xl" />,
    title: "Integrated messaging",
    description:
      "Communicate directly with talents without leaving the platform.",
  },
  {
    icon: <FileTextOutlined className="text-cyan text-xl" />,
    title: "Automatic document generation",
    description: "Contracts, invoices and documents generated automatically.",
  },
  {
    icon: <ProjectOutlined className="text-cyan text-xl" />,
    title: "Project progress tracking",
    description:
      "Track in real time the progress of all your projects and deliverables.",
  },
];

const professionalBenefits = [
  "Smart CV creation",
  "Public and shareable professional profile",
  "Skills portfolio",
  "ATS-friendly PDF export",
  "Tracking of collaborations and projects",
  "Messaging with organizations",
];

const companyBenefits = [
  "Search for talents using advanced filters",
  "Publish professional needs",
  "Receive suggestions via our AI matching",
  "Analyze profiles through scoring and evaluations",
  "Automatically generate administrative documents",
  "Track project progress and deliverables",
];

const whyReasons = [
  {
    icon: <AppstoreOutlined className="text-darkblue text-xl" />,
    title: "1. A complete SaaS tool",
    description:
      "Everything is integrated: profiles, CVs, documents, discussions, project tracking.",
  },
  {
    icon: <MoneyCollectOutlined className="text-darkblue text-xl" />,
    title: "2. No commissions",
    description:
      "Your organization manages its collaborations directly, without per-project fees.",
  },
  {
    icon: <GlobalOutlined className="text-darkblue text-xl" />,
    title: "3. A global pool of digital talent",
    description: "Verified profiles from different countries and sectors.",
  },
  {
    icon: <RobotOutlined className="text-darkblue text-xl" />,
    title: "4. AI & automation",
    description:
      "Automatic matching, intelligent scoring, document generation.",
  },
];

const steps = [
  {
    number: "1",
    title: "Create your space",
    description: "Company or talent, you create your account and profile.",
  },
  {
    number: "2",
    title: "Define your needs",
    description: "Skills sought, projects to structure, documents to generate.",
  },
  {
    number: "3",
    title: "Collaborate and track",
    description: "Messaging, milestones, documents: everything is integrated.",
  },
  {
    number: "4",
    title: "Automate your administration",
    description:
      "Contracts, invoices, purchase orders — generated automatically.",
  },
];

export default PageAccueil;
