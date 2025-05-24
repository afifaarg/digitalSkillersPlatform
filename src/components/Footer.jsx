// components/Footer.js
import React from "react";
import { Layout, Row, Col, Button, Input, Divider, Space } from "antd";
import {
  FacebookOutlined,
  TwitterOutlined,
  LinkedinOutlined,
  InstagramOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const { Footer: AntFooter } = Layout;

const Footer = () => {
  const footerLinks = [
    {
      title: "For Freelancers",
      links: [
        { label: "How It Works", href: "#" },
        { label: "Create Profile", href: "#" },
        { label: "Find Jobs", href: "#" },
        { label: "Freelancer Resources", href: "#" },
      ],
    },
    {
      title: "For Employers",
      links: [
        { label: "Hire Freelancers", href: "#" },
        { label: "Post a Job", href: "#" },
        { label: "Browse Talent", href: "#" },
        { label: "Employer Resources", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
        { label: "Blog", href: "#" },
      ],
    },
  ];

  return (
    <div className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <section className="mb-12 w-full lg:w-2/3 mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-6 text-lg">
            Subscribe to our newsletter for the latest articles, training
            opportunities, and platform updates.
          </p>

          <div className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto">
            <Input
              placeholder="Your email address"
              className="py-3 flex-grow bg-gray-800 border-gray-700 text-white hover:border-gray-600 focus:border-gray-500"
            />
            <Button
              type="primary"
              className="py-3 h-auto bg-blue-600 hover:bg-blue-700 border-none"
              icon={<ArrowRightOutlined />}
            >
              Subscribe
            </Button>
          </div>
        </section>

        {/* Main Footer Content */}
        <Row gutter={[32, 32]} className="mb-8">
          {/* Brand Column */}
          <Col xs={24} md={6}>
            <div className="flex flex-col h-full">
              <h3 className="text-2xl font-bold mb-4">DigitalSkillers</h3>
              <p className="text-gray-400 mb-6">
                Connecting skilled freelancers with businesses worldwide.
              </p>
              <div className="flex space-x-3 mt-auto">
                <span
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <FacebookOutlined className="text-xl" />
                </span>
                <span
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <TwitterOutlined className="text-xl" />
                </span>
                <span
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <LinkedinOutlined className="text-xl" />
                </span>
                <span
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <InstagramOutlined className="text-xl" />
                </span>
              </div>
            </div>
          </Col>

          {/* Link Columns */}
          {footerLinks.map((section, index) => (
            <Col key={index} xs={24} sm={8} md={6}>
              <h4 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>

        {/* Divider */}
        <Divider className="border-gray-800 my-6" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} DigitalSkillers. All rights
            reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors duration-200 text-sm"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
