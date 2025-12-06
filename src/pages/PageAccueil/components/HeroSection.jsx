import React, { useState } from "react";

const HeroSection = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { label: "Home", href: "#" },
    { label: "About us", href: "#" },
    { label: "Services", href: "#" },
    { label: "Contact us", href: "#" },
    {
      label: "HER Skills",
      href: "#",
      className:
        "bg-white px-5 py-2.5 rounded-full text-base font-bold no-underline transition-all duration-300 hover:opacity-80 text-[#0f1c2e]",
    },
  ];

  const buttonLinks = [
    {
      text: "Create Your Skill ID",
      href: "./cvMaker.html",
      className:
        "bg-cyan border-none py-3 px-6 rounded-full text-base font-medium cursor-pointer transition-all duration-300 hover:opacity-80 hover:shadow-lg text-center text-darkblue w-full sm:w-auto",
    },
    {
      text: "For Companies",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSeqJ1vxwi2K1fDJFnaOf4gR0Q32qZQzhrnGjKXxcvvJa-AxpQ/viewform?usp=header",
      className:
        "bg-white border-none py-3 px-6 rounded-full text-lg font-semibold cursor-pointer transition-all duration-300 hover:opacity-90 hover:shadow-lg text-center text-[#0f1c2e] w-full sm:w-auto",
    },
    {
      text: "For Skillers",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSe4h0ickgMPr2HqnDCRD0g7LGQFjEmFG8ejF3yVx8IN-x6qkw/viewform?usp=header",
      className:
        "bg-transparent border-2 border-white text-white py-3 px-6 rounded-full text-lg font-semibold cursor-pointer transition-all duration-300 hover:bg-white hover:text-[#0f1c2e] text-center w-full sm:w-auto",
    },
  ];

  return (
    <div className="main-section">
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen"
        style={{ backgroundImage: "url('./bgImage.jpg')" }}
      >
        {/* Overlay gris-bleu */}
        <div className="absolute inset-0 bg-[#0f1c2e]/70"></div>

        <section className="relative flex flex-col items-center w-full py-8 lg:py-4">
          {/* Improved Content Section with better alignment */}
          <div className="max-w-7xl w-full px-4 mt-12 lg:mt-24">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-white leading-tight lg:leading-snug text-left">
                Simplify Digital Talent Management with Our SaaS Solution
              </h1>

              <p className="text-xl lg:text-2xl mb-10 text-white leading-relaxed max-w-3xl text-left">
                A professional platform to manage profiles, skills,
                collaborations, and documents all in one place.
              </p>

              {/* Improved Button Group with better alignment */}
              <div className="flex flex-col sm:flex-row justify-start items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                {buttonLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className={link.className}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HeroSection;
