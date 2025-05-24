// components/HeroSection.js
import React from "react";
import { Row, Col, Card, Button, Space } from "antd";
import { SearchOutlined, FileTextOutlined } from "@ant-design/icons";

const HeroSection = () => {
  const stats = [
    { value: "5,000+", label: "Freelancers" },
    { value: "1,200+", label: "Companies" },
    { value: "8,500+", label: "Projects Completed" },
    { value: "95%", label: "Success Rate" },
  ];

  return (
    <section className="relative bg-gray-900 text-white overflow-hidden h-[90vh]">
      <div class="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
          alt="Team collaboration"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/50 "></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-12 md:py-32 relative z-10 h-full">
        <Row gutter={[24, 24]} align="middle" className="h-full">
          <Col xs={24} md={12}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Connect with Top <span className="text-primary">Freelancers</span>{" "}
              & <span className="text-primary">Employers</span>
            </h1>
            <p className="text-xl mb-8 opacity-90">
              DigitalSkillers bridges the gap between talented freelancers and
              businesses looking for top-tier digital skills.
            </p>
            <Space size={16}>
              <Button
                type="primary"
                size="large"
                icon={<SearchOutlined />}
                className="flex items-center"
              >
                Find Talent
              </Button>
              <Button
                type="default"
                size="large"
                icon={<FileTextOutlined />}
                className="flex items-center bg-accent text-white border-white/20"
              >
                Find Work
              </Button>
            </Space>
          </Col>

          <Col xs={24} md={12}>
            <Row gutter={[16, 16]}>
              {stats.map((stat, index) => (
                <Col key={index} xs={24} sm={12}>
                  <Card className="bg-white bg-opacity-10 backdrop-blur-sm border-white border-opacity-10">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-lg opacity-80">{stat.label}</div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default HeroSection;
