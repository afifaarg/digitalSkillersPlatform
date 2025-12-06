import {
  TwitterOutlined,
  FacebookOutlined,
  LinkedinOutlined,
  InstagramFilled,
} from "@ant-design/icons";

// Footer Component
const Footer = () => {
  const footerLinks = {
    quickLinks: ["Home", "About", "Services", "Contact"],
    solutions: ["For companies", "For freelancers", "Skill ID", "HER Skills"],
  };

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">DigitalSkillers</h3>
            <p className="text-gray-400">
              The SaaS solution that simplifies the recruitment, organization
              and assessment of digital talent.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              {footerLinks.solutions.map((solution, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {solution}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-400 mb-2">
              Email: contact@thedigitalskillers.com
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://www.linkedin.com/company/digitalskillers"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <LinkedinOutlined className="text-xl" />
              </a>
              <a
                href="https://www.instagram.com/digital_skillers/"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <InstagramFilled className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FacebookOutlined className="text-xl" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 DigitalSkillers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
