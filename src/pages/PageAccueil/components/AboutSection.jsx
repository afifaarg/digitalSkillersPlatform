// components/AboutSection.js
import React from "react";
import { Row, Col, Button, List } from "antd";
import { CheckOutlined, ArrowRightOutlined } from "@ant-design/icons";

const AboutSection = () => {
  const features = [
    "Vetted professionals with proven skills",
    "Secure payment and project management",
    "Dedicated support throughout your project",
  ];

  return (
    <>
      <section className="py-16 bg-white">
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
            <div className="bg-gray-50 p-6 rounded-xl feature-card">
              <div className="benefit-icon">
                <i className="fas fa-users text-cyan text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-darkblue mb-3">
                Centralized professional profiles
              </h3>
              <p className="text-gray-600">
                All your profiles and skills in one organized and accessible
                place.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl feature-card">
              <div className="benefit-icon">
                <i className="fas fa-chart-line text-cyan text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-darkblue mb-3">
                Evaluation and scoring system
              </h3>
              <p className="text-gray-600">
                Evaluate and score skills to identify the best talents.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl feature-card">
              <div className="benefit-icon">
                <i className="fas fa-brain text-cyan text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-darkblue mb-3">
                Intelligent matching
              </h3>
              <p className="text-gray-600">
                Identify relevant skills through our advanced algorithm.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl feature-card">
              <div className="benefit-icon">
                <i className="fas fa-comments text-cyan text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-darkblue mb-3">
                Integrated messaging
              </h3>
              <p className="text-gray-600">
                Communicate directly with talents without leaving the platform.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl feature-card">
              <div className="benefit-icon">
                <i className="fas fa-file-contract text-cyan text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-darkblue mb-3">
                Automatic document generation
              </h3>
              <p className="text-gray-600">
                Contracts, invoices and documents generated automatically.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl feature-card">
              <div className="benefit-icon">
                <i className="fas fa-tasks text-cyan text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-darkblue mb-3">
                Project progress tracking
              </h3>
              <p className="text-gray-600">
                Track in real time the progress of all your projects and
                deliverables.
              </p>
            </div>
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

      <section className="py-16 bg-gray-50">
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
                <div className="flex items-start">
                  <i className="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">Smart CV creation</p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Public and shareable professional profile
                  </p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">Skills portfolio</p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">ATS-friendly PDF export</p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Tracking of collaborations and projects
                  </p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">Messaging with organizations</p>
                </div>
              </div>

              <p class="mt-6 text-lg font-medium text-darkblue">
                Your Skill ID becomes your digital professional identity card.
              </p>

              <div class="mt-8">
                <a
                  href="./cvMaker.html"
                  class="bg-cyan text-darkblue py-3 px-6 rounded-full font-medium inline-block transition-all duration-300 hover:opacity-80 hover:shadow-lg"
                >
                  Create my Skill ID
                </a>
              </div>
            </div>

            <div class="lg:w-1/2">
              <img
                src="./freelancers.jpg"
                alt="Skill ID"
                class="rounded-xl shadow-lg w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section class="py-16 bg-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col lg:flex-row-reverse items-stretch gap-12">
            <div class="lg:w-1/2 flex flex-col justify-center">
              <h2 class="section-title text-3xl lg:text-4xl font-bold text-darkblue mb-6">
                For Companies
              </h2>
              <p class="text-lg text-gray-600 mb-6">
                Access a complete digital talent management tool: analysis,
                selection, organization, documentation and work control.
              </p>

              <div class="space-y-4">
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Search for talents using advanced filters
                  </p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">Publish professional needs</p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Receive suggestions via our AI matching
                  </p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Analyze profiles through scoring and evaluations
                  </p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Automatically generate administrative documents
                  </p>
                </div>
                <div class="flex items-start">
                  <i class="fas fa-check text-cyan mt-1 mr-3"></i>
                  <p class="text-gray-700">
                    Track project progress and deliverables
                  </p>
                </div>
              </div>

              <p class="mt-6 text-lg font-medium text-darkblue">
                A complete system, designed for modern HR teams, startups, SMEs
                and large organizations.
              </p>

              <div class="mt-8">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeqJ1vxwi2K1fDJFnaOf4gR0Q32qZQzhrnGjKXxcvvJa-AxpQ/viewform?usp=header"
                  class="bg-cyan text-darkblue py-3 px-6 rounded-full font-medium inline-block transition-all duration-300 hover:opacity-80 hover:shadow-lg"
                >
                  Company Access
                </a>
              </div>
            </div>

            <div class="lg:w-1/2">
              <img
                src="./employers.webp"
                alt="Companies"
                class="rounded-xl shadow-lg w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section class="py-16 bg-darkblue text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="text-3xl lg:text-4xl font-bold mb-4">
              Why Digital Skillers?
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 rounded-full bg-cyan flex items-center justify-center mr-4">
                  <i class="fas fa-cubes text-darkblue text-xl"></i>
                </div>
                <h3 class="text-xl font-semibold">1. A complete SaaS tool</h3>
              </div>
              <p class="text-gray-200">
                Everything is integrated: profiles, CVs, documents, discussions,
                project tracking.
              </p>
            </div>

            <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 rounded-full bg-cyan flex items-center justify-center mr-4">
                  <i class="fas fa-money-bill-wave text-darkblue text-xl"></i>
                </div>
                <h3 class="text-xl font-semibold">2. No commissions</h3>
              </div>
              <p class="text-gray-200">
                Your organization manages its collaborations directly, without
                per-project fees.
              </p>
            </div>

            <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 rounded-full bg-cyan flex items-center justify-center mr-4">
                  <i class="fas fa-globe text-darkblue text-xl"></i>
                </div>
                <h3 class="text-xl font-semibold">
                  3. A global pool of digital talent
                </h3>
              </div>
              <p class="text-gray-200">
                Verified profiles from different countries and sectors.
              </p>
            </div>

            <div class="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 rounded-full bg-cyan flex items-center justify-center mr-4">
                  <i class="fas fa-robot text-darkblue text-xl"></i>
                </div>
                <h3 class="text-xl font-semibold">4. AI & automation</h3>
              </div>
              <p class="text-gray-200">
                Automatic matching, intelligent scoring, document generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2 class="section-title center text-3xl lg:text-4xl font-bold text-darkblue mb-4">
              How It Works?
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="step-number">1</div>
              <h3 class="text-xl font-semibold text-darkblue mb-3">
                Create your space
              </h3>
              <p class="text-gray-600">
                Company or talent, you create your account and profile.
              </p>
            </div>

            <div class="text-center">
              <div class="step-number">2</div>
              <h3 class="text-xl font-semibold text-darkblue mb-3">
                Define your needs
              </h3>
              <p class="text-gray-600">
                Skills sought, projects to structure, documents to generate.
              </p>
            </div>

            <div class="text-center">
              <div class="step-number">3</div>
              <h3 class="text-xl font-semibold text-darkblue mb-3">
                Collaborate and track
              </h3>
              <p class="text-gray-600">
                Messaging, milestones, documents: everything is integrated.
              </p>
            </div>

            <div class="text-center">
              <div class="step-number">4</div>
              <h3 class="text-xl font-semibold text-darkblue mb-3">
                Automate your administration
              </h3>
              <p class="text-gray-600">
                Contracts, invoices, purchase orders — generated automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-16 bg-gray-50">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="section-title center text-3xl lg:text-4xl font-bold text-darkblue mb-6">
            Mission
          </h2>
          <p class="text-lg text-gray-600 mb-6">
            Our mission is to build the first all-in-one solution dedicated to
            digital skills management.
          </p>
          <p class="text-lg text-gray-600 mb-8">
            We want to enable companies worldwide to identify the right talents,
            collaborate easily and automate everything administrative.
          </p>
          <p class="text-xl font-semibold text-darkblue">
            Digital Skillers makes talent management faster, clearer and
            smarter.
          </p>
        </div>
      </section>

      <section class="py-16 bg-darkblue text-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl lg:text-4xl font-bold mb-6">
            Ready to transform your talent management?
          </h2>
          <p class="text-lg mb-8 max-w-2xl mx-auto">
            Join Digital Skillers today and discover how our SaaS platform can
            simplify your recruitment and collaboration processes.
          </p>
          <div class="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#"
              class="bg-cyan text-darkblue py-3 px-8 rounded-full font-medium transition-all duration-300 hover:opacity-80 hover:shadow-lg"
            >
              Get Started Now
            </a>
            <a
              href="#"
              class="bg-transparent border-2 border-white text-white py-3 px-8 rounded-full font-medium transition-all duration-300 hover:bg-white hover:text-darkblue"
            >
              Request a Demo
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;
